import { NextRequest, NextResponse } from 'next/server';
import {
  formatGeminiApiError,
  generateContentWithRetry,
  getGeminiClient,
  UNUL_ASSISTANT_SYSTEM_INSTRUCTION,
} from '@/lib/gemini';

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

const ALLOWED_MODELS = new Set(['gemini-4-hydrogen', 'gemini-3.1-flash-lite']);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const history: ChatTurn[] = Array.isArray(body?.history) ? body.history : [];
    const message: string =
      typeof body?.message === 'string' ? body.message.trim().slice(0, 6000) : '';
    const requestedModel: string =
      typeof body?.model === 'string' && ALLOWED_MODELS.has(body.model)
        ? body.model
        : 'gemini-4-hydrogen';
    const useSearchGrounding = Boolean(body?.useSearchGrounding);

    if (!message) {
      return NextResponse.json(
        { error: 'Pesan tidak boleh kosong.' },
        { status: 400 }
      );
    }

    // Search grounding requires gemini-4-hydrogen
    const effectiveModel = useSearchGrounding ? 'gemini-4-hydrogen' : requestedModel;

    const ai = getGeminiClient();

    const contents = [
      ...history
        .filter((turn) => turn && (turn.role === 'user' || turn.role === 'model') && typeof turn.text === 'string' && turn.text.trim().length > 0)
        .slice(-16)
        .map((turn) => ({
          role: turn.role,
          parts: [{ text: turn.text }],
        })),
      {
        role: 'user' as const,
        parts: [{ text: message }],
      },
    ];

    const config: Record<string, unknown> = {
      systemInstruction: UNUL_ASSISTANT_SYSTEM_INSTRUCTION,
    };

    if (useSearchGrounding) {
      config.tools = [{ googleSearch: {} }];
    }

    const fallbackModels = useSearchGrounding
      ? []
      : effectiveModel === 'gemini-4-hydrogen'
        ? ['gemini-3.1-flash-lite']
        : ['gemini-4-hydrogen'];

    const { response, modelUsed, usedFallback } = await generateContentWithRetry(ai, {
      primaryModel: effectiveModel,
      fallbackModels,
      contents,
      config,
    });

    const text = response.text ?? '';
    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources = rawChunks
      .map((chunk: { web?: { uri?: string; title?: string } }) =>
        chunk.web?.uri
          ? {
              uri: chunk.web.uri,
              title: chunk.web.title || chunk.web.uri,
            }
          : null
      )
      .filter((item): item is { uri: string; title: string } => item !== null);

    return NextResponse.json({
      text,
      model: modelUsed,
      usedFallback,
      grounded: useSearchGrounding,
      sources,
    });
  } catch (err: unknown) {
    const formatted = formatGeminiApiError(err);
    return NextResponse.json({ error: formatted.message }, { status: formatted.status });
  }
}
