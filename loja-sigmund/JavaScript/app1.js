
function exibirLista() {
    // Pega o que foi digitado no campo de pesquisa
    const pesquisa = document.getElementById("pesquisa").value.toLowerCase().trim();

    // Pega todos os produtos
    const camisas = document.querySelectorAll(".card-produto");

    // Percorre todas as camisas
    camisas.forEach(function(camisa) {

        // Pega o nome da camisa
        const nome = camisa.querySelector(".NomeCamisa").textContent.toLowerCase();

        // Verifica se o nome contém o texto pesquisado
        if (nome.includes(pesquisa)) {
            camisa.style.display = "";
        } else {
            camisa.style.display = "none";
        }

    });
}
