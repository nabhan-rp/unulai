import { NextRequest, NextResponse } from 'next/server';
import { Type } from '@google/genai';
import {
  formatGeminiApiError,
  generateContentWithRetry,
  getGeminiClient,
  UNUL_ASSISTANT_SYSTEM_INSTRUCTION,
} from '@/lib/gemini';
import {
  validateDatasetCandidate,
  type DatasetCategory,
  type DatasetEntry,
} from '@/lib/ai-pipeline';
import {
  auditDatasetAccuracy,
  findRelevantReferences,
} from '@/lib/unul-dataset-library';

const VALID_CATEGORIES = new Set<DatasetCategory>([
  'code_gen',
  'translation',
  'debugging',
  'qa',
]);

const CATEGORY_DIRECTIVES: Record<DatasetCategory, string> = {
  code_gen:
    'Buat pasangan prompt -> kode UNUL utuh yang valid (selalu gunakan datang...pergi, komentar ^^, array 1-indexed, dan sintaks resmi Enki dari github.com/wisatamasalalu/unul: takdir.soft, takdir.hard, ketik, ciptakan fungsi...pulang...putus, jika/kecuali/lain/putus, effort, cocokkan, ko() dengan pragma untuk array.dinamis, ku() dengan pragma untuk array.statis, butuh .anu sebelum tarik_rahasia(), coba...tabu...tebus...pasrah, ekspor/impor .imah, utas/buka_portal, atau pipa |>).',
  translation:
    'Buat pasangan translasi kode C atau Python pendek ke bahasa UNUL yang valid (pastikan hasil kode UNUL lolos parser Enki: datang...pergi, takdir.soft/hard, ketik, pipa |>, ciptakan fungsi, cocok(), sowan .unll, ko()/ku() beserta pragmanya).',
  debugging:
    'Buat pasangan debugging: userPrompt menyajikan kode UNUL yang error (misal lupa pragma array.dinamis, lupa butuh .anu, mengubah takdir.hard, sowan .unul, lupa putus, typo variabel, atau bagi nol tanpa coba...tabu...pasrah) beserta pesan KIAMAT SINTAKSIS, dan assistantResponse menyajikan penjelasan singkat + blok kode UNUL perbaikannya yang valid.',
  qa:
    'Buat pasangan tanya-jawab konseptual teknis mengenai arsitektur UNUL (Enki Engine, Arena 5 MB, Hukum Tabu/Tebus, Hukum Dimensi sowan .unll, OTIM/SNUL, Imah, Choe, .anu, utas/portal, atau indeks array 1-based) dalam bahasa Indonesia.',
};

interface SyntheticCandidate {
  title: string;
  userPrompt: string;
  explanation: string;
  unulCode?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const category = body?.category as DatasetCategory;
    const topicRaw = typeof body?.topic === 'string' ? body.topic.trim() : '';
    const topic = topicRaw.slice(0, 240);
    const referenceId = typeof body?.referenceId === 'string' ? body.referenceId.trim() : '';
    const requestedCount = Number(body?.count ?? 2);
    const count = Number.isFinite(requestedCount)
      ? Math.min(4, Math.max(1, Math.trunc(requestedCount)))
      : 2;

    if (!VALID_CATEGORIES.has(category)) {
      return NextResponse.json(
        { error: 'Kategori dataset tidak valid.' },
        { status: 400 }
      );
    }

    const groundTruthRefs = findRelevantReferences(category, topic, referenceId || undefined);
    const referenceContextBlock = groundTruthRefs
      .map(
        (ref, idx) =>
          `[Referensi Resmi #${idx + 1}: ${ref.sourcePath} — ${ref.title}]\n${ref.code}`
      )
      .join('\n\n');

