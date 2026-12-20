# Portafolio · Roly Gutierrez

Sitio hecho con [Astro](https://astro.build) y publicado en GitHub Pages.

## Comandos

```bash
npm install      # una sola vez
npm run dev      # vista previa en http://localhost:4321 (muestra también los borradores)
npm run build    # genera el sitio en dist/ (sin borradores)
```

## Dónde editar

| Qué | Archivo |
|---|---|
| Nombre, rol, contacto, empresa, habilidades, trayectoria | `src/config.ts` |
| Foto de perfil | `src/assets/roly.jpg` |
| CV | `public/cv.pdf` + `cv: '/cv.pdf'` en `src/config.ts` |
| Proyectos | `src/content/proyectos/<nombre>/index.md` |

## Agregar un proyecto

Crea una carpeta en `src/content/proyectos/` con un `index.md` y sus imágenes:

```md
---
title: Controlador VGA
description: Una línea que resuma el proyecto.
date: 2025-03-10
level: intermedio          # basico | intermedio | avanzado
category: Video
language: Verilog
board: Tang Nano 9K
tags: [Verilog, VGA]
tools: [Gowin EDA]
cover: ./portada.png       # opcional
repo: https://github.com/S4ndrow/vga   # opcional
featured: true             # aparece en la portada
draft: false               # true = no se publica
---

## Introducción
...
```

Soporta fórmulas LaTeX (`$...$`, `$$...$$`) y resaltado de VHDL/Verilog.

## Publicación

Cada `push` a `master` publica el sitio con `.github/workflows/deploy.yml`.
En GitHub → *Settings → Pages* la fuente debe ser **GitHub Actions**.
