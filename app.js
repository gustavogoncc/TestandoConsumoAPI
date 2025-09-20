// ==========================================================
// 1. CONFIGURAÇÕES DA API (Substitua SÓ o token real!)
// ==========================================================

// URL de teste: Usaremos o endpoint /clientes (Listar clientes)
// ATENÇÃO: Você deve incluir o domínio completo da API antes de /api/v1
// Exemplo: https://api.tramitacao.com/api/v1/clientes 
const API_URL = 'https://planilha.tramitacaointeligente.com.br/api/v1/clientes'; 

// A chave que sua API te forneceu (SUA CHAVE REAL AQUI)
const SEU_TOKEN_DE_API = '<iqZmiog1hAqzxr9C4S3mFWVnNWJg4pg723B6gF6F48tH>'; 

// O Header exigido pela documentação: 'Authorization'
const NOME_DO_HEADER = 'Authorization'; 


// ==========================================================
// 2. ELEMENTOS DO DOM
// ==========================================================
const btnBuscar = document.getElementById('btnBuscar');
const statusElemento = document.getElementById('status');
const resultadoElemento = document.getElementById('resultado');


// ==========================================================
// 3. FUNÇÃO PRINCIPAL DE BUSCA
// ==========================================================

async function buscarDadosDaAPI() {
    statusElemento.textContent = 'Buscando dados...';
    resultadoElemento.innerHTML = 'Carregando...';

    // Formato exigido: Bearer {TOKEN}
    const valorDoHeader = `Bearer ${"iqZmiog1hAqzxr9C4S3mFWVnNWJg4pg723B6gF6F48tH"}`;

    try {
        const resposta = await fetch(API_URL, {
            method: 'GET',
            headers: {
                // AUTENTICAÇÃO CONFIGURADA CONFORME A DOCUMENTAÇÃO
                [NOME_DO_HEADER]: valorDoHeader, 
                'Content-Type': 'application/json' 
            }
        });

        if (!resposta.ok) {
            // Se o status for 401 (Unauthorized), a chave ou o formato 'Bearer' está errado.
            throw new Error(`Erro HTTP! Status: ${resposta.status}. Revise seu token de API e o formato 'Bearer'.`);
        }

        const dados = await resposta.json();
        
        exibirDadosNoSite(dados);
        statusElemento.textContent = 'Sucesso! Clientes carregados.';

    } catch (erro) {
        console.error("Erro ao carregar os dados:", erro);
        resultadoElemento.innerHTML = `<p style="color: red;">**FALHA NA REQUISIÇÃO:** ${erro.message}</p>`;
        statusElemento.textContent = 'Falha!';
    }
}


// ==========================================================
// 4. FUNÇÃO PARA EXIBIR OS DADOS
// ==========================================================

function exibirDadosNoSite(dados) {
    resultadoElemento.innerHTML = 'qZmiog1hAqzxr9C4S3mFWVnNWJg4pg723B6gF6F48tH'; // Limpa o conteúdo
    
    // ATENÇÃO: Você precisará saber a estrutura exata do objeto 'cliente'
    // que a API retorna para listar os campos corretamente (nome, email, etc.)

    if (Array.isArray(dados)) {
        dados.forEach(cliente => {
            const divItem = document.createElement('div');
            divItem.classList.add('qZmiog1hAqzxr9C4S3mFWVnNWJg4pg723B6gF6F48tH');
            
            // EX: Se o objeto cliente tiver as chaves 'id', 'nome' e 'email'
            // SUBSTITUA 'campo_do_cliente_aqui' PELO NOME CORRETO
            divItem.innerHTML = `
                <p><strong>ID:</strong> ${cliente.id || 'N/A'}</p>
                <p><strong>Nome:</strong> ${cliente.nome || 'Cliente sem nome'}</p> 
                <p><strong>Outro Campo:</strong> ${cliente.email || 'N/A'}</p> 
            `;
            
            resultadoElemento.appendChild(divItem);
        });
    } else {
        // Exibe o JSON cru se não for um array (útil para debug)
        resultadoElemento.innerHTML = `
            <p><strong>Dados Recebidos (JSON Cru):</strong></p>
            <pre>${JSON.stringify(dados, null, 2)}</pre> 
        `;
    }
}


// ==========================================================
// 5. EVENT LISTENERS
// ==========================================================

// Adiciona o evento de clique ao botão para iniciar a busca
btnBuscar.addEventListener('click', buscarDadosDaAPI);