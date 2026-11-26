import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/gemini';
import { isValidAspectRatio } from '@/lib/docs-search';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
    const aspectRatio = typeof body?.aspectRatio === 'string' ? body.aspectRatio : '16:9';

    if (!prompt) {
      return NextResponse.json(
        { error: 'Deskripsi ilustrasi (prompt) wajib diisi.' },
        { status: 400 }
      );
    }

    if (!isValidAspectRatio(aspectRatio)) {
      return NextResponse.json(
        { error: `Rasio aspek '${aspectRatio}' tidak didukung.` },
        { status: 400 }
      );
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-nano-banana-2.1',
      contents: {
        parts: [
          {
            text: `Clean minimalist technical documentation illustration for the UNUL programming language (C Enki Engine). ${prompt}. Crisp editorial drafting style, balanced studio lighting, no cluttered text watermarks.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio,
          imageSize: '1K',
        },
      },
    });

    let imageUrl: string | null = null;
    let caption = '';

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data) {
        const mime = part.inlineData.mimeType ?? 'image/png';
        imageUrl = `data:${mime};base64,${part.inlineData.data}`;
      } else if (part.text) {
        caption += part.text;
      }
    }

    if (!imageUrl) {
      return NextResponse.json(
        {
          error:
            'Model tidak mengembalikan data gambar. Coba perjelas prompt visual Anda.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      imageUrl,
      aspectRatio,
      caption: caption.trim(),
      model: 'gemini-nano-banana-2.1',
    });
  } catch (err: unknown) {
    const rawMsg = err instanceof Error ? err.message : 'Gagal menghasilkan gambar dari Gemini API.';
    let status = 500;
    let userMessage = rawMsg;

    if (
      rawMsg.includes('RESOURCE_EXHAUSTED') ||
      rawMsg.includes('429') ||
      rawMsg.includes('PERMISSION_DENIED') ||
      rawMsg.includes('403') ||
      rawMsg.includes('billing')
    ) {
      status = 429;
      userMessage =
        'Model gemini-nano-banana-2.1 membutuhkan API key berbayar (billing aktif). Silakan pilih API key berbayar di panel Settings > Secrets untuk menghasilkan gambar AI.';
    }

    return NextResponse.json({ error: userMessage }, { status });
  }
}
