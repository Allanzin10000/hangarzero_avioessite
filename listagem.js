
// Recupera os produtos salvos
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];


// Elementos das telas
const areaLista = document.getElementById("areaLista");
const areaEdicao = document.getElementById("areaEdicao");
const areaExclusao = document.getElementById("areaExclusao");

const lista = document.getElementById("listaProdutos");


// Campos de edição
const formulario = document.getElementById("formEdicao");

const codigo = document.getElementById("codigoEdicao");
const produto = document.getElementById("produtoEdicao");
const descricao = document.getElementById("descricaoEdicao");
const preco = document.getElementById("precoEdicao");
const foto = document.getElementById("fotoEdicao");


// Guarda o código do produto selecionado
let codigoSelecionado = "";


// --------------------------------------------------
// CARREGAR IMAGEM
// --------------------------------------------------

function carregarImagem(nome, elemento) {

    const extensoes = [".jpg", ".jpeg", ".png", ".webp"];

    let indice = 0;

    elemento.onerror = function() {

        indice++;

        if (indice < extensoes.length) {

            elemento.src = "imagens/" + nome + extensoes[indice];

        } else {

            elemento.removeAttribute("src");

        }

    };

    elemento.src = "imagens/" + nome + extensoes[indice];

}


// --------------------------------------------------
// MOSTRAR PRODUTOS
// --------------------------------------------------

function listarProdutos() {

    lista.innerHTML = "";

    produtos.forEach(function(item) {

        const linha = document.createElement("tr");

        const colunaCodigo = document.createElement("td");
        colunaCodigo.textContent = item.codigo;

        const colunaProduto = document.createElement("td");
        colunaProduto.textContent = item.nome;

        const colunaDescricao = document.createElement("td");
        colunaDescricao.textContent = item.descricao;

        const colunaPreco = document.createElement("td");
        colunaPreco.textContent = "R$ " + item.preco.toFixed(2);

        const colunaAcoes = document.createElement("td");


        // Botão editar
        const botaoEditar = document.createElement("button");

        botaoEditar.textContent = "Editar";

        botaoEditar.addEventListener("click", function() {

            editarProduto(item.codigo);

        });


        // Botão excluir
        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";

        botaoExcluir.addEventListener("click", function() {

            excluirProduto(item.codigo);

        });


        colunaAcoes.appendChild(botaoEditar);
        colunaAcoes.appendChild(botaoExcluir);

        linha.appendChild(colunaCodigo);
        linha.appendChild(colunaProduto);
        linha.appendChild(colunaDescricao);
        linha.appendChild(colunaPreco);
        linha.appendChild(colunaAcoes);

        lista.appendChild(linha);

    });

}


// --------------------------------------------------
// ABRIR TELA DE EDIÇÃO
// --------------------------------------------------

function editarProduto(codigoProduto) {

    const item = produtos.find(function(produto) {

        return produto.codigo === codigoProduto;

    });

    if (item) {

        codigoSelecionado = item.codigo;

        codigo.value = item.codigo;
        produto.value = item.nome;
        descricao.value = item.descricao;
        preco.value = item.preco;
        foto.value = item.foto;

        carregarImagem(item.foto, document.getElementById("imagemEdicao"));

        areaLista.hidden = true;
        areaEdicao.hidden = false;
        areaExclusao.hidden = true;

    }

}


// --------------------------------------------------
// SALVAR ALTERAÇÕES
// --------------------------------------------------

formulario.addEventListener("submit", function(event) {

    event.preventDefault();


    // Verifica campos vazios
    if (
        produto.value.trim() === "" ||
        descricao.value.trim() === "" ||
        preco.value.trim() === "" ||
        foto.value.trim() === ""
    ) {

        alert("Preencha todos os campos!");

        return;

    }


    // Verifica o nome
    if (produto.value.trim().length < 5) {

        alert("O nome deve ter pelo menos 5 caracteres!");

        return;

    }


    // Verifica o preço
    if (
        !Number.isFinite(Number(preco.value)) ||
        Number(preco.value) < 0
    ) {

        alert("Digite um preço válido!");

        return;

    }


    // Verifica o nome da imagem
    if (foto.value.trim().length > 10) {

        alert("O nome da imagem deve ter no máximo 10 caracteres!");

        return;

    }


    // Procura o produto selecionado
    const indice = produtos.findIndex(function(item) {

        return item.codigo === codigoSelecionado;

    });


    if (indice !== -1) {

        // Atualiza os dados do produto
        produtos[indice].nome = produto.value.trim();

        produtos[indice].descricao = descricao.value.trim();

        produtos[indice].preco = Number(preco.value);

        produtos[indice].foto = foto.value.trim();


        // Salva as alterações
        localStorage.setItem("produtos", JSON.stringify(produtos));

        alert("Produto alterado com sucesso!");

        voltarListagem();

    }

});


// --------------------------------------------------
// CANCELAR EDIÇÃO
// --------------------------------------------------

document.getElementById("botaoCancelarEdicao").addEventListener("click", function() {

    voltarListagem();

});


// --------------------------------------------------
// ABRIR TELA DE EXCLUSÃO
// --------------------------------------------------

function excluirProduto(codigoProduto) {

    const item = produtos.find(function(produto) {

        return produto.codigo === codigoProduto;

    });

    if (item) {

        codigoSelecionado = item.codigo;

        // Mostra os dados do produto
        document.getElementById("exclusaoCodigo").textContent = item.codigo;

        document.getElementById("exclusaoProduto").textContent = item.nome;

        document.getElementById("exclusaoDescricao").textContent = item.descricao;

        document.getElementById("exclusaoPreco").textContent = "R$ " + item.preco.toFixed(2);

        document.getElementById("exclusaoFoto").textContent = item.foto;

        carregarImagem(item.foto, document.getElementById("imagemExclusao"));


        // Abre a tela de exclusão
        areaLista.hidden = true;
        areaEdicao.hidden = true;
        areaExclusao.hidden = false;

    }

}


// --------------------------------------------------
// CONFIRMAR EXCLUSÃO
// --------------------------------------------------

document.getElementById("botaoConfirmarExclusao").addEventListener("click", function() {

    produtos = produtos.filter(function(item) {

        return item.codigo !== codigoSelecionado;

    });

    localStorage.setItem("produtos", JSON.stringify(produtos));

    alert("Produto excluído com sucesso!");

    voltarListagem();

});


// --------------------------------------------------
// CANCELAR EXCLUSÃO
// --------------------------------------------------

document.getElementById("botaoCancelarExclusao").addEventListener("click", function() {

    voltarListagem();

});


// --------------------------------------------------
// VOLTAR PARA A LISTAGEM
// --------------------------------------------------

function voltarListagem() {

    areaLista.hidden = false;

    areaEdicao.hidden = true;

    areaExclusao.hidden = true;

    formulario.reset();

    codigoSelecionado = "";

    listarProdutos();

}


// --------------------------------------------------
// INICIAR A PÁGINA
// --------------------------------------------------

listarProdutos();
