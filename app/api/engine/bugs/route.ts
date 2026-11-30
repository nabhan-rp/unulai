import { NextRequest, NextResponse } from 'next/server';
import {
  inferBugCategory,
  isValidEngineSeverity,
  isValidEngineSubsystem,
  validateNewBugReportInput,
  type NewBugReportInput,
} from '@/lib/engine-bug-tracker';
import { verifyTurnstileToken } from '@/lib/server/cloudflare-turnstile';
import { createBugReportRecord, getEngineBugsSnapshot } from '@/lib/server/enki-bug-store';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const refresh = req.nextUrl.searchParams.get('refresh') === '1';
    const snapshot = await getEngineBugsSnapshot({ bypassCache: refresh });
    return NextResponse.json(snapshot, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal memuat data bug Enki Engine.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const turnstileToken = body.turnstileToken;
    const remoteIp =
      req.headers.get('cf-connecting-ip') ??
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      null;

    const turnstileCheck = await verifyTurnstileToken(turnstileToken, remoteIp);
    if (!turnstileCheck.success) {
      return NextResponse.json(
        { error: turnstileCheck.errorMessage ?? 'Verifikasi Cloudflare Turnstile gagal.' },
        { status: 400 }
      );
    }

    const subsystem = isValidEngineSubsystem(body.subsystem) ? body.subsystem : 'Interpreter';
    const severity = isValidEngineSeverity(body.severity) ? body.severity : 'tinggi';
    const title = typeof body.title === 'string' ? body.title : '';
    const errorCode = typeof body.errorCode === 'string' ? body.errorCode : '';

    const input: NewBugReportInput = {
      reporterHandle: typeof body.reporterHandle === 'string' ? body.reporterHandle : '@enki-dev',
      title,
      errorCode,
      category: inferBugCategory({
        category: body.category,
        subsystem,
        errorCode,
        title,
      }),
      subsystem,
      severity,
      filePath:
        typeof body.filePath === 'string' && body.filePath.trim()
          ? body.filePath
          : 'src/core_c/enki_interpreter.c',
      lineRange: typeof body.lineRange === 'string' ? body.lineRange : '',
      unulRepro: typeof body.unulRepro === 'string' ? body.unulRepro : '',
      observedOutput: typeof body.observedOutput === 'string' ? body.observedOutput : '',
      expectedBehavior: typeof body.expectedBehavior === 'string' ? body.expectedBehavior : '',
      summary: typeof body.summary === 'string' ? body.summary : '',
      initialComment: typeof body.initialComment === 'string' ? body.initialComment : '',
    };

    const validationErrors = validateNewBugReportInput(input);
    if (Object.keys(validationErrors).length > 0) {
      return NextResponse.json(
        { error: 'Periksa kembali isian formulir bug.', validationErrors },
        { status: 400 }
      );
    }

    const attachmentId =
      typeof body.attachmentId === 'string' && /^att-[a-z0-9-]+$/i.test(body.attachmentId.trim())
        ? body.attachmentId.trim()
        : null;

    const result = await createBugReportRecord(input, { attachmentId });
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menyimpan laporan bug.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
