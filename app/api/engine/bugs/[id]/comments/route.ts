import { NextRequest, NextResponse } from 'next/server';
import { validateBugCommentInput } from '@/lib/engine-bug-tracker';
import { verifyTurnstileToken } from '@/lib/server/cloudflare-turnstile';
import {
  addBugCommentRecord,
  getBugCommentsAndAttachments,
} from '@/lib/server/enki-bug-store';

export const dynamic = 'force-dynamic';

const BUG_ID_PATTERN = /^BUG-ENKI-\d{1,5}$/i;

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const bugId = decodeURIComponent(id).trim().toUpperCase();
    if (!BUG_ID_PATTERN.test(bugId)) {
      return NextResponse.json({ error: 'Format ID bug tidak valid.' }, { status: 400 });
    }

    const data = await getBugCommentsAndAttachments(bugId);
    return NextResponse.json(data, {
      status: 200,
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal memuat komentar diskusi bug.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const bugId = decodeURIComponent(id).trim().toUpperCase();
    if (!BUG_ID_PATTERN.test(bugId)) {
      return NextResponse.json({ error: 'Format ID bug tidak valid.' }, { status: 400 });
    }

    const body = (await req.json()) as Record<string, unknown>;
    const remoteIp =
      req.headers.get('cf-connecting-ip') ??
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      null;

    const turnstileCheck = await verifyTurnstileToken(body.turnstileToken, remoteIp);
    if (!turnstileCheck.success) {
      return NextResponse.json(
        { error: turnstileCheck.errorMessage ?? 'Verifikasi Cloudflare Turnstile gagal.' },
        { status: 400 }
      );
    }

    const authorHandle = typeof body.authorHandle === 'string' ? body.authorHandle : '';
    const commentBody = typeof body.body === 'string' ? body.body : '';
    const validationErrors = validateBugCommentInput({ authorHandle, body: commentBody });
    if (Object.keys(validationErrors).length > 0) {
      return NextResponse.json(
        { error: 'Periksa kembali handle developer dan isi komentar.', validationErrors },
        { status: 400 }
      );
    }

    const attachmentId =
      typeof body.attachmentId === 'string' && /^att-[a-z0-9-]+$/i.test(body.attachmentId.trim())
        ? body.attachmentId.trim()
        : null;

    const result = await addBugCommentRecord({
      bugId,
      authorHandle,
      body: commentBody,
      attachmentId,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal mengirim komentar diskusi.';
    const status = message.includes('tidak ditemukan') ? 404 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
