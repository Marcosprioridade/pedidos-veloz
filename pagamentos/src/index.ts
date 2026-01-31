import express from "express";

const app = express();
const PORT = 5001;

app.get("/", (req, res) => {
  res.send("Serviço de Pagamentos ativo com TypeScript!");
});

app.listen(PORT, () => {
  console.log(`Pagamentos rodando na porta ${PORT}`);
});