// ===============================
// Rotas de Usuários
// ===============================

const express = require("express")
const router = express.Router()
const userController = require("../controllers/userController")

// GET /users - Listar todos os usuários
router.get("/", userController.listarUsuarios)

// GET /users/register - Exibir formulário de cadastro
router.get("/register", userController.mostrarCadastro)

// POST /users/register - Processar cadastro
router.post("/register", userController.cadastrarUsuario)

// GET /users/profile/:email - Visualizar perfil específico
router.get("/profile/:email", userController.visualizarPerfil)

module.exports = router
