// Traccia 05 · La media dei voti
// La consegna è nel README, alla voce "05 · La media dei voti".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione

let quantita = prompt("Quanti voti hai preso?");
quantita = parseInt(quantita);
let accumulatore = 0;
if (isNaN(quantita) || quantita < 1) {
  alert("Nessun voto da calcolare")
} else {
  for (let i = 1; i <= quantita; i++) {
    let voto = prompt("voto " + i + " di " + quantita);
    voto = parseInt(voto);
    accumulatore += voto;
  }
  let media = accumulatore / quantita;
  alert("Media: " + media.toFixed(1));
}
