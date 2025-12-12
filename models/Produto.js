// ===============================
//  Produto
// ===============================
class Produto {
  #nome
  #categoria
  #quantidade

  constructor(nome, categoria, quantidade) {
    this.#nome = nome
    this.#categoria = categoria
    this.#quantidade = quantidade
  }

  get nome() {
    return this.#nome
  }
  get categoria() {
    return this.#categoria
  }
  get quantidade() {
    return this.#quantidade
  }

  set quantidade(valor) {
    if (valor < 0) throw new Error("Quantidade inválida.")
    this.#quantidade = valor
  }

  toJSON() {
    return {
      nome: this.#nome,
      categoria: this.#categoria,
      quantidade: this.#quantidade,
    }
  }
}

module.exports = Produto
