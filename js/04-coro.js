// Traccia 04 · Il coro dello stadio
// La consegna è nel README, alla voce "04 · Il coro dello stadio".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione

let parola = prompt("Parola del coro");
let ripetizione = prompt("Quante volte vuoi ripeterla?");
ripetizione = parseInt(ripetizione);
let ripetitore = "";

// # Fase di raccolta dati
for (let i = 1; i <= ripetizione; i++) {
  console.log(i + " · " + parola);
  ripetitore += parola;
  ripetitore += " ";
}

// # Fase di output
alert(ripetitore);