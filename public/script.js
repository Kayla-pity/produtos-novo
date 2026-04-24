// ========================================
// VARIÁVEIS GLOBAIS
// ========================================

let produtoEmEdicao = null;

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

// Mostra uma mensagem modal
function mostrarMensagem(mensagem, tipo = 'Info') {
    const modal = document.getElementById('modalMessage');
    const modalText = document.getElementById('modalText');
    
    modalText.textContent = mensagem;
    modal.style.display = 'flex';
    
    // Define a cor baseado no tipo
    if (tipo === 'sucesso') {
        modal.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    } else if (tipo === 'erro') {
        modal.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    }
}

// Fecha o modal de mensagens
function fecharModal() {
    document.getElementById('modalMessage').style.display = 'none';
}

// Limpa o formulário
function limparFormulario() {
    document.getElementById('produtoForm').reset();
    produtoEmEdicao = null;
    document.querySelector('.form-section h2').textContent = 'Adicionar ou Editar produto';
}



// ========================================
// OPERAÇÕES COM A API
// ========================================

// Busca todos os produtos
async function carregarprodutosInfo() {
    const loadingMessage = document.getElementById('loadingMessage');
    const emptyMessage = document.getElementById('emptyMessage');
    const produtoList = document.getElementById('produtoList');
    
    loadingMessage.style.display = 'block';
    produtoList.innerHTML = '';
    
    try {
        const resposta = await fetch('/produtosInfo');
        
        if (!resposta.ok) {
            throw new Error('Erro ao buscar produtosInfo');
        }
        
        const produtosInfo = await resposta.json();
        loadingMessage.style.display = 'none';
        
        if (produtosInfo.length === 0) {
            emptyMessage.style.display = 'block';
            produtoList.innerHTML = '';
        } else {
            emptyMessage.style.display = 'none';
            exibirTabela(produtosInfo);
        }
    } catch (erro) {
        loadingMessage.style.display = 'none';
        emptyMessage.style.display = 'block';
        console.error('Erro:', erro);
        mostrarMensagem('Erro ao carregar os produtosInfo. Tente novamente.', 'erro');
    }
}

