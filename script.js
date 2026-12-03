//filtro
const inputBusca = document.querySelector(".input-busca");//aplicado
const selectMarca = document.querySelector(".btn-marca");//aplicado
const selectPreco = document.querySelector(".btn-preco");//aplicado
const btnBuscar = document.querySelector(".btn-buscar");//aplicado

//modal
const modalModelo  = document.querySelector(".carro-modelo");
const modalMarca = document.querySelector(".carro-marca");
const modalPreco = document.querySelector(".carro-preco");
const modalDescricao = document.querySelector(".carro-descricao");
const modal = document.getElementById("modal-carro")
const modalImagem = document.querySelector(".carro-imagem");
const btnFechar = document.querySelector(".close");

//anuncios
const listaCarros = document.querySelector(".carros-destaque"); //aplicado
const carros = [{
        id: 1, marca: "Volkswagen", modelo: "Gol", ano: 2019, motor: "1.0", combustivel: "Flex", preco: 45900, imagem: "img/gol.jpg"
    },
    {
        id: 2, marca: "Chevrolet", modelo: "Onix", ano: 2020, motor: "1.0", combustivel: "Flex", preco: 63900, imagem: "img/onix.jpg"
    },
    {
        id: 3, marca: "Toyota", modelo: "Corolla", ano: 2022, motor: "2.0", combustivel: "Flex", preco: 119900, imagem: "img/corolla.webp"
    },
    {
        id: 4, marca: "Honda", modelo: "Civic", ano: 2021, motor: "2.0", combustivel: "Flex", preco: 109900, imagem: "img/civic.jpg"
    },
    {
        id: 5, marca: "Hyundai", modelo: "HB20", ano: 2022, motor: "1.0", combustivel: "Flex", preco: 74900, imagem: "img/hb20.jpeg"
    },
    {
        id: 6, marca: "Fiat", modelo: "Argo", ano: 2021, motor: "1.3", combustivel: "Flex", preco: 69900, imagem: "img/argo.jpg"
    },
    {
        id: 7, marca: "Volkswagen", modelo: "Polo", ano: 2023, motor: "1.0 Turbo", combustivel: "Flex", preco: 89900, imagem: "img/polo.avif"
    },
    {
        id: 8, marca: "Fiat", modelo: "Uno", ano: 2018, motor: "1.0", combustivel: "Flex", preco: 35900, imagem: "img/uno.jpg"
    }];

    //anuncios
function exibirCarros(lista) {
    listaCarros.replaceChildren();

    lista.forEach((carro) => {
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
        button.addEventListener("click", () => {
            abrirModal(carro);
        })
        imagem.addEventListener("click", () => {
            abrirModal(carro);
        });

        div.appendChild(modelo);
        div.appendChild(informacoes);
        div.appendChild(preco);
        div.appendChild(button);

        article.appendChild(imagem);
        article.appendChild(div);

        listaCarros.appendChild(article);
    });
}

exibirCarros(carros);

//filtro
btnBuscar.addEventListener("click", () => {
    const pesquisa = inputBusca.value.toLowerCase().trim();
    filtrarCarros(pesquisa, selectMarca.value, selectPreco.value);
});

function filtrarCarros(pesquisa, marca, precoMaximo) {
    let carrosFiltrados = [...carros];
    if (pesquisa !== "") {
        carrosFiltrados = carrosFiltrados.filter((carro) => {
            return (carro.marca + " " + carro.modelo).toLowerCase().includes(pesquisa);
        });
    }

    if (marca !== "") {
        carrosFiltrados = carrosFiltrados.filter((carro) => carro.marca === marca);
    }

    if (precoMaximo === "50000") {
        carrosFiltrados = carrosFiltrados.filter((carro) => carro.preco <= 50000);
    } else if (precoMaximo === "100000") {
        carrosFiltrados = carrosFiltrados.filter((carro) => carro.preco > 50000 && carro.preco <= 100000);
    } else if (precoMaximo === "acima") {
        carrosFiltrados = carrosFiltrados.filter((carro) => carro.preco > 100000);
    }

    if (carrosFiltrados.length === 0) {
        listaCarros.replaceChildren();
        const mensagem = document.createElement("p");
        mensagem.textContent = "Nenhum carro encontrado.";
        listaCarros.appendChild(mensagem);
    } else {
        exibirCarros(carrosFiltrados);
    }
}

function abrirModal(carro) {
    
    modalImagem.src = carro.imagem;
    modalImagem.alt = carro.marca + " " + carro.modelo;
    modalModelo.textContent = carro.modelo;
    modalMarca.textContent = carro.marca;
    modalDescricao.textContent = carro.modalDescricao;
    modalPreco.textContent = carro.preco.toLocaleString("pt-BR", {style: "currency", currency:"BRL"});

    modal.showModal();
}

btnFechar.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.close();
    }
});