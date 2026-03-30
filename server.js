import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n Servidor rodando em http://localhost:${PORT}`);
  console.log(`Endpoint: POST http://localhost:${PORT}/api/summarize`);
  console.log(`Health:   GET  http://localhost:${PORT}/health\n`);
});