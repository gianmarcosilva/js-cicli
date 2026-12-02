// Traccia 07 · La cassa del supermercato
// La consegna è nel README, alla voce "07 · La cassa del supermercato".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione

const codice = 482;
let tentativo = "";

while (tentativo != codice) {
  tentativo = prompt("sblocca lucchetto")
  if (tentativo != codice) {
    console.log("Combinazione sbagliata, riprova");
  }
}
alert("Lucchetto aperto!");
