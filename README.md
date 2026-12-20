# Portafolio · Roly S. Gutierrez Benito (@rsgb24)

Sitio estático hecho con [Astro](https://astro.build), con estilo de **hoja de datos anotada**:
papel cuadriculado, TeX Gyre Bonum, IBM Plex Mono y notas a mano. Se publica en GitHub Pages.

## Comandos

```bash
npm install      # una sola vez
npm run dev      # vista previa en http://localhost:4321 (muestra también los borradores)
npm run build    # genera el sitio en dist/ (sin borradores)
```

## Dónde editar cada cosa

| Qué | Dónde |
|---|---|
| Nombre, frase, redes (pines del chip), características, trayectoria | `src/config.ts` |
| Foto | `src/assets/perfil.jpg` |
| **Proyectos** (trabajos importantes) | `src/content/proyectos/<nombre>/index.md` |
| **Apuntes** (tutoriales cortos) | `src/content/apuntes/<nombre>/index.md` |
| **Productos** (placas) | `src/data/productos.yaml` |
| **Publicaciones** | `src/data/publicaciones.yaml` |
| **Reconocimientos** (concursos, fondos, becas) | `src/data/reconocimientos.yaml` |

Las secciones vacías muestran "en preparación" y no aparecen en la portada.
El CV (`/cv/`) se arma solo con todo lo anterior y se puede imprimir o guardar como PDF.

## Agregar un proyecto

Crea `src/content/proyectos/mi-proyecto/index.md` (las imágenes van en la misma carpeta):

```md
---
title: Controlador HDMI en Kallpax Core-20k
description: Una línea que resuma el proyecto.
date: 2025-03-10
level: intermedio              # basico | intermedio | avanzado
category: Video
hdl: Verilog
fpga: Gowin GW2AR-18
toolchain: [Yosys, nextpnr, Apicula]
tags: [HDMI, TMDS]
cover: ./portada.png           # opcional
repo: https://github.com/...   # opcional
stamp: FINANCIADO              # opcional: sello rojo en la tabla
featured: true                 # aparece en la portada
draft: false                   # true = solo se ve en `npm run dev`
---

## Problema
...
```

Las referencias (P-001, A-001…) se numeran solas por fecha.
Se pueden usar fórmulas LaTeX (`$...$`, `$$...$$`), y el código VHDL y Verilog se resalta automáticamente.

## Publicación

Cada `push` a `master` publica el sitio con `.github/workflows/deploy.yml`.
En GitHub, en *Settings → Pages*, la fuente debe ser **GitHub Actions**.

## Créditos

- TeX Gyre Bonum: GUST e-foundry, licencia GUST Font License (ver `public/fonts/LEEME.txt`).
- IBM Plex Mono y Caveat: SIL Open Font License, vía Fontsource.
