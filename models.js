// ===============================
//  Classe Base: Bebida (Abstração)
// ===============================
class Bebida {
  #nome
  #preco
  #volume
  #categoria
  #quantidadeEstoque

  constructor(nome, preco, volume, categoria, quantidadeEstoque) {
    if (new.target === Bebida) {
      throw new Error("Bebida é uma classe abstrata e não pode ser instanciada diretamente.")
    }

    this.#nome = nome
    this.#preco = preco
    this.#volume = volume
    this.#categoria = categoria
    this.#quantidadeEstoque = quantidadeEstoque
  }

  // Encapsulamento (getters & setters)
  get nome() {
    return this.#nome
  }
  set nome(valor) {
    this.#nome = valor
  }

  get preco() {
    return this.#preco
  }
  set preco(valor) {
    if (valor < 0) throw new Error("Preço não pode ser negativo.")
    this.#preco = valor
  }

  get volume() {
    return this.#volume
  }
  set volume(valor) {
    this.#volume = valor
  }

  get categoria() {
    return this.#categoria
  }

  get quantidadeEstoque() {
    return this.#quantidadeEstoque
  }
  set quantidadeEstoque(valor) {
    if (valor < 0) throw new Error("Quantidade não pode ser negativa.")
    this.#quantidadeEstoque = valor
  }

  // Polimorfismo → cada tipo de bebida pode sobrescrever
  getDetalhes() {
    return {
      tipo: "Bebida",
      nome: this.#nome,
      preco: this.#preco,
      volume: this.#volume,
      categoria: this.#categoria,
      quantidadeEstoque: this.#quantidadeEstoque,
    }
  }

  calcularValorTotal() {
    return this.#preco * this.#quantidadeEstoque
  }
}

// ===============================
//  Refrigerante
// ===============================
class Refrigerante extends Bebida {
  #sabor
  #comGas

  constructor(nome, preco, volume, quantidadeEstoque, sabor, comGas = true) {
    super(nome, preco, volume, "Refrigerante", quantidadeEstoque)
    this.#sabor = sabor
    this.#comGas = comGas
  }

  get sabor() {
    return this.#sabor
  }
  get comGas() {
    return this.#comGas
  }

  getDetalhes() {
    return {
      ...super.getDetalhes(),
      tipo: "Refrigerante",
      sabor: this.#sabor,
      comGas: this.#comGas,
    }
  }
}

// ===============================
//  Suco
// ===============================
class Suco extends Bebida {
  #fruta
  #natural

  constructor(nome, preco, volume, quantidadeEstoque, fruta, natural = false) {
    super(nome, preco, volume, "Suco", quantidadeEstoque)
    this.#fruta = fruta
    this.#natural = natural
  }

  get fruta() {
    return this.#fruta
  }
  get natural() {
    return this.#natural
  }

  getDetalhes() {
    return {
      ...super.getDetalhes(),
      tipo: "Suco",
      fruta: this.#fruta,
      natural: this.#natural,
    }
  }
}

// ===============================
//  Cerveja
// ===============================
class Cerveja extends Bebida {
  #teorAlcoolico
  #tipo

  constructor(nome, preco, volume, quantidadeEstoque, teorAlcoolico, tipo) {
    super(nome, preco, volume, "Cerveja", quantidadeEstoque)
    this.#teorAlcoolico = teorAlcoolico
    this.#tipo = tipo
  }

  get teorAlcoolico() {
    return this.#teorAlcoolico
  }
  get tipo() {
    return this.#tipo
  }

  getDetalhes() {
    return {
      ...super.getDetalhes(),
      tipo: "Cerveja",
      teorAlcoolico: this.#teorAlcoolico,
      tipoCerveja: this.#tipo,
    }
  }
}

// ===============================
//  Água
// ===============================
class Agua extends Bebida {
  #comGas
  #mineral

  constructor(nome, preco, volume, quantidadeEstoque, comGas = false, mineral = true) {
    super(nome, preco, volume, "Água", quantidadeEstoque)
    this.#comGas = comGas
    this.#mineral = mineral
  }

