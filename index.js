// 1.Demanam al usuari el temps
let hora = Number(prompt("Introdueix la hora"));
let minuts = Number(prompt("Introdueix els minuts"));
let segons = Number(prompt("Introdueix els segons"));

function validarHora() {
    while (hora < 0 || hora >= 24) {
        hora = Number(prompt("Introdueix una hora"));
        hora = Number(prompt("ERROR:La hora no es valida"))
    }
}

function validarMinuts() {
    while (minuts < 0 || minuts >= 60) {
        minuts = Number(prompt("Introdueix els minuts"));
    }
    return minuts
}

function validarSegons() {
    while (segons < 0 || segons >= 60) {
        segons = Number(prompt("Introdueix els segons"));
        
    }
    return segons
}

setZero(3)

function setZero(number) {
    if (number < 10) {
        return "0" + number;
    }
    return String(number);
}
validarHora();
validarMinuts();
validarSegons();

function sumTime(hour, minutes, seconds) {
  seconds++;

  if (seconds > 59) {
    seconds = 0;
    minutes++;
  }

  if (minutes > 59) {
    minutes = 0;
    hour++;
  }

  if (hour > 23) {
    hour = 0;
  }
}
  initClock(hora, minuts, segons);


