const express = require("express")
const bodyParser = require("body-parser")
const cookieParser = require("cookie-parser")
const path = require("path")

// Importar rotas
const indexRoutes = require("./routes/index")
const authRoutes = require("./routes/auth")
const userRoutes = require("./routes/users")
const productRoutes = require("./routes/products")
const adminRoutes = require("./routes/admin")

const app = express()
const PORT = process.env.PORT || 8000

// ===============================
// Configurações do Express
// ===============================

// View engine (EJS)
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

// Middlewares essenciais
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(cookieParser())

// Arquivos estáticos
app.use(express.static(path.join(__dirname, "public")))

// Middleware para verificar sessão simples (armazenada em cookie)
app.use((req, res, next) => {
  res.locals.currentUser = req.cookies.userEmail || null
  res.locals.userType = req.cookies.userType || null
  next()
})

// ===============================
// Rotas
// ===============================
app.use("/", indexRoutes)
app.use("/auth", authRoutes)
app.use("/users", userRoutes)
app.use("/products", productRoutes)
app.use("/admin", adminRoutes)

// Rota 404
app.use((req, res) => {
  res.status(404).render("404", { title: "Página não encontrada" })
})

// ===============================
// Iniciar Servidor
// ===============================
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`)
  console.log(`📁 Projeto MVC completo funcionando!`)
})
