// ===============================
// Rotas Principais
// ===============================

const express = require("express")
const router = express.Router()

// Página inicial
router.get("/", (req, res) => {
  res.render("index", {
    title: "Sistema de Gerenciamento",
  })
})

module.exports = router
