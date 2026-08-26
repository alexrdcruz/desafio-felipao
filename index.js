const heroName = "Aragorn";
let heroNivel = 8000;

let nivel;
if (heroNivel <= 1000){
    nivel = "Ferro";
}
else if (heroNivel >= 1001 && heroNivel <= 2000){
    nivel = "Bronze";
}
else if (heroNivel >= 2001 && heroNivel <= 5000){
    nivel = "Prata";
}
else if (heroNivel >= 5001 && heroNivel <= 7000){
    nivel = "Ouro";
}   
else if (heroNivel >= 7001 && heroNivel <= 8000){
    nivel = "Platina";
}   
else if (heroNivel >= 8001 && heroNivel <= 9000){
    nivel = "Ascendente";
}
else if (heroNivel >= 9001 && heroNivel <= 10000){
    nivel = "Imortal";
}
else if (heroNivel >= 10001){
    nivel = "Radiante";
}

console.log ("O héroi de nome " + heroName + " está no nível de " + nivel)