// Cria um novo produto
async function criarproduto(dados) {
    try {
        const resposta = await fetch('/produtosInfo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });
        
        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao criar produto');
        }
        
        const novoproduto = await resposta.json();
        mostrarMensagem('produto cadastrado com sucesso!', 'sucesso');
        limparFormulario();
        carregarprodutosInfo();
        
    } catch (erro) {
        console.error('Erro:', erro);
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// Atualiza um produto
async function atualizarproduto(id, dados) {
    try {
        const resposta = await fetch(`/produtosInfo/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });
        
        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao atualizar produto');
        }
        
        const produtoAtualizado = await resposta.json();
        mostrarMensagem('produto atualizado com sucesso!', 'sucesso');
        limparFormulario();
        carregarprodutosInfo();
        
    } catch (erro) {
        console.error('Erro:', erro);
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// Deleta um produto
async function deletarproduto(id) {
    if (!confirm('Tem certeza que deseja deletar este produto?')) {
        return;
    }
    
    try {
        const resposta = await fetch(`/produtosInfo/${id}`, {
            method: 'DELETE'
        });
        
        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao deletar produto');
        }
        
        mostrarMensagem('produto removido com sucesso!', 'sucesso');
        carregarprodutosInfo();
        
    } catch (erro) {
        console.error('Erro:', erro);
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// ========================================
// EXIBIÇÃO DE DADOS
// ========================================

// Exibe a tabela de produtosInfo
function exibirTabela(produtosInfo) {
    const produtoList = document.getElementById('produtoList');
    
    let html = `
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>nomeprod</th>
                    <th>preco</th>
                    <th>catprod</th>
                    <th>modelo</th>
                    <th>Fabricante</th>
                    <th>Estoque</th>
                    <th>locall</th>
                   
                </tr>
            </thead>
            <tbody>
    `;
    
    produtosInfo.forEach(produtosInfo => {
        html += `
            <tr>
                <td>#${produtosInfo.id}</td>
                <td>${produtosInfo.nomeprod}</td>
                <td>${produtosInfo.preco}</td>
                <td>${produtosInfo.catprod}</td>
                <td>${produtosInfo.modelo}</td>
                <td>${produtosInfo.fabricante}</td>
                <td>${produtosInfo.estoque}</td>
                <td>${produtosInfo.locall}</td>
                <td class="acoes">
                    <button class="btn btn-edit" onclick="editarproduto(${produtosInfo.id}, '${produtosInfo.nomeprod}', '${produtosInfo.preco}', '${produtosInfo.catprod}', '${produtosInfo.modelo}', '${produtosInfo.fabricante}', '${produtosInfo.estoque}', '${produtosInfo.locall}')">✏️ Editar</button>
                    <button class="btn btn-danger" onclick="deletarproduto(${produtosInfo.id})">🗑️ Deletar</button>
                </td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    produtoList.innerHTML = html;
}

// Carrega os dados do produto no formulário para edição
function editarproduto(id, nomeprod, preco, catprod, modelo, fabricante, estoque, locall) {
    produtoEmEdicao = id;
    
    document.getElementById('nomeprod').value = nomeprod;
    document.getElementById('preco').value = preco;
    document.getElementById('catprod').value = catprod;
    document.getElementById('modelo').value = modelo;
    document.getElementById('fabricante').value = fabricante;
    document.getElementById('estoque').value = estoque;
    document.getElementById('locall').value = locall;
    
    document.querySelector('.form-section h2').textContent = `Editando produto #${id}`;
    
    // Scroll até o formulário
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

// ========================================
// BUSCA E FILTRO
// ========================================

// Busca produtosInfo no backend
async function buscarprodutosInfo(tipo, valor) {
    const loadingMessage = document.getElementById('loadingMessage');
    const emptyMessage = document.getElementById('emptyMessage');
    const produtoList = document.getElementById('produtoList');
    
    loadingMessage.style.display = 'block';
    produtoList.innerHTML = '';
    
    try {
        const resposta = await fetch(`/produtosInfo/buscar?tipo=${tipo}&valor=${encodeURIComponent(valor)}`);
        
        if (!resposta.ok) {
            throw new Error('Erro ao buscar produtosInfo');
        }
        
        const produtosInfo = await resposta.json();
        loadingMessage.style.display = 'none';
        
        if (produtosInfo.length === 0) {
            emptyMessage.style.display = 'block';
            produtoList.innerHTML = '';
        } else {
            emptyMessage.style.display = 'none';
            exibirTabela(produtosInfo);
        }
    } catch (erro) {
        loadingMessage.style.display = 'none';
        emptyMessage.style.display = 'block';
        console.error('Erro:', erro);
        mostrarMensagem('Erro ao buscar os produtosInfo. Tente novamente.', 'erro');
    }
}

// Filtra produtosInfo pela busca (agora busca no backend)
function filtrarprodutosInfo() {
    const searchInput = document.getElementById('searchInput');
    const searchType = document.getElementById('searchType');
    const valor = searchInput.value.trim();
    
    if (valor === '') {
        // Se vazio, carrega todos
        carregarprodutosinfo();
    } else {
        // Busca no backend
        buscarprodutosInfo(searchType.value, valor);
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Carrega os produtosInfo ao abrir a página
    carregarprodutosInfo();
    
    // Formulário de envio
    document.getElementById('produtoForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const nomeprod = document.getElementById('nomeprod').value.trim();
        const preco = document.getElementById('preco').value.trim();
        const catprod = document.getElementById('catprod').value.trim();
        const modelo = document.getElementById('modelo').value.trim();
        const fabricante = document.getElementById('fabricante').value.trim();
        const estoque = document.getElementById('estoque').value.trim();
        const locall = document.getElementById('locall').value.trim();
        
        // Validação básica
        if (!nomeprod || !preco || !catprod || !modelo || !fabricante || !estoque || !locall) {
            mostrarMensagem('Por favor, preencha todos os campos!', 'erro');
            return;
        }
        
        const dados = { nomeprod, preco, catprod, modelo, fabricante, estoque, locall };
        
        if (produtoEmEdicao) {
            atualizarproduto(produtoEmEdicao, dados);
        } else {
            criarproduto(dados);
        }
    });
    
    // Botão Limpar Formulário
    document.getElementById('btnLimpar').addEventListener('click', limparFormulario);
    
    // Botão Recarregar Lista
    document.getElementById('btnRecarregar').addEventListener('click', carregarprodutosInfo);
    
    // Botão Buscar
    document.getElementById('btnBuscar').addEventListener('click', filtrarprodutosInfo);
    
    // Busca em tempo real (opcional, pode ser removido se quiser apenas botão)
    document.getElementById('searchInput').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            filtrarprodutosInfo();
        }
    });
    
    // Fechar modal ao clicar fora
    document.getElementById('modalMessage').addEventListener('click', function(e) {
        if (e.target === this) {
            fecharModal();
        }
    });
});