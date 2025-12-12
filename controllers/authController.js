// ===============================
// Controller de Autenticação
// ===============================

const { listaUsuarios } = require("../models/Database")

// Exibir página de login
exports.mostrarLogin = (req, res) => {
  res.render("auth/login", {
    title: "Login",
    error: null,
  })
}

// Processar login
exports.processarLogin = (req, res) => {
  const { email } = req.body

  // Buscar usuário por email (login simples sem senha)
  const usuario = listaUsuarios.buscarPorEmail(email)

  if (!usuario) {
    return res.render("auth/login", {
      title: "Login",
      error: "Usuário não encontrado. Verifique o email.",
    })
  }

  // Obter perfil do usuário (polimorfismo em ação!)
  const perfil = usuario.visualizarPerfil()

  // Salvar sessão simples em cookie
  res.cookie("userEmail", perfil.email, { maxAge: 900000, httpOnly: true })
  res.cookie("userType", perfil.tipo, { maxAge: 900000, httpOnly: true })

  // Redirecionar baseado no tipo de usuário
  if (perfil.tipo === "Administrador") {
    res.redirect("/admin")
  } else if (perfil.tipo === "Funcionário") {
    res.redirect("/products")
  } else {
    res.redirect("/products")
  }
}

// Processar logout
exports.processarLogout = (req, res) => {
  res.clearCookie("userEmail")
  res.clearCookie("userType")
  res.redirect("/")
}
