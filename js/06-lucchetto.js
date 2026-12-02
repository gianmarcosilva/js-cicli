// Traccia 06 · Il lucchetto
// La consegna è nel README, alla voce "06 · Il lucchetto".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione

let combinazione;

do {
  combinazione = prompt("Inserisci la combinazione");

  if (combinazione !== "482") {
    console.log("Combinazione sbagliata, riprova");
  }
} while (combinazione !== "482");

alert("Lucchetto aperto!");

