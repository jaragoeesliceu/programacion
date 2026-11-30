let hora = Number(prompt("Introdueix la hora"));
let minuts = Number(prompt("Introdueix els minuts"));
let segons = Number(prompt("Introdueix els segons"));

function validarHora() {
    while (hora < 0 || hora >= 24) {
        hora = Number(prompt("Introdueix una hora"));
        return hora
    }
}

function validarMinuts() {
    while (minuts < 0 || minuts >= 60) {
        minuts = Number(prompt("Introdueix els minuts"));
    return minuts
    }
    
}

function validarSegons() {
    while (segons < 0 || segons >= 60) {
        segons = Number(prompt("Introdueix els segons"));
        return segons
    }
}
setZero(3)

