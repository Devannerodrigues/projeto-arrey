import {mensagemTxtNum} from './mensagem.js'


function exibirMensagem(){
    console.log("Ola")
}

//exibirMensagem()

function calcNum(txt){
    console.log(txt)
}

calcNum('Uma mensagem')

function somaNum(num1,num2){
    return num1 + num2
}

console.log(somaNum(10, 8))

const multiplicacao = function(num1, num2){
    return num1 * num2
}

console.log(multiplicacao(8, 7))

console.log('--------> ARROW FUNCTION -------')

const lerMsg = () => {
    console.log('minha mensagem')
}

lerMsg()

const somaValores = (valor1, valor2) => {
    console.log(valor1 + valor2)
}

somaValores(180, 230)

const multiplicacaoValores = (valor1 , valor2) =>{
    return valor1 * valor2
}

console.log(multiplicacaoValores(15,30))

console.log(parseInt(Math.random() * 10))

let cont = 0

setTimeout(() => {
    cont++
    console.log('executou')
}, 4000);

const intervalo = setInterval(() => {
    cont++
    console.log ('Teste' , cont)

    if (cont == 5) {
        clearInterval(intervalo)
    }
}, 4000)

const objPessoa = {nome:'Maria'} 

console.log(mensagemTxtNum(objPessoa), ',parabens pelo seu dia!!!')