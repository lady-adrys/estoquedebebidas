// ===============================
// Simulação de banco de dados (singleton)
// Mantém instâncias globais de Estoque e ListaUsuarios
// ===============================

const Estoque = require("./Estoque")
const ListaUsuarios = require("./ListaUsuarios")
const { Administrador, Cliente, Funcionario } = require("./Usuario")
const Produto = require("./Produto")

// Instâncias globais (simulando banco de dados)
const estoque = new Estoque()
const listaUsuarios = new ListaUsuarios()

// Dados iniciais (seed)
const inicializarDados = () => {
  // Criar administrador padrão
  const admin = new Administrador("Admin Sistema", "admin@sistema.com", "(11) 99999-9999")
  listaUsuarios.adicionar(admin)

  // Criar alguns usuários de exemplo
  const cliente1 = new Cliente("João Silva", "joao@email.com", "(11) 98888-8888")
  listaUsuarios.adicionar(cliente1)

  const func1 = new Funcionario("Maria Santos", "maria@sistema.com", "(11) 97777-7777")
  listaUsuarios.adicionar(func1)

  // Adicionar produtos de exemplo
  const produto1 = new Produto("Coca-Cola 2L", "Refrigerantes", 50)
  const produto2 = new Produto("Guaraná Antarctica 2L", "Refrigerantes", 30)
  const produto3 = new Produto("Água Mineral 500ml", "Água", 100)
  const produto4 = new Produto("Suco de Laranja 1L", "Sucos", 25)

  estoque.adicionarProduto(produto1)
  estoque.adicionarProduto(produto2)
  estoque.adicionarProduto(produto3)
  estoque.adicionarProduto(produto4)
}

// Inicializar dados ao carregar o módulo
inicializarDados()

module.exports = {
  estoque,
  listaUsuarios,
}
