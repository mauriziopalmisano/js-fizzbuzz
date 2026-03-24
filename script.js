'use strict'
//Fizz e Buzz dichiarati come variabili solo per pulizia
const fizz = 'Fizz'; 
const buzz = 'Buzz';

//ciclo che parte da 1 perché 
//non vogliamo lo zero e con 
//condizione <= perché vogliamo includere il 100
//il numero ho deciso di stamparlo anche per 
// i multipli solo per controllare che il ciclo stesse funzionando
for(let i = 1;i <= 100;i++){
    if ((i % 3 === 0) && (i % 5 === 0)) {//primo if per setacciare tutti i numeri condivisi da entrambi
        console.log(`${i} ${fizz}${buzz}`);
    } else if (i % 3 === 0) { //secondo if concatenato per controllare i multipli di 3
        console.log(`${i} ${fizz}`);
    } else if (i % 5 === 0) { //terso if concatenato per controllare i multipli di 5
        console.log(`${i} ${buzz}`);
    } else {
        console.log(i); //se nessuna delle condizioni precedenti viene rispettata stampa solo il numero
    }
}