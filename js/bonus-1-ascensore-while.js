// Bonus 1 · L'ascensore con while
// La consegna è nel README, alla voce "Bonus 1 · L'ascensore con while".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione

let piano = prompt("A che piano vuoi andare?")
piano = parseInt(piano);
let cont = 0;
if (isNaN(piano) || piano < 0) {
  alert("Piano non valido");
} else {
  while (cont <= piano) {
    console.log("Piano " + cont);
    cont++
  }
  alert("Sei arrivato al piano " + piano);
}
