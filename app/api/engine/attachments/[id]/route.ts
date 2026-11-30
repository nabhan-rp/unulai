import { NextRequest, NextResponse } from 'next/server';
import { r2GetObject } from '@/lib/server/cloudflare-r2';
import { findBugAttachmentById } from '@/lib/server/enki-bug-store';

export const dynamic = 'force-dynamic';

const ATTACHMENT_ID_PATTERN = /^att-[a-z0-9-]+$/i;

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const attachmentId = decodeURIComponent(id).trim();
    if (!ATTACHMENT_ID_PATTERN.test(attachmentId)) {
      return NextResponse.json({ error: 'ID lampiran tidak valid.' }, { status: 400 });
    }

    const meta = await findBugAttachmentById(attachmentId);
    if (!meta) {
      return NextResponse.json({ error: 'Lampiran tidak ditemukan.' }, { status: 404 });
    }

    const data = await r2GetObject(meta.objectKey);
    if (!data) {
      return NextResponse.json({ error: 'Berkas objek R2 tidak ditemukan.' }, { status: 404 });
    }

    const safeFilename = meta.filename.replace(/[^a-zA-Z0-9._-]/g, '_');
    return new NextResponse(new Uint8Array(data), {
      status: 200,
      headers: {
        'Content-Type': meta.contentType || 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${safeFilename}"`,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'private, max-age=300',
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal mengunduh lampiran.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
