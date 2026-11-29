# Comparativa M1 · calcularTotal
## Observaciones
Se hizo la primera prueba con *antigravity cli* y la segunda sobre *copilot*. En la cadena de razonamiento se observo que el agente veia el historial de commits y al parecer tomaba el codigo antiguo como parte del contexto usandolo como referencias.

Para realizar una comparacion mas justa se hizo la prueba sobre un espacio de trabajo limpio copiando los archivos y carpetas generados en el  **punto uno** del ejercicio. Así tambien se hizo la prueba sobre un **worktree** desde donde finalizo el **punto 1**

### Tags relevantes:
- **m1-ta-p1**: Modulo uno tarea aplicá punto uno
- **m1-ta-p2-agy**: Modulo uno tarea apĺicá antigravity cli
- **m1-ta-p2-cop**: Modulo uno tarea aplicá copilot
- **m1-ta-p2-cop-wt**: Modulo uno tarea aplicá copilot worktree
- **m1-ta-p2-cop-wc**: Modulo uno trea aplicá copilot en un espacio limpio

## Herramientas usadas

- Antigravity cli: Se uso antigravity cli para las primeras pruebas.
- Copilot: Se utilizo copilot sobre el mismo repositorio con el workspace limipio pero con el historial de commits ya realizad.
- Copilot sobre un worktree limpio: Se creo un worktree a partir de un commit limpio.
- copilot sobre una workspace limpio sin repositorio iniciado: Se creo una carpeta con los archivos bases.

## Comparación
| Criterio | Antigravity cli | copilot | copilot worktree| copilot en espacio limpio
|---|---|---|-|-|
| Tiempo |  56s| 1m 41s | 1m 1s | 26s
| Correcciones necesarias | no contemplaron los casos borders de algunos parametros. | - |  -|-|
| Tests (¿pasan? ¿cubren casos borde?) | pasan - no cubre casos borders| pasan - no cubren casos borders - no contenmpla la precision de los resutados | - | -
| Fidelidad a AGENTS.md | parcialmente busco alternativas un poco rebuscadas |Si | si | si |

### Nota
Para evitar ser redunande se utilizo (-) para referenciar a la respuesta anterior. Esto se debe que al ser una prueba siencillo muchos aspectos se repitieron.

## Qué acepté, qué corregí y por qué
Al ser un caso de prueba lo hice en una sola iteracion: Algunos aspecotos que corregiria

- Corregueria: Añadiria errores personalizados
    - porque: Los errores genericos es dificil de manejar


## Un caso borde que el prompt no contemplaba
- precio negativo
- cantidades negativas o flotantes (como 1.5)
- Descuentos negativos
- Descuentos mayores a 1

## Para qué tarea usaría cada herramienta
- Antigravity cli: Como agente cubre mas casos en los test
- copilot: no lo usaria, demora mas, y los resultados son inferiores con lo que respecta a los test generados.