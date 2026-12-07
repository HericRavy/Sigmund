const lista = []
class Camisa{
    constructor(id, imagem, nome, preco){
        this.id = id;
        this.imagem = imagem;
        this.nome = nome;
        this.preco = preco;
    }
}

window.addEventListener("load", function(e)){
    const c1 = new Camisa(1, "./img/camisa_basica-preta.png", "Camisa Básica Preta", 59,90);
    const c2 = new Camisa(2, "./img/camisa-basica-cinza.png", "Camisa Básica Cinza", 59,90);
    const c3 = new Camisa(3, "./img/camisa-basica-verde-oliva.png", "Camisa Básica Verde Oliva", 59,90);
    const c4 = new Camisa(4, "./img/camisa-basica-vinho.png", "Camisa Básica Vinho", 59,90);
    const c5 = new Camisa(5, "./img/camisa-estampada-gengar.webp", "Camisa Gengar", 79,90);
    const c6 = new Camisa(6, "./img/camisa-luffy-g5.jpg", "Camisa Luffy", 79,90);
    const c7 = new Camisa(7, "./img/camisa-zoro.jpg", "Camisa Zoro", 79,90);
    const c8 = new Camisa(8, "./img/gojo.jpg", "Camisa Gojo", 79,90);
    const c9 = new Camisa(9, "./img/goku-vegeta.jpg", "Camisa Goku & Vegeta", 79,90);
    const c10 = new Camisa(10, "./img/jin-woo.jpg", "Camisa JinWoo", 79,90);
    const c11 = new Camisa(11, "./img/levi.jpg", "Camisa Levi", 79,90);
    const c12 = new Camisa(12, "./img/ssukuna.jpg", "Camisa Sukuna", 79,90);
    lista.push(c1,c2,c3,c4,c5,c6,c7,c8,c9,c10,c11,c12);
};

function exibirLista(qtd = null, nome=null){
    if (qtd != null){
        tam = qtd;
    }else{
        tam = lista.length;
    }
    }

pesquisa.addEventListener("click", (e)){
    const nome = document.getElementById("pesquisa").value;

    exibirLista(null, nome);
}