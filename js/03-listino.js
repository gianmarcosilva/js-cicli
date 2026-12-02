// Traccia 03 · Il listino dei biglietti
// La consegna è nel README, alla voce "03 · Il listino dei biglietti".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione


// # Fase di raccolta dati
let prezzo = prompt("Quanto costa un biglietto?");
prezzo = parseInt(prezzo);

// # Fase di elaborazione
for (let i = 1; i <= 10; i++) {
  console.log("Quantità " + i + ": " + (prezzo * i) + " €");
}

// # Fase di output
