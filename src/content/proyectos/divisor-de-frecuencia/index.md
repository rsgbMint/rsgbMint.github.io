---
title: Divisor de frecuencia
description: Cómo reducir el reloj de 50 MHz de una FPGA a 0.5 Hz para que un LED parpadee a una velocidad visible, con su cálculo, código VHDL y estrategia de simulación.
date: 2023-07-08
level: basico
category: Sistemas digitales
language: VHDL
tags: [VHDL, Reloj, Contadores]
tools: [ModelSim, Quartus Prime]
featured: true
---

## Introducción

En aplicaciones digitales donde el tiempo de visualización es importante se recurre a los **divisores de
frecuencia**. Como su nombre indica, dividen la frecuencia del reloj original para obtener una frecuencia
mucho menor. El valor de cuenta necesario se obtiene con una relación sencilla:

$$
N = \dfrac{f_{entrada}}{2 \cdot f_{deseada}}
$$

## Ejemplo práctico

La mayoría de placas FPGA trabajan con un reloj de $f = 50\,\text{MHz}$, es decir, cincuenta millones de
flancos de subida por segundo. Para encender un LED o mostrar un contador en un display esta frecuencia es
demasiado alta: el ojo humano no percibiría ningún cambio.

Si queremos que el LED esté **1 segundo encendido y 1 segundo apagado**:

- Periodo: $T = 1\,\text{s}_{apagado} + 1\,\text{s}_{encendido} = 2\,\text{s}$
- Frecuencia: $f = \dfrac{1}{T} = 0.5\,\text{Hz}$

Reemplazando en la ecuación:

$$
N = \dfrac{50 \cdot 10^6}{2 \cdot 0.5} = 50 \cdot 10^6
$$

Es decir, la señal de salida debe mantenerse **50 millones de flancos en alto** y otros **50 millones en
bajo**. Así se obtiene un nuevo reloj de periodo $T = 2\,\text{s}$.

## Descripción en VHDL

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity divisor is
  generic (
    N : positive := 50_000_000          -- flancos por semiperiodo
  );
  port (
    clk_entrada : in  std_logic;        -- reloj de entrada: 50 MHz
    clk_salida  : out std_logic         -- reloj de salida: 0.5 Hz
  );
end entity divisor;

architecture behavioral of divisor is
  signal contador : natural range 0 to N - 1 := 0;
  signal clk_aux  : std_logic := '0';
begin
  process (clk_entrada)
  begin
    if rising_edge(clk_entrada) then
      if contador = N - 1 then
        contador <= 0;
        clk_aux  <= not clk_aux;        -- cambia de nivel cada N flancos
      else
        contador <= contador + 1;
      end if;
    end if;
  end process;

  clk_salida <= clk_aux;
end architecture behavioral;
```

## Simulación

Simular 2 segundos reales a 50 MHz implica 100 millones de ciclos, algo muy lento en herramientas como
ModelSim. Por eso el valor de cuenta se declaró como `generic`: en el *testbench* se instancia el divisor
con un `N` pequeño (por ejemplo `N => 5`) para comprobar el comportamiento en pocos nanosegundos, y en la
síntesis se usa el valor real de 50 millones.

> **Tip:** en un diseño real conviene usar la salida como *clock enable* en lugar de un nuevo reloj, para no
> generar dominios de reloj derivados de lógica.
