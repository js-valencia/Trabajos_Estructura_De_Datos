# Cuadro comparativo de rendimiento

| Metodo | Volumen | Comparaciones | Lecturas de disco | Tiempo observado |
|---|---:|---:|---:|---:|
| Secuencial en memoria | 1.000.000 registros | 999.999 para id 999.999 | 0 (acceso RAM) | Registrar salida |
| Binaria en memoria | 1.000.000 registros | 20 como maximo | 0 (acceso RAM) | Registrar salida |
| Busqueda secuencial sobre catalogo | 200.000 registros | Hasta 200.000 | Hasta 200.000 lecturas | No aplica: catalogo completo |
| Binaria sobre indice disperso | 200.000 registros | Aproximadamente hasta 11 sobre 2.000 anclas | 1 por consulta | Registrar salida |

El catalogo ocupa 200.000 x 64 = 12.800.000 bytes. El indice contiene
2.000 anclas y ocupa aproximadamente el 1% del volumen del catalogo.
