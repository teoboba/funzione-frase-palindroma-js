
let frase = "Ciao a tutti, mi chiamo Matteo!"

function palindroma (str){

    let frasePulita = str.replace(/\W/g, "")
return frasePulita == frasePulita .split(" ").reverse().join(" ");
}

let risultato = palindroma("Ciao a tutti, mi chiamo Matteo!")
console.log(risultato);


