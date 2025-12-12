// ===============================
// Controller de Produtos
// ===============================

const { estoque, listaUsuarios } = require("../models/Database")
const Produto = require("../models/Produto")
const { Funcionario, Administrador } = require("../models/Usuario")

// Listar todos os produtos
exports.listarProdutos = (req, res) => {
  const produtos = estoque.listarProdutos()
  res.render("products/list", {
    title: "Produtos em Estoque",
    produtos,
  })
}

// Exibir formulário para adicionar produto
exports.mostrarFormularioAdicionar = (req, res) => {
  // Verificar se usuário tem permissão (Funcionário ou Admin)
  const userEmail = req.cookies.userEmail
  const usuario = listaUsuarios.buscarPorEmail(userEmail)

  if (!usuario || !(usuario instanceof Funcionario || usuario instanceof Administrador)) {
    return res.status(403).render("403", {
      title: "Acesso Negado",
      message: "Apenas funcionários e administradores podem adicionar produtos.",
    })
  }

  res.render("products/add", {
    title: "Adicionar Produto",
    error: null,
  })
}

// Processar adição de produto
exports.adicionarProduto = (req, res) => {
  const { nome, categoria, quantidade } = req.body
  const userEmail = req.cookies.userEmail

  // Buscar usuário logado
  const usuario = listaUsuarios.buscarPorEmail(userEmail)

  // Verificar permissão
  if (!usuario || !(usuario instanceof Funcionario || usuario instanceof Administrador)) {
    return res.status(403).render("403", {
      title: "Acesso Negado",
      message: "Apenas funcionários e administradores podem adicionar produtos.",
    })
  }

  // Verificar se produto já existe
  const produtoExistente = estoque.buscarProduto(nome)
  if (produtoExistente) {
    return res.render("products/add", {
      title: "Adicionar Produto",
      error: "Produto já existe no estoque.",
    })
  }

  // Criar novo produto
  const novoProduto = new Produto(nome, categoria, Number.parseInt(quantidade))

  // Usar método da classe Funcionario para adicionar (encapsulamento)
  usuario.adicionarProduto(estoque, novoProduto)

  res.redirect("/products")
}

// Processar remoção de produto
exports.removerProduto = (req, res) => {
  const { nome } = req.params
  const userEmail = req.cookies.userEmail

  // Buscar usuário logado
  const usuario = listaUsuarios.buscarPorEmail(userEmail)

  // Verificar permissão
  if (!usuario || !(usuario instanceof Funcionario || usuario instanceof Administrador)) {
    return res.status(403).json({
      success: false,
      message: "Sem permissão",
    })
  }

  // Usar método da classe Funcionario para remover (encapsulamento)
  usuario.removerProduto(estoque, nome)

  res.json({ success: true, message: "Produto removido com sucesso" })
}
