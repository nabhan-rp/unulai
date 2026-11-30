import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  sanitizeDeveloperHandle,
  validateAttachmentMeta,
  type BugAttachmentRecord,
} from '@/lib/engine-bug-tracker';
import { buildSafeR2ObjectKey, r2PutObject } from '@/lib/server/cloudflare-r2';
import { verifyTurnstileToken } from '@/lib/server/cloudflare-turnstile';
import { saveBugAttachmentMetadata } from '@/lib/server/enki-bug-store';

export const dynamic = 'force-dynamic';

const SAFE_BUG_ID_OR_PENDING = /^(BUG-ENKI-\d{1,5}|PENDING-NEW-BUG)$/i;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file');
    const rawBugId = String(formData.get('bugId') ?? 'PENDING-NEW-BUG').trim().toUpperCase();
    const uploadedBy = sanitizeDeveloperHandle(String(formData.get('uploadedBy') ?? '@enki-dev'));
    const turnstileToken = formData.get('turnstileToken');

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

    if (!SAFE_BUG_ID_OR_PENDING.test(rawBugId)) {
      return NextResponse.json({ error: 'ID bug lampiran tidak valid.' }, { status: 400 });
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Berkas lampiran wajib dipilih.' }, { status: 400 });
    }

    const contentType = file.type || 'application/octet-stream';
    const metaError = validateAttachmentMeta(file.name, contentType, file.size);
    if (metaError) {
      return NextResponse.json({ error: metaError }, { status: 400 });
    }

    const arrayBuf = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuf);
    const objectKey = buildSafeR2ObjectKey(rawBugId, file.name);
    const storageMode = await r2PutObject(objectKey, buffer, contentType);

    const record: BugAttachmentRecord = {
      id: `att-${crypto.randomUUID()}`,
      bugId: rawBugId,
      commentId: null,
      objectKey,
      filename: file.name.trim().replace(/[\r\n"\\]/g, '_'),
      contentType,
      sizeBytes: buffer.byteLength,
      uploadedBy,
      createdAt: new Date().toISOString(),
    };

    await saveBugAttachmentMetadata(record);
    return NextResponse.json({ attachment: record, r2Mode: storageMode }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal mengunggah lampiran ke Cloudflare R2.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
