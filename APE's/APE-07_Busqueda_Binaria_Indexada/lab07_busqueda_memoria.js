const { performance } = require('perf_hooks');

function generarCatalogo(cantidad) {
    const catalogo = [];
    for (let i = 0; i < cantidad; i++) {
        catalogo.push({ id: i + 1, destino: 'ruta_' + ((i * 7919) % 500) });
    }
    return catalogo;
}

function buscarSecuencial(catalogo, id) {
    let comparaciones = 0;
    for (let i = 0; i < catalogo.length; i++) {
        comparaciones++;
        if (catalogo[i].id === id) return { indice: i, comparaciones };
    }
    return { indice: -1, comparaciones };
}

function buscarBinaria(catalogo, id) {
    let bajo = 0;
    let alto = catalogo.length - 1;
    let comparaciones = 0;

    while (bajo <= alto) {
        const medio = bajo + Math.floor((alto - bajo) / 2);
        comparaciones++;
        if (catalogo[medio].id === id) return { indice: medio, comparaciones };
        if (catalogo[medio].id < id) bajo = medio + 1;
        else alto = medio - 1;
    }
    return { indice: -1, comparaciones };
}

const catalogo = generarCatalogo(1000000);
const clave = 999999;

let inicio = performance.now();
const secuencial = buscarSecuencial(catalogo, clave);
let fin = performance.now();
console.log(
    `Secuencial | indice: ${secuencial.indice} | comparaciones: ${secuencial.comparaciones} | ${(fin - inicio).toFixed(3)} ms`
);

inicio = performance.now();
const binaria = buscarBinaria(catalogo, clave);
fin = performance.now();
console.log(
    `Binaria    | indice: ${binaria.indice} | comparaciones: ${binaria.comparaciones} | ${(fin - inicio).toFixed(3)} ms`
);

module.exports = { generarCatalogo, buscarSecuencial, buscarBinaria };
