---
title: Segmentación de hojas de café con una red neuronal en FPGA
description: Una red neuronal implementada en la FPGA clasifica cada píxel de la imagen de una hoja de café como sana o con síntomas, en tiempo real y a la velocidad del video HDMI, y calcula el área afectada.
date: 2026-12-07
level: avanzado
category: Visión e IA en hardware
hdl: VHDL · Verilog
fpga: Gowin GW1NR-9C (Explorer Edge-9k)
toolchain: [Gowin EDA, Python]
tags: [Redes neuronales, Segmentación, Tiempo real, HDMI, Agricultura de precisión]
cover: ./demo-explorer-edge.jpg
stamp: ARTÍCULO EN REVISIÓN
org: LIECAR · UNSAAC
role: Autor principal
featured: true
draft: true # ← cambia a false para publicarlo
---

## Resumen

Las enfermedades foliares, como la roya, reducen la producción de café, y medir qué porcentaje de cada hoja está afectado suele hacerse a ojo. Este sistema lo hace **dentro de una FPGA de bajo costo**: una red neuronal clasifica cada píxel de la imagen de la hoja como **tejido sano** o **tejido con síntomas**, y el resultado se muestra en un monitor HDMI junto con el área foliar, el área sintomática y el porcentaje de severidad.

Todo el procesamiento ocurre en el hardware, sincronizado con el barrido del video: no hay procesador ni computadora haciendo la inferencia.

## Cómo funciona

1. **Carga de la imagen:** desde el navegador, con la herramienta web de FPGAeduDesign, la imagen se envía a la placa por UART.
2. **Almacenamiento:** la FPGA guarda la imagen en la memoria PSRAM de la placa.
3. **Inferencia píxel a píxel:** mientras se dibuja cada cuadro de video, una red neuronal en punto fijo clasifica cada píxel en el mismo ritmo en que se envía a la pantalla.
4. **Resultados en pantalla:** la salida HDMI muestra la imagen original, la segmentación y los contadores de área.

## De la primera versión a la actual

La primera versión detectaba la **roya** y calculaba la severidad de la infección. La versión actual corre en la **Explorer Edge-9k**, generaliza la detección a cualquier tejido sintomático, carga las imágenes desde el navegador y añade un método de verificación para asegurar que el hardware reproduzca exactamente el modelo entrenado.

![Primera versión: detección de roya con red neuronal en FPGA, proyectada en clase](./primera-version-roya.jpg)

## Publicación

Los resultados de este trabajo están en un artículo enviado al *Journal of Real-Time Image Processing* (Springer Nature), actualmente **en revisión**. Ver [Publicaciones](/publicaciones/).