    const ai = getGeminiClient();
    const prompt = [
      `Hasilkan tepat ${count} pasang data latih sintetis (ChatML) berkualitas tinggi untuk melatih model UNUL-Coder.`,
      `Kategori wajib: ${category}.`,
      CATEGORY_DIRECTIVES[category],
      'WAJIB ikuti gaya sintaks otentik dari contoh resmi repositori github.com/wisatamasalalu/unul & dokumentasi wisatamasalalu.kaca.blog berikut (JANGAN bocorkan def, print(), console.log(), #include, atau komentar //):',
      referenceContextBlock,
      topic
        ? `Fokus topik khusus dari pengembang: ${topic}.`
        : 'Kembangkan variasi kasus nyata baru yang berbeda dari contoh referensi di atas namun konsisten dengan tata bahasa Enki.',
      category === 'qa'
        ? 'Untuk kategori qa, isi field unulCode dengan string kosong "".'
        : 'Untuk field unulCode, berikan HANYA kode UNUL murni tanpa pagar markdown ```, mulai dari datang dan tutup dengan pergi.',
    ].join('\n\n');

    const { response, modelUsed, usedFallback } = await generateContentWithRetry(ai, {
      primaryModel: 'gemini-4-hydrogen',
      fallbackModels: ['gemini-3.1-flash-lite'],
      contents: prompt,
      config: {
        systemInstruction: UNUL_ASSISTANT_SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: 'Judul ringkas pasangan data latih.' },
              userPrompt: { type: Type.STRING, description: 'Pertanyaan atau instruksi pengguna.' },
              explanation: {
                type: Type.STRING,
                description: 'Penjelasan ringkas dan teknis dari asisten.',
              },
              unulCode: {
                type: Type.STRING,
                description: 'Kode UNUL murni (datang...pergi) tanpa markdown backticks, atau kosong untuk Q&A murni.',
              },
            },
            required: ['title', 'userPrompt', 'explanation'],
          },
        },
      },
    });

    const rawText = (response.text ?? '[]').trim();
    const parsed = JSON.parse(rawText) as SyntheticCandidate[];
    if (!Array.isArray(parsed)) {
      return NextResponse.json(
        { error: 'Format keluaran Teacher Model tidak berupa daftar JSON.' },
        { status: 502 }
      );
    }

    const nowDate = new Date().toISOString().slice(0, 10);
    const primarySourceRef = groundTruthRefs[0]?.sourcePath
      ? `github.com/wisatamasalalu/unul/${groundTruthRefs[0].sourcePath}`
      : 'wisatamasalalu.kaca.blog';

    const entries: DatasetEntry[] = parsed.slice(0, count).map((item, idx) => {
      const cleanCode = (item.unulCode ?? '')
        .replace(/^```(?:unul)?\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      const hasCode = cleanCode.length > 0 && category !== 'qa';

      let status: DatasetEntry['status'] = 'conceptual';
      let compilerSummary = 'Entri konseptual (Q&A dokumentasi UNUL).';

      if (hasCode) {
        const validation = validateDatasetCandidate(cleanCode, `synth_${idx + 1}.unul`);
        const audit = auditDatasetAccuracy({
          category,
          code: cleanCode,
          userPrompt: item.userPrompt,
        });
        status = validation.passed && audit.errorCount === 0 ? 'verified' : 'kiamat_caught';
        compilerSummary = `${validation.compilerSummary} · Audit ${audit.passedChecks}/${audit.totalChecks} aturan.`;
      }

      const assistantResponse = hasCode
        ? `${item.explanation.trim()}\n\n\`\`\`unul\n${cleanCode}\n\`\`\``
        : item.explanation.trim();

      return {
        id: `synth-${Date.now()}-${idx + 1}`,
        category,
        title: (item.title || `Sampel Sintetis #${idx + 1}`).slice(0, 120),
        userPrompt: item.userPrompt.trim(),
        assistantResponse,
        unulCode: hasCode ? cleanCode : undefined,
        sourceOrigin: 'synthetic_gemini',
        sourceRef: primarySourceRef,
        status,
        compilerSummary,
        createdAt: nowDate,
      };
    });

    return NextResponse.json({
      entries,
      model: modelUsed,
      usedFallback,
      referencesUsed: groundTruthRefs.map((r) => r.sourcePath),
      verifiedCount: entries.filter((e) => e.status === 'verified' || e.status === 'conceptual').length,
      kiamatCount: entries.filter((e) => e.status === 'kiamat_caught').length,
    });
  } catch (err: unknown) {
    const formatted = formatGeminiApiError(err);
    return NextResponse.json({ error: formatted.message }, { status: formatted.status });
  }
}
