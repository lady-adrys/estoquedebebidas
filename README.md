# 📦 Sistema de Gerenciamento MVC

Sistema completo de gerenciamento desenvolvido em **Node.js** com **Express**, seguindo rigorosamente a arquitetura **MVC (Model-View-Controller)** e os princípios de **Programação Orientada a Objetos (POO)**.

## 🎯 Características

- ✅ Arquitetura MVC completa
- ✅ Programação Orientada a Objetos (Abstração, Encapsulamento, Polimorfismo)
- ✅ Sistema de autenticação simples
- ✅ Gerenciamento de usuários (Cliente, Funcionário, Administrador)
- ✅ Controle de estoque (CRUD de produtos)
- ✅ Interface moderna e responsiva
- ✅ Design minimalista com gradientes

## 📁 Estrutura do Projeto

\`\`\`
sistema-gerenciamento-mvc/
├── models/              # Classes e modelos de dados
│   ├── Usuario.js       # Classes de usuário (abstração + polimorfismo)
│   ├── Produto.js       # Classe de produto
│   ├── Estoque.js       # Gerenciamento de estoque
│   ├── ListaUsuarios.js # Gerenciamento de usuários
│   └── Database.js      # Simulação de banco de dados
├── views/               # Templates EJS
│   ├── index.ejs        # Página inicial
│   ├── auth/            # Autenticação
│   ├── users/           # Usuários
│   ├── products/        # Produtos
│   └── admin/           # Painel administrativo
├── controllers/         # Lógica de negócio
│   ├── authController.js
│   ├── userController.js
│   ├── productController.js
│   └── adminController.js
├── routes/              # Definição de rotas
│   ├── index.js
│   ├── auth.js
│   ├── users.js
│   ├── products.js
│   └── admin.js
├── public/              # Arquivos estáticos
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
├── server.js            # Servidor Express
└── package.json         # Dependências
\`\`\`

## 🚀 Como Executar

### 1️⃣ Instalar Dependências

\`\`\`bash
npm install
\`\`\`

### 2️⃣ Iniciar o Servidor

\`\`\`bash
npm start
\`\`\`

Ou para desenvolvimento com auto-reload:

\`\`\`bash
npm run dev
\`\`\`

### 3️⃣ Acessar o Sistema

Abra seu navegador e acesse:

\`\`\`
http://localhost:3000
\`\`\`

## 👤 Credenciais de Teste

O sistema já vem com usuários pré-cadastrados:

- **Administrador:** admin@sistema.com
- **Funcionário:** maria@sistema.com
- **Cliente:** joao@email.com

## 📚 Conceitos de POO Implementados

### 1. **Abstração**
- Classe `Usuario` é abstrata e não pode ser instanciada diretamente
- Generalização de comportamentos comuns

### 2. **Encapsulamento**
- Propriedades privadas usando `#`
- Getters e setters para acesso controlado
- Métodos públicos bem definidos

### 3. **Polimorfismo**
- Método `visualizarPerfil()` sobrescrito em cada tipo de usuário
- Comportamento específico para Cliente, Funcionário e Administrador

### 4. **Herança**
- `Cliente` herda de `Usuario`
- `Funcionario` herda de `Usuario`
- `Administrador` herda de `Funcionario`

## 🎨 Design

Interface moderna com:
- Gradientes suaves (roxo/azul)
- Tipografia clean e legível
- Botões arredondados
- Layout 100% responsivo
- Animações sutis

## 🔐 Funcionalidades por Perfil

### Cliente
- ✅ Visualizar produtos
- ✅ Ver perfil próprio

### Funcionário
- ✅ Todas as funcionalidades de Cliente
- ✅ Adicionar produtos ao estoque
- ✅ Remover produtos do estoque

### Administrador
- ✅ Todas as funcionalidades de Funcionário
- ✅ Cadastrar novos usuários
- ✅ Visualizar painel administrativo
- ✅ Ver estatísticas do sistema

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **EJS** - Template engine
- **CSS3** - Estilização moderna
- **JavaScript** - Interatividade

## 📝 Rotas Principais

- `/` - Página inicial
- `/auth/login` - Login
- `/users` - Lista de usuários
- `/users/register` - Cadastro
- `/products` - Lista de produtos
- `/products/add` - Adicionar produto
- `/admin` - Painel administrativo

## 💡 Observações

- Sistema usa cookies para gerenciar sessão simples
- Não há persistência em banco de dados real (dados em memória)
- Para produção, implemente autenticação robusta e banco de dados

---

**Desenvolvido seguindo as melhores práticas de MVC e POO** 🚀
