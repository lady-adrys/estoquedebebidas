// ===============================
//  Classe Base: Usuario (Abstração)
// ===============================
class Usuario {
  #nome
  #email
  #telefone
  #dataDeCadastro

  constructor(nome, email, telefone, dataDeCadastro = new Date()) {
    if (new.target === Usuario) {
      throw new Error("Usuario é uma classe abstrata e não pode ser instanciada diretamente.")
    }

    this.#nome = nome
    this.#email = email
    this.#telefone = telefone
    this.#dataDeCadastro = dataDeCadastro
  }

  // Encapsulamento (getters & setters)
  get nome() {
    return this.#nome
  }
  set nome(valor) {
    this.#nome = valor
  }

  get email() {
    return this.#email
  }
  set email(valor) {
    this.#email = valor
  }

  get telefone() {
    return this.#telefone
  }
  set telefone(valor) {
    this.#telefone = valor
  }

  get dataDeCadastro() {
    return this.#dataDeCadastro
  }

  // Polimorfismo → cada tipo de usuário pode sobrescrever
  visualizarPerfil() {
    return {
      tipo: "Usuário",
      nome: this.#nome,
      email: this.#email,
      telefone: this.#telefone,
      dataDeCadastro: this.#dataDeCadastro,
    }
  }
}

// ===============================
//  Usuário: Cliente
// ===============================
class Cliente extends Usuario {
  visualizarPerfil() {
    return {
      ...super.visualizarPerfil(),
      tipo: "Cliente",
    }
  }

  visualizarProdutos(estoque) {
    return estoque.listarProdutos()
  }
}

// ===============================
//  Usuário: Funcionário
// ===============================
class Funcionario extends Usuario {
  visualizarPerfil() {
    return {
      ...super.visualizarPerfil(),
      tipo: "Funcionário",
    }
  }

  adicionarProduto(estoque, produto) {
    estoque.adicionarProduto(produto)
  }

  removerProduto(estoque, nomeProduto) {
    estoque.removerProduto(nomeProduto)
  }
}

// ===============================
//  Usuário: Administrador
// ===============================
class Administrador extends Funcionario {
  visualizarPerfil() {
    return {
      ...super.visualizarPerfil(),
      tipo: "Administrador",
    }
  }

  cadastrarUsuario(listaUsuarios, usuario) {
    listaUsuarios.adicionar(usuario)
  }
}

// Exportações para uso em Node.js
module.exports = {
  Usuario,
  Cliente,
  Funcionario,
  Administrador,
}
