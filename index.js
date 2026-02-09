let NomeHeroi ="Allysson"
let NivelHeroi = ""
let XpHeroi = "11000"

if (XpHeroi < 1000) {
    NivelHeroi = "Ferro"
    } else if (XpHeroi >= 1001 && XpHeroi <= 2000) {
        NivelHeroi = "Bronze"
    } else if (XpHeroi >= 2001 && XpHeroi <= 5000) {
        NivelHeroi = "Prata"
    } else if (XpHeroi >= 5001 && XpHeroi <= 7000) {
        NivelHeroi = "Ouro"
    } else if (XpHeroi >= 7001 && XpHeroi <= 8000) {
        NivelHeroi = "Platina"
    } else if (XpHeroi >= 8001 && XpHeroi <= 9000) {
        NivelHeroi = "Ascendente"
    } else if (XpHeroi >= 9001 && XpHeroi <= 10000) {
        NivelHeroi = "Imortal"
    } else if (XpHeroi >= 10001) {
        NivelHeroi = "Radiante"
    }


console.log("O herói de nome " + NomeHeroi + " esta no nível de " + NivelHeroi)                  