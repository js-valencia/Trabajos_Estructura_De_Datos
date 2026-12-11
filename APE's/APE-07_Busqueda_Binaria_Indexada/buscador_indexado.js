const fs = require('fs');

const LONGITUD_REGISTRO = 64;
const INTERVALO_INDICE = 100;

class BuscadorIndexado {
    constructor(rutaCatalogo, rutaIndice) {
        this.rutaCatalogo = rutaCatalogo;
        this.rutaIndice = rutaIndice;
        this.indice = JSON.parse(fs.readFileSync(rutaIndice, 'utf8'));
        this.comparaciones = 0;
    }

    anclaPrevia(id) {
        let bajo = 0;
        let alto = this.indice.length - 1;
        let resultado = 0;
        this.comparaciones = 0;

        while (bajo <= alto) {
            const medio = bajo + Math.floor((alto - bajo) / 2);
            this.comparaciones++;
            if (this.indice[medio].id <= id) {
                resultado = medio;
                bajo = medio + 1;
            } else {
                alto = medio - 1;
            }
        }

        return this.indice[resultado];
    }

    consultar(fd, id) {
        const ancla = this.anclaPrevia(id);
        const salto = id - ancla.id;

        if (salto < 0 || salto >= INTERVALO_INDICE) return null;

        const posicion = ancla.desplazamiento + salto * LONGITUD_REGISTRO;
        const buffer = Buffer.alloc(LONGITUD_REGISTRO);
        fs.readSync(fd, buffer, 0, LONGITUD_REGISTRO, posicion);

        return {
            registro: buffer.toString('utf8').trim(),
            comparaciones: this.comparaciones,
            lecturasDisco: 1
        };
    }
}

module.exports = { BuscadorIndexado };
