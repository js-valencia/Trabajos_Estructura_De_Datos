const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');
const { BuscadorIndexado } = require('./buscador_indexado');

const rutaCatalogo = path.join(__dirname, 'catalogo.dat');
const rutaIndice = rutaCatalogo + '.idx';
const buscador = new BuscadorIndexado(rutaCatalogo, rutaIndice);

const fd = fs.openSync(rutaCatalogo, 'r');
const inicio = performance.now();

for (const id of [1, 54321, 123456, 199999]) {
    const resultado = buscador.consultar(fd, id);
    if (resultado) {
        console.log(
            `id ${id} -> ${resultado.registro} | comparaciones: ${resultado.comparaciones}`
        );
    } else {
        console.log(`id ${id} -> no encontrado`);
    }
}

const fin = performance.now();
fs.closeSync(fd);
console.log(`4 consultas en ${(fin - inicio).toFixed(3)} ms, con 1 lectura de disco cada una.`);
