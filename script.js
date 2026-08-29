function transformar() {

    const botao = this;

    const imagem = document.createElement("img");

    imagem.src = "imagens/barco.png";
    imagem.width = 50;
    imagem.height = 50;
    imagem.dataset.texto = botao.textContent;

    imagem.addEventListener("click", function() {

        const novoBotao = document.createElement("button");

        novoBotao.className = "selecionar";
        novoBotao.textContent = this.dataset.texto;

        novoBotao.addEventListener("click", transformar);

        this.replaceWith(novoBotao);
    });

    botao.replaceWith(imagem);
}

document.querySelectorAll(".selecionar").forEach(botao => {
    botao.addEventListener("click", transformar);
});



function transformar_em_botao(){
    forEach
}