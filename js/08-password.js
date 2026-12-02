// Traccia 08 · La password in 3 tentativi
// La consegna è nel README, alla voce "08 · La password in 3 tentativi".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione
let tentativiRimasti= 3;
const password = "segreta26";
let tentativo = "";
while (tentativo != password && tentativiRimasti > 0) {
    tentativo = prompt("Inserisci password");
  tentativiRimasti-= 1;
  if (tentativo != password) {
        console.log("Password errata. Tentativi rimasti: " + tentativiRimasti);
  }

}
if (tentativo == password) {
  alert("Benvenuto");
} else {
  alert("Bloccato");}
