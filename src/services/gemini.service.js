const MODEL_NAME = "gemini-2.5-flash";

export async function summarizeText(text, maxSentences) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY não está definida nas variáveis de ambiente.");
  }

  const url = `https://generativelanguage.googleapis.com/v1/models/${MODEL_NAME}:generateContent?key=${apiKey}`;

  const prompt = `
    Você é um assistente especializado em sumarização de textos.
    Resuma o texto abaixo em exatamente ${maxSentences} frase(s), em português, de forma clara e objetiva.
    Retorne apenas o resumo, sem introduções, títulos ou comentários adicionais.

    Texto:
    "${text}"
  `.trim();

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(`Gemini API error: ${err.error?.message || response.statusText}`);
  }

  const data = await response.json();
  const summary = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

  if (!summary) {
    throw new Error("A IA não retornou um resumo válido.");
  }

  return summary;
}