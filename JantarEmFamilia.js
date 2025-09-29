// 1. Vamos dar nomes claros para as coisas.
// Primeiro, um array de OBJETOS. Cada objeto tem o NOME da comida e o ARQUIVO da imagem.
const comidas = [
    { nome: "Miojo com cholocate",  imagem: "pnng5.jpg" },
    { nome: "Perninha de sapinho frito",    imagem: "pnng1.webp" },
    { nome: "Pizza de feijão com ovc", imagem: "pnng2.webp" },
    { nome: "Miojo com tangerina",  imagem: "pnng3.jpg" },
    { nome: "Pão com banana e feijao",imagem: "pnng4.jpg" }
];

// 2. Selecionamos os elementos do HTML e guardamos em variáveis com nomes claros.
const botao = document.getElementById("btn");
const elementoImagem = document.getElementById("comidaimagem"); // A tag <img>
const elementoTexto = document.getElementById("display");      // A div onde o texto aparece

// 3. Criamos a função que faz a mágica acontecer.
function mudarComida() {
    // Sorteia um índice válido para o nosso array de comidas.
    // Não precisa subtrair 1 aqui!
    const indiceSorteado = Math.floor(Math.random() * comidas.length);

    // Pegamos o objeto inteiro (nome + imagem) da comida que foi sorteada.
    const comidaSorteada = comidas[indiceSorteado];

    // 4. ATUALIZAMOS A TELA com as informações da comida sorteada.
    
    // Atualiza a imagem, usando a propriedade .imagem do nosso objeto.
    elementoImagem.src = comidaSorteada.imagem;
    
    // Atualiza o texto, usando a propriedade .nome do nosso objeto.
    elementoTexto.innerText = "Hoje vamos comer: " + comidaSorteada.nome;
}

// 5. Adicionamos o "ouvinte" de clique ao botão.
botao.addEventListener("click", mudarComida);