import "dotenv/config";
import express from "express";
import { sequelize } from "./config/database/database";
import { Veiculo } from "./models/veiculo";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  return res.json({
    message: "API funcionando 🚀",
  });
});

app.get("/veiculos", async (req, res) => {
  try {
    const veiculos = await Veiculo.findAll();
    res.json(veiculos);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao buscar veículos",
      erro: error instanceof Error ? error.message : "Erro desconhecido",
    });
  }
});

app.post("/veiculos", async (req, res) => {
  try {
    const { placa, modelo, ano, cor, preco, linkImagem } = req.body;

    if (!placa || !modelo || !ano || !cor || !preco) {
      return res.status(400).json({
        mensagem: "Preencha todos os campos obrigatórios",
      });
    }

    const placaExistente = await Veiculo.findOne({
      where: {
        placa,
      },
    });

    if (placaExistente) {
      return res.status(409).json({
        mensagem: "Já existe um veículo cadastrado com esta placa",
      });
    }

    const veiculo = await Veiculo.create({
      placa,
      modelo,
      ano,
      cor,
      preco,
      linkImagem,
    });

    res.status(201).json({
      mensagem: "Veículo inserido com sucesso",
      veiculo,
    });
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao cadastrar veículo",
      erro: error instanceof Error ? error.message : "Erro desconhecido",
    });
  }
});

async function serverStart() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    console.log("Banco conectado");

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (err) {
    console.log(err, "\nErro ao conectar ao banco");
  }
}

serverStart();
