// ===============================
// Usuários Registrados (Encapsulamento)
// ===============================
class ListaUsuarios {
  #usuarios = []

  adicionar(usuario) {
    this.#usuarios.push(usuario)
  }

  listar() {
    return this.#usuarios.map((u) => u.visualizarPerfil())
  }

  buscarPorEmail(email) {
    return this.#usuarios.find((u) => u.email === email) || null
  }
}

module.exports = ListaUsuarios
