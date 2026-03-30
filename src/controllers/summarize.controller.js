import { summarizeSchema } from "../schemas/summarize.schema.js";
import { summarizeText } from "../services/gemini.service.js";

export async function summarizeController(req, res) {
  const parsed = summarizeSchema.safeParse(req.body);

  if (!parsed.success) {
    const errors = parsed.error?.errors?.map((e) => ({
      field: e.path?.[0] ?? "unknown",
      message: e.message,
    })) ?? [];
  
    return res.status(422).json({
      error: "Dados de entrada inválidos.",
      details: errors,
    });
  }

  const { text, maxSentences } = parsed.data;
  const summary = await summarizeText(text, maxSentences);

  return res.status(200).json({
    summary,
    meta: {
      maxSentences,
      model: "gemini",
      characters: text.length,
    },
  });
}