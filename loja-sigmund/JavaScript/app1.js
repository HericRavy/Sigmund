
const lista = [];

class Camisa {
    constructor(id, img, nome, preco) {
        this.id = id;
        this.img = img;
        this.nome = nome;
        this.preco = preco;
    }   
    comoCard(){
        const card = document.createElement("article");
        card.setAttribute("class", "camisa-card");
        card.innerHTML = `
         <img src="${this.img}" alt="${this.nome}"/>
         <div class="camisa-card-body">
            <h3>${this.nome}</h3>
            <a class="btn" href="detalhes.html?id=${this.id}">Ver detalhe</a>
         </div>
        `
        return card;
    }

    comoDetalhe(){
        return `
            <div class="detail-photo">
                <img src="${this.img}"/>
            </div>
            <div class="detail-info">
                <h1>${this.nome}</h1>
                <p>${this.preco}</p>
            </div>
        `
    }
}



window.addEventListener("load", function() {
    const c1 = new Camisa(1, "./img/camisa_basica-preta.png", "Camisa Básica Preta", 59.90);
    const c2 = new Camisa(2, "./img/camisa-basica-vinho.png", "Camisa Básica Vinho", 59.90);
    const c3 = new Camisa(3, "./img/camisa-basica-cinza.png", "Camisa Básica Cinza", 59.90);
    const c4 = new Camisa(4, "./img/camisa-basica-verde-oliva.png", "Camisa Básica Verde Oliva", 59.90);
    const c5 = new Camisa(5, "./img/camisa-estampada-gengar.webp", "Camisa Gengar", 69.90);
    const c6 = new Camisa(6, "./img/camisa-luffy-g5.jpg", "Camisa Luffy", 79.90);
    const c7 = new Camisa(7, "./img/jin-woo.jpg", "Camisa Jin-Woo", 79.90);
    const c8 = new Camisa(8, "./img/goku-vegeta.jpg", "Camisa Goku-Vegeta", 79.90);
    const c9 = new Camisa(9, "./img/camisa-zoro.jpg", "Camisa Zoro", 79.90);
    const c10 = new Camisa(10, "./img/levi.jpg", "Camisa Levi", 79.90);
    const c11 = new Camisa(11, "./img/sukuna.jpg", "Camisa Sukuna", 79.90);
    const c12 = new Camisa(12, "./img/gojo.jpg", "Camisa Gojo", 79.90);
    const c13 = new Camisa(13, "./img/camisa-dos-homens-aranhas-se-apontando.png", "Camisa Homens Aranhas se apontando", 99.90);
    const c14 = new Camisa(14, "./img/Camisa-Deadpool-e-Wolverine.png", "Camisa Deadpool e Wolverine", 99.90);
    const c15 = new Camisa(15, "./img/Camisa-Anéis-do-Poder.png", "Camisa de Anéis do Poder", 99.90);

    lista.push(c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15);

    exibirLista();
    

});

function exibirLista(qtd = null, nome = null) {

    if (qtd != null) {
        tam = qtd;
    } else {
        tam = lista.length;
    }

    const camisa_list = document.getElementById("camisa-list");
    camisa_list.innerHTML = "";

    for (let i = 0; i < tam; i++) {

        let item = lista[i];

        if (
            nome == null ||
            item.nome.toLowerCase().trim().includes(nome.toLowerCase().trim())
        ) {
            camisa_list.append(item.comoCard());
        }
    }
}
function pesquisar() {
    const nome = document.getElementById("pesquisa").value;
    exibirLista(null, nome);

}

window.addEventListener("load", function() {
    const id = Number(new URLSearchParams(location.search).get("id"));
    const camisa = lista.find(c => c.id === id);

    if (!camisa) return;

    document.querySelector(".imagem-principal img").src = camisa.img;
    document.querySelector(".informacoes h2").textContent = camisa.nome;
});