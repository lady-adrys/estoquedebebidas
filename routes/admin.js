// ===============================
// Rotas Administrativas
// ===============================

const express = require("express")
const router = express.Router()
const adminController = require("../controllers/adminController")

// GET /admin - Painel administrativo
router.get("/", adminController.mostrarPainel)

module.exports = router
