// ===============================
// Controller de Administração
// ===============================

const { estoque, listaUsuarios } = require("../models/Database")
const { Administrador } = require("../models/Usuario")

// Painel administrativo
exports.mostrarPainel = (req, res) => {
  const userEmail = req.cookies.userEmail
  const usuario = listaUsuarios.buscarPorEmail(userEmail)

  // Verificar se é administrador
  if (!usuario || !(usuario instanceof Administrador)) {
    return res.status(403).render("403", {
      title: "Acesso Negado",
      message: "Apenas administradores podem acessar esta área.",
    })
  }

  const usuarios = listaUsuarios.listar()
  const produtos = estoque.listarProdutos()

  res.render("admin/dashboard", {
    title: "Painel Administrativo",
    usuarios,
    produtos,
    totalUsuarios: usuarios.length,
    totalProdutos: produtos.length,
  })
}
