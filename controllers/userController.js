// ===============================
// Controller de Usuários
// ===============================

const { listaUsuarios } = require("../models/Database")
const { Cliente, Funcionario, Administrador } = require("../models/Usuario")

// Listar todos os usuários
exports.listarUsuarios = (req, res) => {
  const usuarios = listaUsuarios.listar()
  res.render("users/list", {
    title: "Lista de Usuários",
    usuarios,
  })
}

// Exibir formulário de cadastro
exports.mostrarCadastro = (req, res) => {
  res.render("users/register", {
    title: "Cadastrar Usuário",
    error: null,
  })
}

// Processar cadastro de novo usuário
exports.cadastrarUsuario = (req, res) => {
  const { nome, email, telefone, tipo } = req.body

  // Verificar se usuário já existe
  const usuarioExistente = listaUsuarios.buscarPorEmail(email)
  if (usuarioExistente) {
    return res.render("users/register", {
      title: "Cadastrar Usuário",
      error: "Email já cadastrado no sistema.",
    })
  }

  // Criar instância do tipo correto (polimorfismo)
  let novoUsuario
  switch (tipo) {
    case "Cliente":
      novoUsuario = new Cliente(nome, email, telefone)
      break
    case "Funcionario":
      novoUsuario = new Funcionario(nome, email, telefone)
      break
    case "Administrador":
      novoUsuario = new Administrador(nome, email, telefone)
      break
    default:
      return res.render("users/register", {
        title: "Cadastrar Usuário",
        error: "Tipo de usuário inválido.",
      })
  }

  // Adicionar à lista de usuários
  listaUsuarios.adicionar(novoUsuario)

  res.redirect("/users")
}

// Visualizar perfil de um usuário
exports.visualizarPerfil = (req, res) => {
  const { email } = req.params
  const usuario = listaUsuarios.buscarPorEmail(email)

  if (!usuario) {
    return res.status(404).render("404", {
      title: "Usuário não encontrado",
    })
  }

  // Usar método polimórfico visualizarPerfil()
  const perfil = usuario.visualizarPerfil()

  res.render("users/profile", {
    title: "Perfil do Usuário",
    perfil,
  })
}
