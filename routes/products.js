// ===============================
// Rotas de Produtos
// ===============================

const express = require("express")
const router = express.Router()
const productController = require("../controllers/productController")

// GET /products - Listar produtos
router.get("/", productController.listarProdutos)

// GET /products/add - Formulário de adicionar produto
router.get("/add", productController.mostrarFormularioAdicionar)

// POST /products/add - Processar adição
router.post("/add", productController.adicionarProduto)

// DELETE /products/remove/:nome - Remover produto
router.delete("/remove/:nome", productController.removerProduto)

module.exports = router
