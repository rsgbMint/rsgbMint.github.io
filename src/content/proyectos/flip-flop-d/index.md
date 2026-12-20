---
title: Flip-flop tipo D
description: Elemento básico de memoria de un bit sincronizado por flanco de reloj, descrito en VHDL y verificado por simulación.
date: 2023-08-02
level: basico
category: Circuitos secuenciales
language: VHDL
tags: [VHDL, Secuencial, Flip-flops]
tools: [GHDL, GTKWave]
cover: ./flip-flop-tipo-d.svg
draft: true # ← cambia a false cuando completes el contenido
---

## Introducción

<!-- Escribe aquí qué es un flip-flop D y para qué se usa. -->

![Representación esquemática del flip-flop D](./flip-flop-tipo-d.svg)

## Descripción en VHDL

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity ffd is
  port (
    clk, rst, d : in  std_logic;
    q           : out std_logic
  );
end entity ffd;

architecture rtl of ffd is
begin
  process (clk, rst)
  begin
    if rst = '1' then
      q <= '0';
    elsif rising_edge(clk) then
      q <= d;
    end if;
  end process;
end architecture rtl;
```

## Simulación

<!-- Agrega aquí la captura de GTKWave y su explicación. -->
