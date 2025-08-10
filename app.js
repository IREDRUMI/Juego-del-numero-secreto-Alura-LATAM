/*let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Ingrese un numero del 1 al 10';*/

//SIEMPRE INICIALIZAR LAS VARIABLES
let numeroSecreto = 0;
let intento = 0;
let listaNumeros = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function generarNumeroSecreto() {
    numeroSecreto = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroSecreto);
    console.log(listaNumeros);
    if (listaNumeros.length == numeroMaximo) {    
        asignarTextoElemento('p','Ya descubriste todos los números posibles');
    }
    else{
        if(listaNumeros.includes(numeroSecreto)){
            return generarNumeroSecreto();
            }
        else{
            listaNumeros.push(numeroSecreto);
            return numeroSecreto;
            }
    }
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
}

function validarNumero(){
    let numeroUsuario = parseInt(document.getElementById ("valorUsuario").value);
    if (numeroUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el numero en ${intento} ${(intento === 1) ? "vez" : "veces"}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else if (numeroSecreto > numeroUsuario){
        asignarTextoElemento('p',  'El numero secreto es mayor');
    }
    else /*if (numeroSecreto < numeroUsuario)*/{
        asignarTextoElemento('p',  'El numero secreto es menor');
    }
    intento++;
    limpiarCaja();
    return;
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del numero secreto');
    asignarTextoElemento('p',`Ingrese un numero del 1 al ${numeroMaximo}`);
    intento = 1;
    numeroSecreto = generarNumeroSecreto();
    document.querySelector('#reiniciar').setAttribute('disabled',true);
}

function reiniciarJuego(){
    //Limpiar la caja
    limpiarCaja();
    //Reestablecer los titulos de ingresar el numero
    //Reestablecer el numero de intentos
    //LAS 3 CONDICIONES ANTERIORES SE CUMPLEN LLAMANDO A LA FUNCIÓN **condicionesIniciales()
    condicionesIniciales();
    //Deshabilitar el numero secreto
}

condicionesIniciales();


