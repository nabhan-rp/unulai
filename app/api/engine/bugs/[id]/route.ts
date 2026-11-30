import { NextRequest, NextResponse } from 'next/server';
import { isValidBugStatus } from '@/lib/engine-bug-tracker';
import {
  deleteCommunityBugRecord,
  updateBugTrackingStatus,
} from '@/lib/server/enki-bug-store';

export const dynamic = 'force-dynamic';

const BUG_ID_PATTERN = /^BUG-ENKI-\d{1,5}$/i;

function isSameOriginMutation(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (!host) return true;
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!isSameOriginMutation(req)) {
      return NextResponse.json({ error: 'Origin permintaan tidak diizinkan.' }, { status: 403 });
    }

    const { id } = await context.params;
    const bugId = decodeURIComponent(id).trim().toUpperCase();
    if (!BUG_ID_PATTERN.test(bugId)) {
      return NextResponse.json({ error: 'Format ID bug tidak valid.' }, { status: 400 });
    }

    const body = (await req.json()) as Record<string, unknown>;
    if (!isValidBugStatus(body.status)) {
      return NextResponse.json(
        { error: 'Status bug harus Verified, Fixing, atau Closed.' },
        { status: 400 }
      );
    }

    const actorHandle = typeof body.actorHandle === 'string' ? body.actorHandle : '@enki-dev';
    const snapshot = await updateBugTrackingStatus(bugId, body.status, actorHandle);
    return NextResponse.json({ bugId, status: body.status, snapshot }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal memperbarui status bug.';
    const status = message.includes('tidak ditemukan') ? 404 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!isSameOriginMutation(req)) {
      return NextResponse.json({ error: 'Origin permintaan tidak diizinkan.' }, { status: 403 });
    }

    const { id } = await context.params;
    const bugId = decodeURIComponent(id).trim().toUpperCase();
    if (!BUG_ID_PATTERN.test(bugId)) {
      return NextResponse.json({ error: 'Format ID bug tidak valid.' }, { status: 400 });
    }

    const snapshot = await deleteCommunityBugRecord(bugId);
    return NextResponse.json({ deletedId: bugId, snapshot }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menghapus laporan bug.';
    const status = message.includes('tidak ditemukan')
      ? 404
      : message.includes('tidak dapat dihapus')
        ? 403
        : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
