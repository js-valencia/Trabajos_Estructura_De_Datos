# Cuadro comparativo de rendimiento

| Metodo | Volumen | Comparaciones | Lecturas de disco | Tiempo observado |
|---|---:|---:|---:|---:|
| Secuencial en memoria | 1.000.000 registros | 999.999 para id 999.999 | 0 (acceso RAM) | 10,087 ms |
| Binaria en memoria | 1.000.000 registros | 19 (maximo teorico: 20) | 0 (acceso RAM) | 0,112 ms |
| Busqueda secuencial sobre catalogo | 200.000 registros | Hasta 200.000 | Hasta 200.000 lecturas | No medido: catalogo completo |
| Binaria sobre indice disperso | 200.000 registros | 11 sobre 2.000 anclas | 1 por consulta | 9,933 ms (4 consultas) |

El catalogo ocupa 200.000 x 64 = 12.800.000 bytes. El indice contiene
2.000 anclas y ocupa 77.148 bytes, aproximadamente el 0,60% del volumen del catalogo.

Nota: el tiempo de la consulta indexada corresponde a 4 consultas consecutivas e incluye la primera lectura de disco y la impresion en consola.