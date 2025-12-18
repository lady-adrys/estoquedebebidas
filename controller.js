const express = require("express")
const path = require("path")
const { Refrigerante, Suco, Cerveja, Agua, Estoque, atendente, Administrador, SistemaAutenticacao } = require("./models")
const { renderHTML } = require("./views")

const app = express()
const PORT = 3000

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Inicialização do Sistema
const estoque = new Estoque()
const sistemaAuth = new SistemaAutenticacao()

// Usuários padrão
const admin = new Administrador("Admin", "admin@bebidas.com", "admin123")
const atendente1 = new atendente("João Silva", "joao@email.com", "123456")

sistemaAuth.cadastrarUsuario(admin)
sistemaAuth.cadastrarUsuario(atendente1)

// Bebidas iniciais
estoque.adicionarBebida(new Refrigerante("Coca-Cola", 5.5, 350, 50, "Cola", true))
estoque.adicionarBebida(new Refrigerante("Guaraná Antarctica", 5.0, 350, 45, "Guaraná", true))
estoque.adicionarBebida(new Suco("Del Valle Laranja", 4.5, 290, 30, "Laranja", false))
estoque.adicionarBebida(new Suco("Suco Natural de Maracujá", 8.0, 500, 15, "Maracujá", true))
estoque.adicionarBebida(new Cerveja("Heineken", 12.0, 350, 80, 5.0, "Lager"))
estoque.adicionarBebida(new Cerveja("Skol", 8.5, 350, 100, 4.7, "Pilsen"))
estoque.adicionarBebida(new Agua("Crystal", 2.5, 500, 120, false, true))
estoque.adicionarBebida(new Agua("São Lourenço", 3.0, 500, 60, true, true))

// Sessão simples (em memória)
let usuarioLogado = null

// Rota principal
app.get("/", (req, res) => {
  res.send(renderHTML(usuarioLogado))
})

