---
title: Flip-flop tipo JK
description: Flip-flop universal con modos de mantener, set, reset y conmutar, descrito en VHDL.
date: 2023-08-03
level: basico
category: Circuitos secuenciales
language: VHDL
tags: [VHDL, Secuencial, Flip-flops]
tools: [GHDL, GTKWave]
draft: true # ← cambia a false cuando completes el contenido
---

## Introducción

<!-- Explica el flip-flop JK y su tabla de verdad. -->

| J | K | Q(t+1) |
|---|---|--------|
| 0 | 0 | Q(t) — mantiene |
| 0 | 1 | 0 — reset |
| 1 | 0 | 1 — set |
| 1 | 1 | ¬Q(t) — conmuta |

## Descripción en VHDL

```vhdl
-- Pega aquí tu código
```

## Simulación

<!-- Agrega aquí la captura de la simulación. -->
