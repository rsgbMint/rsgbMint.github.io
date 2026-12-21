---
title: FPGAeduDesign HDL Workbench
description: Entorno de diseño digital dentro de VS Code que lleva un proyecto en VHDL, Verilog o SystemVerilog desde el código hasta la FPGA usando solo herramientas open source.
date: 2026-11-23
level: avanzado
category: Herramientas EDA
hdl: VHDL · Verilog · SystemVerilog
fpga: Gowin y Lattice
toolchain: [Yosys, GHDL, Icarus Verilog, nextpnr, Apicula, openFPGALoader]
tags: [VS Code, EDA open source, Ecosistema FPGAeduDesign]
repo: https://github.com/FPGAeduDesign/FPGAeduDesign_VSCode
stamp: EN DESARROLLO
org: FPGAeduDesign
role: Creación, dirección y desarrollo
featured: true
---

## Resumen

El flujo open source de FPGA (Yosys, nextpnr, Apicula, openFPGALoader) es potente, pero para quien empieza significa aprender media docena de herramientas de línea de comandos antes de encender un LED. **HDL Workbench** reúne todo ese flujo en VS Code, para que el estudiante se concentre en el diseño digital y no en la configuración.

Es parte del **ecosistema de las placas FPGAeduDesign** y saldrá pronto como lanzamiento público.

## Qué permite hacer

| Etapa | Qué hace la herramienta |
|---|---|
| Proyectos | Crear proyectos vacíos o desde ejemplos, gestionar fuentes y testbenches, elegir el módulo top |
| Análisis | Ver el circuito RTL jerárquico y los diagramas de máquinas de estado del propio código |
| Simulación | Ejecutar testbenches y visualizar formas de onda dentro del editor |
| Pines | Asignar pines sobre una placa interactiva y editar restricciones CST, PCF o LPF |
| Implementación | Generar el bitstream y programar la FPGA en SRAM o Flash |

## Herramientas que orquesta

GHDL para VHDL; Icarus Verilog para Verilog y SystemVerilog; Yosys para síntesis y análisis; nextpnr con el empaquetador de cada familia para la implementación; y openFPGALoader para programar. Funciona en Windows y Linux.

## Créditos

Se basa en [Lushay Code](https://github.com/lushaylabs/lushay-code), de Lushay Labs, bajo licencia MIT.