// API - Autenticação
app.post("/api/login", (req, res) => {
  try {
    const { email, senha } = req.body
    const usuario = sistemaAuth.autenticar(email, senha)

    if (usuario) {
      usuarioLogado = usuario
      res.json({
        success: true,
        usuario: usuario.getPerfil(),
      })
    } else {
      res.status(401).json({
        success: false,
        message: "Email ou senha inválidos.",
      })
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

app.post("/api/logout", (req, res) => {
  usuarioLogado = null
  res.json({ success: true })
})

// API - Listar bebidas
app.get("/api/bebidas", (req, res) => {
  try {
    const bebidas = estoque.listarBebidas()
    res.json({ success: true, bebidas })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// API - Filtrar por categoria
app.get("/api/bebidas/categoria/:categoria", (req, res) => {
  try {
    const { categoria } = req.params
    const bebidas = estoque.filtrarPorCategoria(categoria)
    res.json({ success: true, bebidas })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// API - Adicionar bebida (Admin)
app.post("/api/bebidas", (req, res) => {
  try {
    if (!usuarioLogado || usuarioLogado.tipo !== "Administrador") {
      return res.status(403).json({
        success: false,
        message: "Acesso negado. Apenas administradores.",
      })
    }

    const { tipo, nome, preco, volume, quantidadeEstoque, ...extras } = req.body
    let bebida

    switch (tipo) {
      case "Refrigerante":
        bebida = new Refrigerante(
          nome,
          Number.parseFloat(preco),
          Number.parseInt(volume),
          Number.parseInt(quantidadeEstoque),
          extras.sabor,
          extras.comGas === "true",
        )
        break
      case "Suco":
        bebida = new Suco(
          nome,
          Number.parseFloat(preco),
          Number.parseInt(volume),
          Number.parseInt(quantidadeEstoque),
          extras.fruta,
          extras.natural === "true",
        )
        break
      case "Cerveja":
        bebida = new Cerveja(
          nome,
          Number.parseFloat(preco),
          Number.parseInt(volume),
          Number.parseInt(quantidadeEstoque),
          Number.parseFloat(extras.teorAlcoolico),
          extras.tipoCerveja,
        )
        break
      case "Água":
        bebida = new Agua(
          nome,
          Number.parseFloat(preco),
          Number.parseInt(volume),
          Number.parseInt(quantidadeEstoque),
          extras.comGas === "true",
          extras.mineral === "true",
        )
        break
      default:
        return res.status(400).json({
          success: false,
          message: "Tipo de bebida inválido.",
        })
    }

    admin.adicionarBebida(estoque, bebida)
    res.json({
      success: true,
      message: "Bebida adicionada com sucesso!",
      bebida: bebida.getDetalhes(),
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// API - Remover bebida (Admin)
app.delete("/api/bebidas/:nome", (req, res) => {
  try {
    if (!usuarioLogado || usuarioLogado.tipo !== "Administrador") {
      return res.status(403).json({
        success: false,
        message: "Acesso negado. Apenas administradores.",
      })
    }

    const { nome } = req.params
    const removido = admin.removerBebida(estoque, nome)

    if (removido) {
      res.json({
        success: true,
        message: "Bebida removida com sucesso!",
      })
    } else {
      res.status(404).json({
        success: false,
        message: "Bebida não encontrada.",
      })
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// API - Atualizar quantidade (Admin)
app.patch("/api/bebidas/:nome/quantidade", (req, res) => {
  try {
    if (!usuarioLogado || usuarioLogado.tipo !== "Administrador") {
      return res.status(403).json({
        success: false,
        message: "Acesso negado. Apenas administradores.",
      })
    }

    const { nome } = req.params
    const { quantidade } = req.body

    const atualizado = admin.atualizarQuantidade(estoque, nome, Number.parseInt(quantidade))

    if (atualizado) {
      res.json({
        success: true,
        message: "Quantidade atualizada com sucesso!",
      })
    } else {
      res.status(404).json({
        success: false,
        message: "Bebida não encontrada.",
      })
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// API - Valor total do estoque (Admin)
app.get("/api/estoque/valor-total", (req, res) => {
  try {
    if (!usuarioLogado || usuarioLogado.tipo !== "Administrador") {
      return res.status(403).json({
        success: false,
        message: "Acesso negado. Apenas administradores.",
      })
    }

    const valorTotal = admin.visualizarValorTotal(estoque)
    res.json({
      success: true,
      valorTotal,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// API - Criar novo usuário (Admin)
app.post("/api/usuarios", (req, res) => {
  try {
    if (!usuarioLogado || usuarioLogado.tipo !== "Administrador") {
      return res.status(403).json({
        success: false,
        message: "Acesso negado. Apenas administradores.",
      })
    }

    const { nome, email, senha, tipo } = req.body

    // Validate required fields
    if (!nome || !email || !senha || !tipo) {
      return res.status(400).json({
        success: false,
        message: "Todos os campos são obrigatórios.",
      })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Email inválido.",
      })
    }

    // Validate password length
    if (senha.length < 6) {
      return res.status(400).json({
        success: false,
        message: "A senha deve ter pelo menos 6 caracteres.",
      })
    }

    // Create user based on type
    let novoUsuario
    if (tipo === "Administrador") {
      novoUsuario = new Administrador(nome, email, senha)
    } else if (tipo === "atendente") {
      novoUsuario = new atendente(nome, email, senha)
    } else {
      return res.status(400).json({
        success: false,
        message: "Tipo de usuário inválido.",
      })
    }

    // Register user in the system
    sistemaAuth.cadastrarUsuario(novoUsuario)

    res.json({
      success: true,
      message: "Usuário criado com sucesso!",
      usuario: novoUsuario.getPerfil(),
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
})

// API - Listar todos os usuários (Admin only)
app.get("/api/usuarios", (req, res) => {
  try {
    if (!usuarioLogado || usuarioLogado.tipo !== "Administrador") {
      return res.status(403).json({
        success: false,
        message: "Acesso negado. Apenas administradores.",
      })
    }

    const usuarios = sistemaAuth.listarUsuarios()
    res.json({
      success: true,
      usuarios,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🍹 Sistema de Bebidas rodando em http://localhost:${PORT}`)
  console.log(`\n📋 Credenciais de teste:`)
  console.log(`   Admin: admin@bebidas.com / admin123`)
  console.log(`   atendente: joao@email.com / 123456\n`)
})

module.exports = app