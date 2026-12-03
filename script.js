const listaCarros = document.querySelector(".carros-destaque");
const carros = [{
        id: 1, marca: "Volkswagen", modelo: "Gol", ano: 2019, motor: "1.0", combustivel: "Flex", preco: 45900, imagem: "img/gol.jpg"
    },
    {
        id: 2, marca: "Chevrolet", modelo: "Onix", ano: 2020,
        motor: "1.0", combustivel: "Flex", preco: 63900, imagem: "img/onix.jpg"
    }];

function exibirCarros() {
    listaCarros.replaceChildren();

    carros.forEach((carro) => {
        const article = document.createElement("article");
        const imagem = document.createElement("img");
        const div = document.createElement("div");
        const modelo = document.createElement("h3");
        const informacoes = document.createElement("p");
        const preco = document.createElement("p");
        const button = document.createElement("button");

        article.classList.add("carro");
        imagem.src = carro.imagem;
        imagem.alt = carro.marca + " " + carro.modelo;
        modelo.textContent = carro.marca + " " + carro.modelo;
        informacoes.textContent = "ano: " + carro.ano + " | motor: " + carro.motor + " | combustivel: " + carro.combustivel;
        preco.textContent = carro.preco.toLocaleString("pt-BR", {style: "currency", currency: "BRL"});
        button.textContent = "Ver Detalhes";

        div.appendChild(modelo);
        div.appendChild(informacoes);
        div.appendChild(preco);
        div.appendChild(button);

        article.appendChild(imagem);
        article.appendChild(div);

        listaCarros.appendChild(article);
    });
}

exibirCarros();