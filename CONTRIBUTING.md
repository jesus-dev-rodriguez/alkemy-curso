# Guía de Contribución

¡Bienvenido/a a **Andina**!

Este documento establece las pautas de trabajo, la organización de ramas y las convenciones de etiquetado (tags) para colaborar en el repositorio.

---

## Metodología de Trabajo

El proyecto se desarrolla de forma incremental (con instancias individuales y grupales) a través de los módulos de un curso de desarrollo con IA.

Cada entrega suma valor paso a paso sobre el producto, manteniendo el repositorio ordenado y alineado con los objetivos de cada módulo.

---

## Convención de Ramas

La rama principal es `main`. Representa la versión estable y consolidada del proyecto.

Para el desarrollo de las actividades se utiliza la siguiente convención:

```bash
modulo-<n>-tarea-<aplica|lab>
```

- `<n>`: Número del módulo actual (ej. `1`, `2`, etc.).
- `<aplica|lab>`: Tipo de tarea:
  - `aplica`: Tarea de aplicación práctica.
  - `lab`: Laboratorio.

**Ejemplos:**
- `modulo-1-tarea-aplica`
- `modulo-1-tarea-lab`

---

## Convención de Tags

Los tags se utilizan para marcar cada punto resuelto dentro de las tareas y módulos, permitiendo registrar hitos claros de avance:

```bash
m<n>-t<a|l>-p<n>-<detalle>
```

- `m<n>`: Número de módulo (ej. `m1`).
- `t<a|l>`: Tipo de tarea:
  - `ta`: Tarea de aplicación.
  - `tl`: Tarea de laboratorio.
- `p<n>`: Número de punto o consigna resuelta (ej. `p1`, `p2`).
- `<detalle>`: *(Opcional)* Descripción breve en minúsculas separada por guiones que aclare el punto.

**Ejemplos:**
- `m1-ta-p1-configuracion-inicial`
- `m1-tl-p2-alcance-mvp`
- `m1-ta-p3`
