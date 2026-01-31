import express from "express";

const app = express();
const PORT = 5002;

app.get("/", (req, res) => {
  res.send("Serviço de Estoque ativo com TypeScript!");
});

app.listen(PORT, () => {
  console.log(`Estoque rodando na porta ${PORT}`);
});