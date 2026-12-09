const formulario = document.querySelector("form");

const codigo = document.getElementById("codigo");
const produto = document.getElementById("produto");
const descricao = document.getElementById("descricao");
const preco = document.getElementById("preco");
const fotoDesc = document.getElementById("fotoDesc");

const foto = document.getElementById("foto");
//-------------------------------------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------------------------------------
function gerarCodigo() {

    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let codigoGerado = "";

    for (let i = 0; i < 4; i++) {

        let indice = Math.floor(Math.random() * caracteres.length);

        codigoGerado += caracteres[indice];

    }

    return codigoGerado;
}

codigo.value = gerarCodigo();
//-------------------------------------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------------------------------------
fotoDesc.addEventListener("input", function() {

    const nomeImagem = fotoDesc.value.trim();

    const extensoes = [".jpg", ".jpeg", ".png", ".webp"];

    let indice = 0;

    function carregarImagem() {

        if (indice >= extensoes.length) {
            foto.removeAttribute("src");
            return;
        }

        foto.src = "imagens/" + nomeImagem + extensoes[indice];

        foto.onerror = function() {

            indice++;

            carregarImagem();

        };

    }

    carregarImagem();

});
//-------------------------------------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------------------------------------
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Verifica se algum campo está vazio
    if (
        codigo.value.trim() === "" ||
        produto.value.trim() === "" ||
        descricao.value.trim() === "" ||
        preco.value.trim() === "" ||
        fotoDesc.value.trim() === ""
    ) {

        alert("Preencha todos os campos!");

        return;
    }

    // Verifica o tamanho do nome
    if (produto.value.trim().length < 5) {

        alert("O nome do produto deve ter pelo menos 5 caracteres!");

        return;
    }

    // Verifica o preço
    if (!Number.isFinite(Number(preco.value))) {

        alert("Digite um preço válido!");

        return;
    }

    // Verifica o tamanho do nome da imagem
    if (fotoDesc.value.trim().length > 10) {

        alert("O nome da imagem deve ter no máximo 10 caracteres!");

        return;
    }

    // Cria o objeto do produto
    const novoProduto = {

        codigo: codigo.value,
        nome: produto.value,
        descricao: descricao.value,
        preco: Number(preco.value),
        foto: fotoDesc.value

    };

    // Recupera os produtos salvos
    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

    // Adiciona o novo produto
    produtos.push(novoProduto);

    // Salva no localStorage
    localStorage.setItem("produtos", JSON.stringify(produtos));

    alert("Produto cadastrado com sucesso!");

    formulario.reset();

    // Gera um novo código para o próximo cadastro
    codigo.value = gerarCodigo();

    foto.removeAttribute("src");
});

