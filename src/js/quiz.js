alert("Saiba mais sobre o quiz")

const perguntas = [
 {
    pergunta: "Pergunta número 1?\nOpção A) A\nOpção B) B\nOpção C) C\n",
    resposta: "A"
 },
 {
    pergunta: "Pergunta número 2?\nOpção A) A\nOpção B) B\nOpção C) C\n",
    resposta: "B"
 },
 {
    pergunta: "Pergunta número 3?\nOpção A) A\nOpção B) B\nOpção C) C\n",
    resposta: "C"
 },

];

// DECLARANDO A VARIAVEL DE ACERTOS QUE RECEBE 0
let acertos = 0;

//CRIAR UM LAÇO DE REPETIÇÃO PARA VERIFICAR AS PERGUNTAS
// declaração operação complemento
for(let i=0; i<perguntas.length; i++){
    const respostaUsuario=prompt(perguntas[i].pergunta);

    if(respostaUsuario.toLowerCase() === perguntas[i].resposta.toLocaleLowerCase()){
        acertos++;
    }
}
document.getElementById("msg").innerHTML=(`Você acertou ${acertos} de ${perguntas.length} perguntas`)