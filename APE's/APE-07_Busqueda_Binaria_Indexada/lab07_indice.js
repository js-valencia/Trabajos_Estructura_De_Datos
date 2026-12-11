const fs = require('fs');
const path = require('path');

const LONGITUD_REGISTRO = 64;
const INTERVALO_INDICE = 100;
const CANTIDAD_REGISTROS = 200000;

function formatearRegistro(id, destino, pesoKg) {
    const linea = String(id).padStart(10, '0') + '|' +
        destino.padEnd(30, ' ') + '|' +
        pesoKg.toFixed(2).padStart(10, ' ');
    return Buffer.from(linea.padEnd(LONGITUD_REGISTRO - 1, ' ') + '\n', 'utf8');
}

function construirCatalogo(rutaCatalogo, cantidad = CANTIDAD_REGISTROS) {
    const indiceDisperso = [];
    const fd = fs.openSync(rutaCatalogo, 'w');

    try {
        for (let i = 0; i < cantidad; i++) {
            const id = i + 1;
            if (i % INTERVALO_INDICE === 0) {
                indiceDisperso.push({
                    id,
                    desplazamiento: i * LONGITUD_REGISTRO
                });
            }

            fs.writeSync(
                fd,
                formatearRegistro(id, 'ruta_' + (i % 500), (i % 950) + 0.5)
            );
        }
    } finally {
        fs.closeSync(fd);
    }

    fs.writeFileSync(rutaCatalogo + '.idx', JSON.stringify(indiceDisperso));
    return indiceDisperso.length;
}

if (require.main === module) {
    const rutaCatalogo = path.join(__dirname, 'catalogo.dat');
    const anclas = construirCatalogo(rutaCatalogo);
    console.log(`Catalogo escrito: ${CANTIDAD_REGISTROS} registros de ${LONGITUD_REGISTRO} bytes.`);
    console.log(`Anclas en el indice disperso: ${anclas} (1 de cada ${INTERVALO_INDICE}).`);
    console.log(`catalogo.dat: ${fs.statSync(rutaCatalogo).size} bytes`);
    console.log(`catalogo.dat.idx: ${fs.statSync(rutaCatalogo + '.idx').size} bytes`);
}

module.exports = {
    LONGITUD_REGISTRO,
    INTERVALO_INDICE,
    CANTIDAD_REGISTROS,
    formatearRegistro,
    construirCatalogo
};
