// ===============================
//  Estoque (Abstração de um repositório simples)
// ===============================
class Estoque {
  #produtos = []

  adicionarProduto(produto) {
    this.#produtos.push(produto)
  }

  removerProduto(nomeProduto) {
    this.#produtos = this.#produtos.filter((p) => p.nome !== nomeProduto)
  }

  listarProdutos() {
    return this.#produtos.map((p) => p.toJSON())
  }

  buscarProduto(nome) {
    return this.#produtos.find((p) => p.nome === nome) || null
  }
}

module.exports = Estoque
