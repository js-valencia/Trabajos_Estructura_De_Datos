# APE-07 - Busqueda binaria y archivos indexados

Ejercicios de busqueda secuencial y binaria en memoria, construccion de un
indice disperso y consulta por acceso aleatorio.

## Ejecucion

```bash
cd "APE's/APE-07_Busqueda_Binaria_Indexada"
node lab07_busqueda_memoria.js
node lab07_indice.js
node lab07_consulta_indexada.js
```

El segundo comando genera `catalogo.dat` y `catalogo.dat.idx`. El tercero
carga el indice en memoria y realiza una sola lectura posicionada por consulta.

## Archivos

- `lab07_busqueda_memoria.js`: compara busqueda secuencial y binaria.
- `lab07_indice.js`: genera registros de longitud fija y el indice disperso.
- `buscador_indexado.js`: modulo reutilizable de consulta.
- `lab07_consulta_indexada.js`: ejecucion de consultas representativas.
- `Cuadro_Comparativo_Rendimiento_U2.md`: registro de mediciones.
