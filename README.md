# Sistema de Gerenciamento de Bebidas

Sistema completo de gerenciamento de bebidas desenvolvido em Node.js com Express, implementando conceitos de Programação Orientada a Objetos (POO).

## Conceitos de POO Implementados

### 1. Abstração
- **Classe Bebida**: Classe abstrata base que não pode ser instanciada diretamente
- **Classe Usuario**: Classe abstrata para diferentes tipos de usuários

### 2. Encapsulamento
- Propriedades privadas usando `#` (campos privados)
- Getters e setters para controle de acesso
- Validações nos setters

### 3. Herança
- **Bebidas**: Refrigerante, Suco, Cerveja e Água herdam de Bebida
- **Usuários**: atendente e Administrador herdam de Usuario

### 4. Polimorfismo
- Método `getDetalhes()` sobrescrito em cada tipo de bebida
- Método `getPerfil()` personalizado para cada tipo de usuário

## Estrutura do Projeto

```
├── models.js       - Classes de POO (Bebidas, Usuários, Estoque)
├── controller.js   - Servidor Express e API REST
├── views.js        - Interface HTML/CSS/JS
└── package.json    - Dependências do projeto
```

## Como Executar

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor:
```bash
npm start
```

3. Acesse no navegador:
```
http://localhost:3000
```

## Credenciais de Teste

**Administrador:**
- Email: admin@bebidas.com
- Senha: admin123

**atendente:**
- Email: joao@email.com
- Senha: 123456

## Funcionalidades

### Para atendentes:
- Visualizar catálogo de bebidas
- Filtrar por categoria
- Ver detalhes das bebidas

### Para Administradores:
- Todas as funcionalidades do atendente
- Adicionar novas bebidas
- Remover bebidas
- Atualizar quantidade em estoque
- Visualizar estatísticas do estoque
- Ver valor total do inventário

## Tecnologias

- Node.js
- Express
- HTML5
- CSS3
- JavaScript ES6+
- POO (Classes, Herança, Polimorfismo, Encapsulamento, Abstração)
