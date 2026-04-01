//Crear baraja
const palos = ["♠", "♥", "♦", "♣"]
const valores = ["1", "2", "3", "4", "5", "6", "7", "10", "J", "Q", "K"]

let baraja = [];
let manos = [[],[],[]]; // 3 jugadores

//Crear baraja española
function crearBaraja() {
    baraja = [];
    for (let palo of palos) {
        for (let valor of valores){
            baraja.push(valor + "de" + palo);
        }
    }
}

//Mezclar baraja
function mezclar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random()*(i+1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

//Repartir 8 cartas por jugador
function repartir() {
    crearBaraja();
    mezclar(baraja);
    manos = [[],[],[]]; // reiniciar manos
    for (let i = 0; i < 3; i++){
        manos[i]= baraja.splice(0 , 8);
    }
    mostrarManos();
}

//Mostrar manos en pantalla
function mostrarManos() {
    const jugadoresDiv = document.getElementById("jugadores");
    jugadoresDiv.innerHTML = "";

    for(let i =0; i < 3; i++){
        const jugadorDiv = document.createElement("div");
        jugadorDiv.className = "jugador";
        jugadorDiv.innerHTML = `<h2>Jugador ${i + 1}</h2><p>${manos[i].join(" - ")}</p>`;
        jugadoresDiv.appendChild(jugadorDiv);
    }
}

//Cambiar cartas (ejemplo: cada jugador cambia 2 cartas )
function cambiar(){
    for (let i = 0; i < 3; i++){
        //sacar 1 carta de la mano
        const cartasCambiadas = manos[i].splice(0,1)
        // Dar nuevas cartas de la baraja
        const nuevas = baraja.splice (0,1)
        manos[i] = manos[i].concat(nuevas);
        mostrarManos
    }

}