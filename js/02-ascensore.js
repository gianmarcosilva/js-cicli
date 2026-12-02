// Traccia 02 · L'ascensore
// La consegna è nel README, alla voce "02 · L'ascensore".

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
if (isNaN(piano) || piano < 0) {
  alert("Piano non valido");
} else {
  for (let i = 0; i <= piano; i++) {
    console.log("Piano " + i);
  }

  //# Fase di output
  alert("Sei arrivato al piano " + piano);
}