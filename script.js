let points = 0;

function verifierPronostic(){

let france = Number(document.getElementById("scoreFrance").value);
let espagne = Number(document.getElementById("scoreEspagne").value);

// vrai résultat
let vraiFrance = 2;
let vraiEspagne = 1;

// score exact
if(france==vraiFrance && espagne==vraiEspagne){

points += 3;

alert("🏆 Score exact ! +3 points");

}

// bon vainqueur

else if(france>espagne){

points +=1;

alert("👍 Bon vainqueur ! +1 point");

}

else{

alert("❌ Mauvais pronostic");

}

document.getElementById("points").innerHTML="🏆 Points : "+points;

document.getElementById("scoreNoam").innerHTML=points;

}
document.body.classList.add("celebration");

setTimeout(() => {
  document.body.classList.remove("celebration");
}, 1000);
// Lance l'animation
document.body.classList.add("celebration");

// Enlève l'animation après 2 secondes
setTimeout(() => {
    document.body.classList.remove("celebration");
}, 2000);
const texte = document.getElementById("celebrationText");

texte.classList.add("show");

setTimeout(() => {
    texte.classList.remove("show");
}, 2000);