  get comGas() {
    return this.#comGas
  }
  get mineral() {
    return this.#mineral
  }

  getDetalhes() {
    return {
      ...super.getDetalhes(),
      tipo: "Água",
      comGas: this.#comGas,
      mineral: this.#mineral,
    }
  }
}

// ===============================
//  Estoque (Gerenciamento de Bebidas)
// ===============================
class Estoque {
  #bebidas = []

  adicionarBebida(bebida) {
    this.#bebidas.push(bebida)
  }

  removerBebida(nomeBebida) {
    const index = this.#bebidas.findIndex((b) => b.nome === nomeBebida)
    if (index !== -1) {
      this.#bebidas.splice(index, 1)
      return true
    }
    return false
  }

  listarBebidas() {
    return this.#bebidas.map((b) => b.getDetalhes())
  }

  buscarBebida(nome) {
    return this.#bebidas.find((b) => b.nome === nome) || null
  }

  atualizarQuantidade(nome, novaQuantidade) {
    const bebida = this.buscarBebida(nome)
    if (bebida) {
      bebida.quantidadeEstoque = novaQuantidade
      return true
    }
    return false
  }

  calcularValorTotalEstoque() {
    return this.#bebidas.reduce((total, bebida) => total + bebida.calcularValorTotal(), 0)
  }

  filtrarPorCategoria(categoria) {
    return this.#bebidas.filter((b) => b.categoria === categoria).map((b) => b.getDetalhes())
  }
}

// ===============================
//  Classe Base: Usuario (Abstração)
// ===============================
class Usuario {
  #nome
  #email
  #senha
  #tipo

  constructor(nome, email, senha, tipo) {
    if (new.target === Usuario) {
      throw new Error("Usuario é uma classe abstrata e não pode ser instanciada diretamente.")
    }

    this.#nome = nome
    this.#email = email
    this.#senha = senha
    this.#tipo = tipo
  }

  get nome() {
    return this.#nome
  }
  set nome(valor) {
    this.#nome = valor
  }

  get email() {
    return this.#email
  }
  get senha() {
    return this.#senha
  }
  get tipo() {
    return this.#tipo
  }

  validarSenha(senha) {
    return this.#senha === senha
  }

  getPerfil() {
    return {
      nome: this.#nome,
      email: this.#email,
      tipo: this.#tipo,
    }
  }
}

// ===============================
//  atendente
// ===============================
class atendente extends Usuario {
  constructor(nome, email, senha) {
    super(nome, email, senha, "atendente")
  }

  visualizarBebidas(estoque) {
    return estoque.listarBebidas()
  }
}

// ===============================
//  Administrador
// ===============================
class Administrador extends Usuario {
  constructor(nome, email, senha) {
    super(nome, email, senha, "Administrador")
  }

  adicionarBebida(estoque, bebida) {
    estoque.adicionarBebida(bebida)
  }

  removerBebida(estoque, nomeBebida) {
    return estoque.removerBebida(nomeBebida)
  }

  atualizarQuantidade(estoque, nome, quantidade) {
    return estoque.atualizarQuantidade(nome, quantidade)
  }

  visualizarValorTotal(estoque) {
    return estoque.calcularValorTotalEstoque()
  }
}

// ===============================
// Sistema de Autenticação
// ===============================
class SistemaAutenticacao {
  #usuarios = []

  cadastrarUsuario(usuario) {
    const existe = this.#usuarios.find((u) => u.email === usuario.email)
    if (existe) {
      throw new Error("Email já cadastrado.")
    }
    this.#usuarios.push(usuario)
  }

  autenticar(email, senha) {
    const usuario = this.#usuarios.find((u) => u.email === email)
    if (usuario && usuario.validarSenha(senha)) {
      return usuario
    }
    return null
  }

  listarUsuarios() {
    return this.#usuarios.map((u) => u.getPerfil())
  }
}

module.exports = {
  Bebida,
  Refrigerante,
  Suco,
  Cerveja,
  Agua,
  Estoque,
  Usuario,
  atendente,
  Administrador,
  SistemaAutenticacao,
}
