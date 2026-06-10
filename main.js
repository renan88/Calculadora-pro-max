// REFERENCIA PARA O CAMPO DE TELA (DSIPLAY)

const tela = document.getElementById("tela")

function adicionarValor(valor) {
    tela.value += valor
}

function limparTela() {
    tela.value = ""
}

// Apaga o último valor
function apagarUltimo() {
    tela.value = tela.value.slice(0, -1)
}

// Calcular resultado

function calcularResultado() {
    try {
        tela.value = eval(tela.value)
    }
    catch (erro) {
        tela.value = "❌"
    }
}

// EVENTOS 
// PERMITE EXECUTAR O CÓDIGO QUANDO ALGO ACONTECE
// TECLADO

document.addEventListener("keydown", function (evento) {

    // Evento.key guarda a tecla que foi pressionada
    const tecla = evento.key

    if ("0123456789/*-+.".includes(tecla)) {
        adicionarValor(tecla)
    }

    if (tecla === "Enter" || tecla === "=") {
        calcularResultado()
    }

    if (tecla === "Backspace") {
        apagarUltimo()
    }

    if (tecla === "Escape") {
        limparTela()
    }

})