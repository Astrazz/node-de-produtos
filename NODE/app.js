const express = require("express");
const sequelize = require("./config/database");
const rotasProduto = require("./routes/produtoRoutes");
const Produtos = require("./models/produto");
const app = express();
const port = 3000;

// json é um objeto chave-valor
app.use(express.json());
app.set("view engine", "ejs");

app.use("/produtos", rotasProduto);

app.get("/", async (req, res) => {
  const produtos = await Produtos.findAll();
  res.render("lista", { produtos });
});

// Sync é um trycatch, ele pode devolver um then ou um catch, no catch dá erro, então não precisamos tratar
sequelize.sync().then(() => {
  console.log("Banco de dados conectado com sucesso");
  app.listen(port, () => {
    console.log("Servidor funcionando na porta: " + port);
  });
});
