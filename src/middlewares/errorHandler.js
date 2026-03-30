export function errorHandler(err, req, res, next) {
  console.error(`[ERROR] ${new Date().toISOString()} - ${err.message}`);

  if (err.message?.includes("GEMINI_API_KEY")) {
    return res.status(500).json({
      error: "Configuração do servidor inválida.",
      message: "A chave da API Gemini não está configurada.",
    });
  }

  if (err.message?.includes("API key not valid") || err.status === 400) {
    return res.status(502).json({
      error: "Falha ao comunicar com a API Gemini.",
      message: "Verifique se a GEMINI_API_KEY é válida.",
    });
  }

  return res.status(500).json({
    error: "Erro interno do servidor.",
    message: err.message || "Ocorreu um erro inesperado.",
  });
}