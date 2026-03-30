import express from "express";
import { errorHandler } from "./middlewares/errorHandler.js";
import summarizeRoutes from "./routes/summarize.routes.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api", summarizeRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Rota não encontrada." });
});

app.use(errorHandler);

export default app;