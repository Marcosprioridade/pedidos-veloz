import express from "express";

const app = express();
const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Serviço de Pedidos ativo com TypeScript!");
});

app.listen(PORT, () => {
  console.log(`Pedidos rodando na porta ${PORT}`);
});