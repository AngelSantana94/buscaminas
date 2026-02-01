//Función fisher-yates 
export function mezclar(lista) {
    let listaMezclada = [];
    // Copiamos la lista original para no modificarla
    let listaOriginal = lista.slice();

    while (listaOriginal.length > 0) {
        let posicion = Math.floor(Math.random() * listaOriginal.length);
        let elemento = listaOriginal.splice(posicion, 1)[0];
        listaMezclada.unshift(elemento);
    }

    return listaMezclada;
}

//Función radar
export function radar(rowsColsMinesPosition,rows, cols, newBoxes){
    for (let mina of rowsColsMinesPosition) { 


        for (let df = -1; df <= 1; df++) {
            for (let dc = -1; dc <= 1; dc++) {
            
            let filaVecino = mina.fila + df;
            let colVecino = mina.columna + dc;

                if (filaVecino >= 0 && filaVecino < rows && colVecino >= 0 && colVecino < cols) {
                    let indiceVecino = (filaVecino * cols) + colVecino;
                    let cajaVecina = newBoxes[indiceVecino];

                if (cajaVecina.dataset.tieneMina === "false") {
                let actuales = parseInt(cajaVecina.dataset.minasCerca);
                cajaVecina.dataset.minasCerca = actuales + 1;
                }
            }
        }
        }
    }
}

