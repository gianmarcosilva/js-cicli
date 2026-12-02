// Bonus 2 · Troppo alto, troppo basso
// La consegna è nel README, alla voce "Bonus 2 · Troppo alto, troppo basso".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione

let numero = Math.floor(Math.random() * 100) + 1;;
let numeroTentativi = 0;
let tentativo = prompt("inserisci numero");
tentativo = parseInt(tentativo);
nTentativi += 1;
while (tentativo != numero) {
  if (isNaN(tentativo)) {
    console.log("Scrivi un numero da 1 a 100");
  } else if (tentativo > numero) {
    console.log("Troppo alto")
  } else if (tentativo < numero) {
    console.log("Troppo basso")
  }
  tentativo = prompt("inserisci numero");
  tentativo = parseInt(tentativo);
  nTentativi += 1;
}
alert("Indovinato in " + numeroTentativi + " tentativi!");

