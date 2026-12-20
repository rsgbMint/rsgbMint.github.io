---
title: Multiplexor 2 a 1
description: Diseño, descripción en VHDL y simulación de un multiplexor de dos entradas, el bloque básico para enrutar datos en cualquier sistema digital.
date: 2023-08-01
level: basico
category: Circuitos combinacionales
language: VHDL
tags: [VHDL, Combinacional, MUX]
tools: [GHDL, GTKWave]
cover: ./mux2a1.png
featured: true
---

## Introducción

Un multiplexor (MUX) es un circuito digital fundamental que permite seleccionar una entre varias entradas y
enviarla a una única salida. Funciona como un conmutador controlado por **líneas de selección**.

Un MUX de $2^n$ entradas necesita $n$ líneas de selección para decidir cuál de ellas se enruta a la salida.
Por su simplicidad y versatilidad es una pieza clave para construir multiplexores más grandes, rutas de datos
de procesadores y otros circuitos lógicos complejos.

## Análisis

Para un multiplexor de dos entradas ($A$ y $B$) el número de líneas de selección es:

$$
\begin{aligned}
  2^n &= 2 \\
  n &= \log_2(2) = 1
\end{aligned}
$$

Es decir, basta una sola entrada de selección $S$, que decide cuál de las entradas aparece en la salida $F$:

| S | F |
|---|---|
| 0 | A |
| 1 | B |

La ecuación lógica resultante es $F = \overline{S}\,A + S\,B$.

## Descripción en VHDL

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity mux2a1 is
  port (
    A, B, S : in  std_logic;
    F       : out std_logic
  );
end entity mux2a1;

architecture rtl of mux2a1 is
begin
  F <= A when S = '0' else B;
end architecture rtl;
```

## Simulación

La simulación se realizó con **GHDL** y las formas de onda se visualizaron con **GTKWave**. Se observa que la
salida $F$ sigue a la entrada $A$ cuando $S = 0$ y a la entrada $B$ cuando $S = 1$.

![Diagrama de tiempos del multiplexor 2 a 1 en GTKWave](./mux2a1.png)

## Conclusiones

- Con una sola línea de selección se controla un multiplexor de dos entradas.
- La asignación condicional `when … else` describe el MUX de forma directa y sintetizable.
- Este bloque se reutiliza como base para multiplexores de 4, 8 o más entradas.
