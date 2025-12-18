function renderHTML(usuarioLogado) {
  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sistema de Gerenciamento de Bebidas</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --primary: #2563eb;
            --primary-dark: #1e40af;
            --secondary: #10b981;
            --danger: #ef4444;
            --warning: #f59e0b;
            --dark: #1f2937;
            --gray: #6b7280;
            --light-gray: #f3f4f6;
            --border: #e5e7eb;
            --white: #ffffff;
            --shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            color: var(--dark);
            line-height: 1.6;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            background: var(--white);
            padding: 20px 30px;
            border-radius: 12px;
            box-shadow: var(--shadow-lg);
            margin-bottom: 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 15px;
        }

        .header h1 {
            font-size: 28px;
            color: var(--primary);
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .user-info {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .badge {
            display: inline-block;
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
        }

        .badge-admin {
            background: #fef3c7;
            color: #92400e;
        }

        .badge-atendente {
            background: #dbeafe;
            color: var(--primary);
        }

        .btn {
            padding: 10px 20px;
            border: none;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            text-decoration: none;
            display: inline-block;
        }

        .btn:hover {
            transform: translateY(-1px);
            box-shadow: var(--shadow-lg);
        }

        .btn-primary {
            background: var(--primary);
            color: var(--white);
        }

        .btn-primary:hover {
            background: var(--primary-dark);
        }

        .btn-danger {
            background: var(--danger);
            color: var(--white);
        }

        .btn-secondary {
            background: var(--secondary);
            color: var(--white);
        }

        .btn-sm {
            padding: 6px 12px;
            font-size: 12px;
        }

        .login-container {
            max-width: 400px;
            margin: 100px auto;
            background: var(--white);
            padding: 40px;
            border-radius: 12px;
            box-shadow: var(--shadow-lg);
        }

        .login-container h2 {
            text-align: center;
            margin-bottom: 30px;
            color: var(--primary);
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: var(--dark);
        }

        .form-control {
            width: 100%;
            padding: 12px;
            border: 2px solid var(--border);
            border-radius: 8px;
            font-size: 14px;
            transition: border 0.2s;
        }

        .form-control:focus {
            outline: none;
            border-color: var(--primary);
        }

        .alert {
            padding: 12px 16px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-size: 14px;
        }

        .alert-error {
            background: #fee2e2;
            color: #991b1b;
            border: 1px solid #fecaca;
        }

        .alert-success {
            background: #d1fae5;
            color: #065f46;
            border: 1px solid #a7f3d0;
        }

        .content {
            background: var(--white);
            border-radius: 12px;
            box-shadow: var(--shadow-lg);
            overflow: hidden;
        }

        .tabs {
            display: flex;
            background: var(--light-gray);
            border-bottom: 2px solid var(--border);
        }

        .tab {
            flex: 1;
            padding: 15px 20px;
            background: transparent;
            border: none;
            cursor: pointer;
            font-weight: 600;
            font-size: 14px;
            color: var(--gray);
            transition: all 0.2s;
        }

        .tab:hover {
            background: var(--white);
        }

        .tab.active {
            background: var(--white);
            color: var(--primary);
            border-bottom: 2px solid var(--primary);
            margin-bottom: -2px;
        }

        .tab-content {
            padding: 30px;
        }

        .tab-pane {
            display: none;
        }

        .tab-pane.active {
            display: block;
        }

        .filters {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            flex-wrap: wrap;
        }

        .filter-btn {
            padding: 8px 16px;
            border: 2px solid var(--border);
            background: var(--white);
            border-radius: 20px;
            cursor: pointer;
            font-size: 13px;
            font-weight: 600;
            transition: all 0.2s;
        }

        .filter-btn:hover, .filter-btn.active {
            background: var(--primary);
            color: var(--white);
            border-color: var(--primary);
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 20px;
        }

        .card {
            background: var(--white);
            border: 2px solid var(--border);
            border-radius: 12px;
            padding: 20px;
            transition: all 0.2s;
        }

        .card:hover {
            transform: translateY(-2px);
            box-shadow: var(--shadow-lg);
            border-color: var(--primary);
        }

        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: start;
            margin-bottom: 15px;
        }

        .card-title {
            font-size: 18px;
            font-weight: 700;
            color: var(--dark);
            margin-bottom: 5px;
        }

        .card-category {
            display: inline-block;
            padding: 4px 10px;
            background: var(--light-gray);
            border-radius: 4px;
            font-size: 11px;
            font-weight: 600;
            color: var(--gray);
            text-transform: uppercase;
        }

        .card-body {
            margin: 15px 0;
        }

        .info-row {
            display: flex;
            justify-content: space-between;
            margin: 8px 0;
            font-size: 14px;
        }

        .info-label {
            color: var(--gray);
            font-weight: 500;
        }

        .info-value {
            color: var(--dark);
            font-weight: 600;
        }

        .price {
            font-size: 24px;
            font-weight: 700;
            color: var(--secondary);
            margin: 15px 0;
        }

        .stock {
            padding: 8px 12px;
            background: var(--light-gray);
            border-radius: 8px;
            text-align: center;
            font-size: 13px;
            font-weight: 600;
        }

        .stock.low {
            background: #fee2e2;
            color: var(--danger);
        }

        .stock.medium {
            background: #fef3c7;
            color: var(--warning);
        }

        .stock.high {
            background: #d1fae5;
            color: var(--secondary);
        }

        .card-actions {
            display: flex;
            gap: 8px;
            margin-top: 15px;
        }

        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }

        .stat-card {
            background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
            color: var(--white);
            padding: 25px;
            border-radius: 12px;
            box-shadow: var(--shadow-lg);
        }

        .stat-label {
            font-size: 13px;
            opacity: 0.9;
            text-transform: uppercase;
            font-weight: 600;
            letter-spacing: 0.5px;
        }

        .stat-value {
            font-size: 32px;
            font-weight: 700;
            margin-top: 10px;
        }

        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 1000;
            align-items: center;
            justify-content: center;
        }

        .modal.active {
            display: flex;
        }

        .modal-content {
            background: var(--white);
            border-radius: 12px;
            max-width: 500px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: var(--shadow-lg);
        }

        .modal-header {
            padding: 20px 30px;
            border-bottom: 2px solid var(--border);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .modal-header h3 {
            color: var(--dark);
            font-size: 20px;
        }

        .close-btn {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: var(--gray);
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .close-btn:hover {
            color: var(--dark);
        }

        .modal-body {
            padding: 30px;
        }

        .empty-state {
            text-align: center;
            padding: 60px 20px;
            color: var(--gray);
        }

        .empty-state svg {
            width: 80px;
            height: 80px;
            margin-bottom: 20px;
            opacity: 0.3;
        }

        .login-info {
            background: var(--light-gray);
            padding: 20px;
            border-radius: 8px;
            margin-top: 20px;
            font-size: 13px;
        }

        .login-info strong {
            display: block;
            margin-bottom: 10px;
            color: var(--dark);
        }

        @media (max-width: 768px) {
            .header {
                flex-direction: column;
                text-align: center;
            }

            .tabs {
                flex-direction: column;
            }

            .grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    ${usuarioLogado ? renderDashboard(usuarioLogado) : renderLogin()}

    <script>
        let currentUser = ${usuarioLogado ? JSON.stringify(usuarioLogado.getPerfil()) : "null"};
        let bebidas = [];
        let usuarios = [];
        let currentFilter = 'Todas';

        // Carregar bebidas
        async function carregarBebidas() {
            try {
                const response = await fetch('/api/bebidas');
                const data = await response.json();
                if (data.success) {
                    bebidas = data.bebidas;
                    renderizarBebidas();
                    atualizarEstatisticas();
                }
            } catch (error) {
                mostrarAlerta('Erro ao carregar bebidas', 'error');
            }
        }

        // Login
        async function fazerLogin(event) {
            event.preventDefault();
            const email = document.getElementById('email').value;
            const senha = document.getElementById('senha').value;

            try {
                const response = await fetch('/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, senha })
                });

                const data = await response.json();

                if (data.success) {
                    location.reload();
                } else {
                    mostrarAlerta(data.message, 'error');
                }
            } catch (error) {
                mostrarAlerta('Erro ao fazer login', 'error');
            }
        }

        // Logout
        async function fazerLogout() {
            try {
                await fetch('/api/logout', { method: 'POST' });
                location.reload();
            } catch (error) {
                mostrarAlerta('Erro ao fazer logout', 'error');
            }
        }

        // Filtrar bebidas
        function filtrarBebidas(categoria) {
            currentFilter = categoria;
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');
            renderizarBebidas();
        }

        // Renderizar bebidas
        function renderizarBebidas() {
            const container = document.getElementById('bebidas-container');
            let bebidasFiltradas = currentFilter === 'Todas' 
                ? bebidas 
                : bebidas.filter(b => b.categoria === currentFilter);

            if (bebidasFiltradas.length === 0) {
                container.innerHTML = '<div class="empty-state"><p>Nenhuma bebida encontrada</p></div>';
                return;
            }

            container.innerHTML = bebidasFiltradas.map(bebida => {
                const stockClass = bebida.quantidadeEstoque < 20 ? 'low' : 
                                  bebida.quantidadeEstoque < 50 ? 'medium' : 'high';
                
                return \`
                    <div class="card">
                        <div class="card-header">
                            <div>
                                <div class="card-title">\${bebida.nome}</div>
                                <span class="card-category">\${bebida.categoria}</span>
                            </div>
                        </div>
                        <div class="card-body">
                            <div class="info-row">
                                <span class="info-label">Volume:</span>
                                <span class="info-value">\${bebida.volume}ml</span>
                            </div>
                            \${renderDetalhesEspecificos(bebida)}
                        </div>
                        <div class="price">R$ \${bebida.preco.toFixed(2)}</div>
                        <div class="stock \${stockClass}">
                            Estoque: \${bebida.quantidadeEstoque} unidades
                        </div>
                        \${currentUser && currentUser.tipo === 'Administrador' ? \`
                            <div class="card-actions">
                                <button class="btn btn-primary btn-sm" onclick="abrirModalQuantidade('\${bebida.nome}', \${bebida.quantidadeEstoque})">
                                    Atualizar
                                </button>
                                <button class="btn btn-danger btn-sm" onclick="removerBebida('\${bebida.nome}')">
                                    Remover
                                </button>
                            </div>
                        \` : ''}
                    </div>
                \`;
            }).join('');
        }

        // Renderizar detalhes específicos
        function renderDetalhesEspecificos(bebida) {
            let html = '';
            if (bebida.tipo === 'Refrigerante') {
                html += \`
                    <div class="info-row">
                        <span class="info-label">Sabor:</span>
                        <span class="info-value">\${bebida.sabor}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Com Gás:</span>
                        <span class="info-value">\${bebida.comGas ? 'Sim' : 'Não'}</span>
                    </div>
                \`;
            } else if (bebida.tipo === 'Suco') {
                html += \`
                    <div class="info-row">
                        <span class="info-label">Fruta:</span>
                        <span class="info-value">\${bebida.fruta}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Natural:</span>
                        <span class="info-value">\${bebida.natural ? 'Sim' : 'Não'}</span>
                    </div>
                \`;
            } else if (bebida.tipo === 'Cerveja') {
                html += \`
                    <div class="info-row">
                        <span class="info-label">Teor Alcoólico:</span>
                        <span class="info-value">\${bebida.teorAlcoolico}%</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Tipo:</span>
                        <span class="info-value">\${bebida.tipoCerveja}</span>
                    </div>
                \`;
            } else if (bebida.tipo === 'Água') {
                html += \`
                    <div class="info-row">
                        <span class="info-label">Com Gás:</span>
                        <span class="info-value">\${bebida.comGas ? 'Sim' : 'Não'}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Mineral:</span>
                        <span class="info-value">\${bebida.mineral ? 'Sim' : 'Não'}</span>
                    </div>
                \`;
            }
            return html;
        }

        // Atualizar estatísticas
        function atualizarEstatisticas() {
            if (currentUser && currentUser.tipo === 'Administrador') {
                const totalBebidas = bebidas.length;
                const totalEstoque = bebidas.reduce((sum, b) => sum + b.quantidadeEstoque, 0);
                const valorTotal = bebidas.reduce((sum, b) => sum + (b.preco * b.quantidadeEstoque), 0);

                document.getElementById('total-bebidas').textContent = totalBebidas;
                document.getElementById('total-estoque').textContent = totalEstoque;
                document.getElementById('valor-total').textContent = 'R$ ' + valorTotal.toFixed(2);
            }
        }

        // Adicionar bebida
        async function adicionarBebida(event) {
            event.preventDefault();
            const formData = new FormData(event.target);
            const data = Object.fromEntries(formData);

            try {
                const response = await fetch('/api/bebidas', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (result.success) {
                    mostrarAlerta('Bebida adicionada com sucesso!', 'success');
                    fecharModal('modalAdicionar');
                    event.target.reset();
                    carregarBebidas();
                } else {
                    mostrarAlerta(result.message, 'error');
                }
            } catch (error) {
                mostrarAlerta('Erro ao adicionar bebida', 'error');
            }
        }

        // Remover bebida
        async function removerBebida(nome) {
            if (!confirm(\`Deseja realmente remover \${nome}?\`)) return;

            try {
                const response = await fetch(\`/api/bebidas/\${encodeURIComponent(nome)}\`, {
                    method: 'DELETE'
                });

                const data = await response.json();

                if (data.success) {
                    mostrarAlerta('Bebida removida com sucesso!', 'success');
                    carregarBebidas();
                } else {
                    mostrarAlerta(data.message, 'error');
                }
            } catch (error) {
                mostrarAlerta('Erro ao remover bebida', 'error');
            }
        }

        // Atualizar quantidade
        async function atualizarQuantidade(event) {
            event.preventDefault();
            const nome = document.getElementById('update-nome').value;
            const quantidade = document.getElementById('update-quantidade').value;

            try {
                const response = await fetch(\`/api/bebidas/\${encodeURIComponent(nome)}/quantidade\`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ quantidade })
                });

                const data = await response.json();

                if (data.success) {
                    mostrarAlerta('Quantidade atualizada com sucesso!', 'success');
                    fecharModal('modalQuantidade');
                    carregarBebidas();
                } else {
                    mostrarAlerta(data.message, 'error');
                }
            } catch (error) {
                mostrarAlerta('Erro ao atualizar quantidade', 'error');
            }
        }

        // Criar usuário
        async function criarUsuario(event) {
            event.preventDefault();
            const formData = new FormData(event.target);
            const data = Object.fromEntries(formData);

            try {
                const response = await fetch('/api/usuarios', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (result.success) {
                    mostrarAlerta('Usuário criado com sucesso!', 'success');
                    fecharModal('modal-usuario');
                    carregarUsuarios();
                    event.target.reset();
                } else {
                    mostrarAlerta(result.message, 'error');
                }
            } catch (error) {
                mostrarAlerta('Erro ao criar usuário', 'error');
            }
        }

        // Carregar usuários
        async function carregarUsuarios() {
            try {
                const response = await fetch('/api/usuarios');
                const data = await response.json();
                if (data.success) {
                    usuarios = data.usuarios;
                    renderizarUsuarios(usuarios);
                }
            } catch (error) {
                mostrarAlerta('Erro ao carregar usuários', 'error');
            }
        }

        // Renderizar usuários
        function renderizarUsuarios(usuarios) {
            const container = document.getElementById('usuarios-container');
            
            if (usuarios.length === 0) {
                container.innerHTML = '<div class="empty-state"><p>Nenhum usuário cadastrado</p></div>';
                return;
            }

            container.innerHTML = usuarios.map(usuario => {
                const badgeClass = usuario.tipo === 'Administrador' ? 'badge-admin' : 'badge-atendente';
                
                return \`
                    <div class="card">
                        <div class="card-header">
                            <div>
                                <div class="card-title">\${usuario.nome}</div>
                                <span class="badge \${badgeClass}">\${usuario.tipo}</span>
                            </div>
                        </div>
                        <div class="card-body">
                            <div class="info-row">
                                <span class="info-label">Email:</span>
                                <span class="info-value">\${usuario.email}</span>
                            </div>
                        </div>
                    </div>
                \`;
            }).join('');
        }

        // Tabs
        function mudarAba(abaId) {
            document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
            
            event.target.classList.add('active');
            document.getElementById(abaId).classList.add('active');

            if (abaId === 'usuarios' && currentUser.tipo === 'Administrador') {
                carregarUsuarios();
            }
        }

        // Modais
        function abrirModal(modalId) {
            document.getElementById(modalId).classList.add('active');
        }

        function fecharModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
        }

        function abrirModalQuantidade(nome, quantidadeAtual) {
            document.getElementById('update-nome').value = nome;
            document.getElementById('update-quantidade').value = quantidadeAtual;
            abrirModal('modalQuantidade');
        }

        // Alternar campos do formulário
        function alterarTipoBebida() {
            const tipo = document.getElementById('tipo').value;
            document.querySelectorAll('.campos-especificos').forEach(el => el.style.display = 'none');
            const campoEspecifico = document.getElementById(\`campos-\${tipo.toLowerCase()}\`);
            if (campoEspecifico) {
                campoEspecifico.style.display = 'block';
            }
        }

        // Alertas
        function mostrarAlerta(mensagem, tipo) {
            const alertaDiv = document.createElement('div');
            alertaDiv.className = \`alert alert-\${tipo}\`;
            alertaDiv.textContent = mensagem;
            
            const container = document.querySelector('.container');
            container.insertBefore(alertaDiv, container.firstChild);
            
            setTimeout(() => alertaDiv.remove(), 5000);
        }

        // Inicializar
        if (currentUser) {
            carregarBebidas();
            if (currentUser.tipo === 'Administrador') {
                carregarUsuarios();
            }
        }

        // Fechar modal ao clicar fora
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.classList.remove('active');
            }
        }
    </script>
</body>
</html>
  `
}

function renderLogin() {
  return `
    <div class="login-container">
        <h2>Sistema de Bebidas</h2>
        <form onsubmit="fazerLogin(event)">
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" class="form-control" required>
            </div>
            <div class="form-group">
                <label for="senha">Senha</label>
                <input type="password" id="senha" class="form-control" required>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%;">Entrar</button>
        </form>
        <div class="login-info">
            <strong>Credenciais de Teste:</strong>
            <p>Admin: admin@bebidas.com / admin123</p>
            <p>atendente: joao@email.com / 123456</p>
        </div>
    </div>
    `
}

function renderDashboard(usuario) {
  const isAdmin = usuario.tipo === "Administrador"

  return `
    <div class="container">
        <div class="header">
            <h1>Sistema de Bebidas</h1>
            <div class="user-info">
                <span>${usuario.nome}</span>
                <span class="badge ${isAdmin ? "badge-admin" : "badge-atendente"}">${usuario.tipo}</span>
                <button class="btn btn-danger btn-sm" onclick="fazerLogout()">Sair</button>
            </div>
        </div>

        ${
          isAdmin
            ? `
        <div class="stats">
            <div class="stat-card">
                <div class="stat-label">Total de Bebidas</div>
                <div class="stat-value" id="total-bebidas">0</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Unidades em Estoque</div>
                <div class="stat-value" id="total-estoque">0</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Valor Total</div>
                <div class="stat-value" id="valor-total">R$ 0,00</div>
            </div>
        </div>
        `
            : ""
        }

        <div class="content">
            <div class="tabs">
                <button class="tab active" onclick="mudarAba('bebidas')">Bebidas</button>
                ${isAdmin ? '<button class="tab" onclick="mudarAba(\'adicionar\')">Adicionar Bebida</button>' : ""}
                ${isAdmin ? '<button class="tab" onclick="mudarAba(\'usuarios\')">Usuários</button>' : ""}
            </div>

            <div class="tab-content">
                <div id="bebidas" class="tab-pane active">
                    <div class="filters">
                        <button class="filter-btn active" onclick="filtrarBebidas('Todas')">Todas</button>
                        <button class="filter-btn" onclick="filtrarBebidas('Refrigerante')">Refrigerantes</button>
                        <button class="filter-btn" onclick="filtrarBebidas('Suco')">Sucos</button>
                        <button class="filter-btn" onclick="filtrarBebidas('Cerveja')">Cervejas</button>
                        <button class="filter-btn" onclick="filtrarBebidas('Água')">Águas</button>
                    </div>
                    <div class="grid" id="bebidas-container"></div>
                </div>

                ${
                  isAdmin
                    ? `
                <div id="adicionar" class="tab-pane">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>Adicionar Nova Bebida</h3>
                            <button class="close-btn" onclick="fecharModal('modalAdicionar')">&times;</button>
                        </div>
                        <div class="modal-body">
                            <form onsubmit="adicionarBebida(event)">
                                <div class="form-group">
                                    <label>Tipo de Bebida</label>
                                    <select id="tipo" name="tipo" class="form-control" onchange="alterarTipoBebida()" required>
                                        <option value="Refrigerante">Refrigerante</option>
                                        <option value="Suco">Suco</option>
                                        <option value="Cerveja">Cerveja</option>
                                        <option value="Água">Água</option>
                                    </select>
                                </div>

                                <div class="form-group">
                                    <label>Nome</label>
                                    <input type="text" name="nome" class="form-control" required>
                                </div>

                                <div class="form-group">
                                    <label>Preço (R$)</label>
                                    <input type="number" name="preco" step="0.01" class="form-control" required>
                                </div>

                                <div class="form-group">
                                    <label>Volume (ml)</label>
                                    <input type="number" name="volume" class="form-control" required>
                                </div>

                                <div class="form-group">
                                    <label>Quantidade em Estoque</label>
                                    <input type="number" name="quantidadeEstoque" class="form-control" required>
                                </div>

                                <!-- Campos específicos para Refrigerante -->
                                <div id="campos-refrigerante" class="campos-especificos">
                                    <div class="form-group">
                                        <label>Sabor</label>
                                        <input type="text" name="sabor" class="form-control">
                                    </div>
                                    <div class="form-group">
                                        <label>Com Gás</label>
                                        <select name="comGas" class="form-control">
                                            <option value="true">Sim</option>
                                            <option value="false">Não</option>
                                        </select>
                                    </div>
                                </div>

                                <!-- Campos específicos para Suco -->
                                <div id="campos-suco" class="campos-especificos" style="display: none;">
                                    <div class="form-group">
                                        <label>Fruta</label>
                                        <input type="text" name="fruta" class="form-control">
                                    </div>
                                    <div class="form-group">
                                        <label>Natural</label>
                                        <select name="natural" class="form-control">
                                            <option value="false">Não</option>
                                            <option value="true">Sim</option>
                                        </select>
                                    </div>
                                </div>

                                <!-- Campos específicos para Cerveja -->
                                <div id="campos-cerveja" class="campos-especificos" style="display: none;">
                                    <div class="form-group">
                                        <label>Teor Alcoólico (%)</label>
                                        <input type="number" name="teorAlcoolico" step="0.1" class="form-control">
                                    </div>
                                    <div class="form-group">
                                        <label>Tipo</label>
                                        <input type="text" name="tipoCerveja" class="form-control" placeholder="Ex: Lager, Pilsen, IPA">
                                    </div>
                                </div>

                                <!-- Campos específicos para Água -->
                                <div id="campos-água" class="campos-especificos" style="display: none;">
                                    <div class="form-group">
                                        <label>Com Gás</label>
                                        <select name="comGas" class="form-control">
                                            <option value="false">Não</option>
                                            <option value="true">Sim</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Mineral</label>
                                        <select name="mineral" class="form-control">
                                            <option value="true">Sim</option>
                                            <option value="false">Não</option>
                                        </select>
                                    </div>
                                </div>

                                <button type="submit" class="btn btn-secondary" style="width: 100%;">Adicionar Bebida</button>
                            </form>
                        </div>
                    </div>
                </div>

                <!-- Added users tab -->
                <div id="usuarios" class="tab-pane">
                    <h2 style="margin-bottom: 20px; color: var(--dark);">Gerenciar Usuários</h2>
                    
                    <div style="margin-bottom: 20px;">
                        <button class="btn btn-primary" onclick="abrirModal('modal-usuario')">
                            Criar Novo Usuário
                        </button>
                    </div>

                    <div id="usuarios-container" class="grid"></div>
                </div>
                `
                    : ""
                }
            </div>
        </div>

        <!-- Modal Adicionar -->
        <div id="modalAdicionar" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Adicionar Nova Bebida</h3>
                    <button class="close-btn" onclick="fecharModal('modalAdicionar')">&times;</button>
                </div>
                <div class="modal-body">
                    <form onsubmit="adicionarBebida(event)">
                        <div class="form-group">
                            <label>Tipo de Bebida</label>
                            <select id="tipo" name="tipo" class="form-control" onchange="alterarTipoBebida()" required>
                                <option value="Refrigerante">Refrigerante</option>
                                <option value="Suco">Suco</option>
                                <option value="Cerveja">Cerveja</option>
                                <option value="Água">Água</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label>Nome</label>
                            <input type="text" name="nome" class="form-control" required>
                        </div>

                        <div class="form-group">
                            <label>Preço (R$)</label>
                            <input type="number" name="preco" step="0.01" class="form-control" required>
                        </div>

                        <div class="form-group">
                            <label>Volume (ml)</label>
                            <input type="number" name="volume" class="form-control" required>
                        </div>

                        <div class="form-group">
                            <label>Quantidade em Estoque</label>
                            <input type="number" name="quantidadeEstoque" class="form-control" required>
                        </div>

                        <!-- Campos específicos para Refrigerante -->
                        <div id="campos-refrigerante" class="campos-especificos">
                            <div class="form-group">
                                <label>Sabor</label>
                                <input type="text" name="sabor" class="form-control">
                            </div>
                            <div class="form-group">
                                <label>Com Gás</label>
                                <select name="comGas" class="form-control">
                                    <option value="true">Sim</option>
                                    <option value="false">Não</option>
                                </select>
                            </div>
                        </div>

                        <!-- Campos específicos para Suco -->
                        <div id="campos-suco" class="campos-especificos" style="display: none;">
                            <div class="form-group">
                                <label>Fruta</label>
                                <input type="text" name="fruta" class="form-control">
                            </div>
                            <div class="form-group">
                                <label>Natural</label>
                                <select name="natural" class="form-control">
                                    <option value="false">Não</option>
                                    <option value="true">Sim</option>
                                </select>
                            </div>
                        </div>

                        <!-- Campos específicos para Cerveja -->
                        <div id="campos-cerveja" class="campos-especificos" style="display: none;">
                            <div class="form-group">
                                <label>Teor Alcoólico (%)</label>
                                <input type="number" name="teorAlcoolico" step="0.1" class="form-control">
                            </div>
                            <div class="form-group">
                                <label>Tipo</label>
                                <input type="text" name="tipoCerveja" class="form-control" placeholder="Ex: Lager, Pilsen, IPA">
                            </div>
                        </div>

                        <!-- Campos específicos para Água -->
                        <div id="campos-água" class="campos-especificos" style="display: none;">
                            <div class="form-group">
                                <label>Com Gás</label>
                                <select name="comGas" class="form-control">
                                    <option value="false">Não</option>
                                    <option value="true">Sim</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Mineral</label>
                                <select name="mineral" class="form-control">
                                    <option value="true">Sim</option>
                                    <option value="false">Não</option>
                                </select>
                            </div>
                        </div>

                        <button type="submit" class="btn btn-secondary" style="width: 100%;">Adicionar Bebida</button>
                    </form>
                </div>
            </div>
        </div>

        <!-- Modal Atualizar Quantidade -->
        <div id="modalQuantidade" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Atualizar Quantidade</h3>
                    <button class="close-btn" onclick="fecharModal('modalQuantidade')">&times;</button>
                </div>
                <div class="modal-body">
                    <form onsubmit="atualizarQuantidade(event)">
                        <input type="hidden" id="update-nome">
                        <div class="form-group">
                            <label>Nova Quantidade</label>
                            <input type="number" id="update-quantidade" class="form-control" required>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%;">Atualizar</button>
                    </form>
                </div>
            </div>
        </div>

        <!-- Modal Criar Usuário -->
        <div id="modal-usuario" class="modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Criar Novo Usuário</h3>
                    <button class="close-btn" onclick="fecharModal('modal-usuario')">&times;</button>
                </div>
                <div class="modal-body">
                    <form onsubmit="criarUsuario(event)">
                        <div class="form-group">
                            <label>Nome Completo</label>
                            <input type="text" name="nome" class="form-control" required>
                        </div>

                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" name="email" class="form-control" required>
                        </div>

                        <div class="form-group">
                            <label>Senha</label>
                            <input type="password" name="senha" class="form-control" minlength="6" required>
                            <small style="color: var(--gray); font-size: 12px;">Mínimo de 6 caracteres</small>
                        </div>

                        <div class="form-group">
                            <label>Tipo de Usuário</label>
                            <select name="tipo" class="form-control" required>
                                <option value="">Selecione...</option>
                                <option value="atendente">atendente</option>
                                <option value="Administrador">Administrador</option>
                            </select>
                        </div>

                        <button type="submit" class="btn btn-primary" style="width: 100%;">
                            Criar Usuário
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
    `
}

module.exports = { renderHTML }