// ===============================
// Rotas de Autenticação
// ===============================

const express = require("express")
const router = express.Router()
const authController = require("../controllers/authController")

// GET /auth/login - Exibir formulário de login
router.get("/login", authController.mostrarLogin)

// POST /auth/login - Processar login
router.post("/login", authController.processarLogin)

// GET /auth/logout - Fazer logout
router.get("/logout", authController.processarLogout)

module.exports = router
