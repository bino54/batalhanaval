
let campo_de_jogo = [
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],
    [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]
];




function transformar() {

    const botao = this;

    const imagem = document.createElement("img");

    imagem.src = "imagens/barco.png";
    imagem.width = 50;
    imagem.height = 50;
    imagem.dataset.posicao = botao.dataset.posicao;

    posicao = botao.dataset.posicao;

    const coluna = posicao.charCodeAt(0) - 65;
    const linha = Number(posicao[1])-1;

    console.log(coluna)
    if (campo_de_jogo[linha][coluna] == 0){
        campo_de_jogo[linha][coluna] = -1;
    }else{
        campo_de_jogo[linha][coluna] = movimento_legal(posicao); 
    }
    console.log(campo_de_jogo[linha][coluna]);
    
    if(movimento_legal(posicao) == 0){
        botao.replaceWith(imagem);
    }

    // imagem clicada
    imagem.addEventListener("click", function() {

        const novoBotao = document.createElement("button");

        novoBotao.className = "selecionar";
        novoBotao.dataset.posicao = imagem.dataset.posicao;
        console.log(novoBotao);

        posicao = imagem.dataset.posicao;

        const coluna = posicao.charCodeAt(0) - 65;
        const linha = Number(posicao[1])-1;
        console.log(coluna);

        if (campo_de_jogo[linha][coluna] == 0){
            campo_de_jogo[linha][coluna] = -1;
        }else{
            campo_de_jogo[linha][coluna] = 0;
        }
        console.log(campo_de_jogo[linha][coluna]);

        novoBotao.addEventListener("click", transformar);

        this.replaceWith(novoBotao);
    });

    
}

document.querySelectorAll(".selecionar").forEach(botao => {
    botao.addEventListener("click", transformar);
});





function movimento_legal(posicao2){

    const coluna = posicao2.charCodeAt(0) - 65;
    const linha = Number(posicao2.slice(1)) - 1;



    // Primeira lateral
    posicaocolunax = coluna +1;
    if((coluna+1) <= 9){
        if ( campo_de_jogo[linha][coluna+1] == -1){
            posicaolinhax=linha-1;
            if((linha-1)>=0){
                if( campo_de_jogo[linha-1][coluna+1] == 0){
                return -1;
                }
            }
            if((linha+1)<=9){
                if( campo_de_jogo[linha+1][coluna+1] == 0){
                    return -1;
                }
            }
        }
    }

    posicaocolunay = coluna -1;
    if((coluna-1) >= 0){
        if ( campo_de_jogo[linha][coluna-1] == -1){
            posicaolinhay = linha - 1;
            if((linha-1) >= 0){
                if( campo_de_jogo[linha-1][coluna-1] == 0){
                    return -1;
                }
            }
            if((linha+1)<=9){
                if( campo_de_jogo[linha+1][coluna-1] == 0){
                    return -1;
                }
            }
        }
    }



    if((linha+1)<=9){
        if(campo_de_jogo[linha+1][coluna]==0){
            return 0;
        }
    }
    if((linha-1)>=0){
        if(campo_de_jogo[linha-1][coluna] == 0){
            return 0;
        }
    }

    if((coluna-1)>=0){
        if(campo_de_jogo[linha][coluna-1] == 0){
            return 0;
        }
    }

    if((coluna+1)<=9){
        if(campo_de_jogo[linha][coluna+1]==0){
            return 0;
        }
    }





    return 0;

}