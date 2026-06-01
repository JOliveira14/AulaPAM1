// Lista de produtos
const produtos = [
    { nome: "Mouse Gamer", preco: 45 },
    { nome: "Teclado Mecânico", preco: 120 },
    { nome: "Headset", preco: 80 },
    { nome: "Mousepad", preco: 25 },
    { nome: "Webcam", preco: 150 }
];

// Carrinho
let carrinho = [];

// Elementos do HTML
const listaProdutos = document.querySelector("#listaProdutos");
const listaCarrinho = document.querySelector("#listaCarrinho");
const totalSpan = document.querySelector("#total");
const filtro = document.querySelector("#filtro");
const limparCarrinho = document.querySelector("#limparCarrinho");
const pagamento = document.querySelector("#pagamento");
const parcelamento = document.querySelector("#parcelamento");

// Mostrar produtos
function listarProdutos(lista) {

    listaProdutos.innerHTML = "";

    lista.forEach(produto => {

        const div = document.createElement("div");
        div.classList.add("produto");

        div.innerHTML = `
            <h3>${produto.nome}</h3>
            <p>Preço: R$ ${produto.preco.toFixed(2)}</p>
            <button>Adicionar ao Carrinho</button>
        `;

        div.querySelector("button")
            .addEventListener("click", () => {
                adicionarCarrinho(produto);
            });

        listaProdutos.appendChild(div);
    });
}

// Adicionar ao carrinho
function adicionarCarrinho(produto) {

    const itemExistente = carrinho.find(item =>
        item.nome === produto.nome
    );

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1
        });
    }

    atualizarCarrinho();
}

// Remover item
function removerCarrinho(nome) {

    const item = carrinho.find(produto =>
        produto.nome === nome
    );

    if (item.quantidade > 1) {
        item.quantidade--;
    } else {
        carrinho = carrinho.filter(produto =>
            produto.nome !== nome
        );
    }

    atualizarCarrinho();
}

// Atualizar carrinho
function atualizarCarrinho() {

    listaCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        listaCarrinho.innerHTML =
            "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach(item => {

        const div = document.createElement("div");
        div.classList.add("itemCarrinho");

        div.innerHTML = `
            <h4>${item.nome}</h4>

            <p>
                Quantidade: ${item.quantidade}
            </p>

            <p>
                Total: R$ ${(item.preco * item.quantidade).toFixed(2)}
            </p>

            <button class="mais">+</button>
            <button class="menos">-</button>
        `;

        div.querySelector(".mais")
            .addEventListener("click", () => {

                item.quantidade++;
                atualizarCarrinho();
            });

        div.querySelector(".menos")
            .addEventListener("click", () => {

                removerCarrinho(item.nome);
            });

        listaCarrinho.appendChild(div);
    });

    atualizarTotal();
    salvarCarrinho();
}

// Atualizar total
function atualizarTotal() {

    let total = 0;
    let quantidadeTotal = 0;

    carrinho.forEach(item => {

        total += item.preco * item.quantidade;
        quantidadeTotal += item.quantidade;
    });

    if (pagamento) {

        switch (pagamento.value) {

            case "avista":
                total *= 0.9;
                break;

            case "debito":
                total = total;
                break;

            case "credito":
                total = total;
                break;
        }
    }

    totalSpan.textContent = total.toFixed(2);

    const qtdItens =
        document.querySelector("#qtdItens");

    if (qtdItens) {
        qtdItens.textContent = quantidadeTotal;
    }
}

// Salvar localStorage
function salvarCarrinho() {

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );
}

// Carregar localStorage
function carregarCarrinho() {

    const dados =
        localStorage.getItem("carrinho");

    if (dados) {
        carrinho = JSON.parse(dados);
    }

    atualizarCarrinho();
}

// Filtrar produtos
function filtrarProdutos() {

    let listaFiltrada = [];

    switch (filtro.value) {

        case "ate50":
            listaFiltrada = produtos.filter(produto =>
                produto.preco <= 50
            );
            break;

        case "acima50":
            listaFiltrada = produtos.filter(produto =>
                produto.preco > 50
            );
            break;

        default:
            listaFiltrada = produtos;
    }

    listarProdutos(listaFiltrada);
}

// Mudança no filtro
filtro.addEventListener("change", filtrarProdutos);

// Forma de pagamento
pagamento.addEventListener("change", () => {

    if (pagamento.value === "credito") {

        parcelamento.innerHTML = `
            <label>Parcelamento:</label>

            <select id="parcelas">
                <option>1x sem juros</option>
                <option>2x sem juros</option>
                <option>3x sem juros</option>
                <option>6x sem juros</option>
            </select>
        `;
    }
    else {

        parcelamento.innerHTML = "";
    }

    atualizarTotal();
});

// Limpar carrinho
limparCarrinho.addEventListener("click", () => {

    carrinho = [];

    atualizarCarrinho();
});

// Carregamento inicial
document.addEventListener("DOMContentLoaded", () => {

    listarProdutos(produtos);
    carregarCarrinho();
});