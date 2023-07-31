--- 
title: Procesamiento de Imágnes en FPGA 
date: 2023-07-09 8:20:24 -0500
categories: [Procesamiento de Imágnes, FPGA]
tags: [VHDL, NDVI, PLANTAS]
math: true
mermaid: true
<!-- pin: true -->

---
## Introducción
En aplicaciones digitales, en donde el tiempo de visualización es primordial, 
se recure al uso de divisores de frecuencia. Estos divisores de frecuencia 
lo que hacen, como su mismo nombre lo sugiere, divide la frecuencia original,
dando así, como resultado, una nueva frecuencia será muy baja a la inicial. Lo 
mencionado anteriormente se puede determinar con una simple relación matemática:

$$f_{salida} = \dfrac{f_{entrada}}{2*f_{deseada}} \tag{1.1}\label{eq:f_salida}$$

### Ejemplo práctico
Por ejemplo, la mayoría de FPGAs opera con una frecuencia de reloj de 
$f = 50MHz$, lo cual quiere decir que se generarán cincuenta millones de 
flancos de subida en un segundo (Mega = $10^6$). Para aplicaciones como encender 
un led, o hacer un contador que se muestre en un display, esta frecuencia es demasiada
alta. 

Hacer un divisor de frecuencia es una de las soluciones, el cual nos permitirá trabajar 
a una frecuencia que nuestros ojos puedan apreciar. Si queremos que, para el caso de 
encender un led, sea el encendido de este en 1 segundo y al siguiente segundo se apague.
Entonces, se está hablando de hacer que la frecuencia de reloj sea de 0.5 Hz.

### Explicación
Puesto que se está pretendiendo hacer que el led se prenda por un segundo y 
al otro de apague, entonces el periodo será de dos segundos
- Periodo: $T = 1seg_{apagado} + 1seg_{prendido} = 2s$ 
- Frecuencia: $f= \dfrac{1}{T} = \dfrac{1}{2} = 0.5Hz$

de la Ecuación (\ref{eq:f_salida}) se tiene:
$$ f_{salida} = \dfrac{f_{entrada}}{f_{deseada}} = \dfrac{50\cdot 10^6}{2\cdot 0.5Hz} = 50\cdot 10^6$$. 

Este resultado quiere indicarnos que se tiene que "mantener 50 millones de flancos de subida en un nivel alto, 
y que otros 50 millones de flancos de subida en un nivel bajo". De esa forma se logrará tener un nuevo reloj 
con un periodo de $T=2s$ ($f = 0.5Hz$).

## Diseño del divisor en VHDL
```vhdl
-- Descripción del código VHDL aquí
entity divisor is
port(clk_entrada : in std_logic; -- reloj de entrada: 50MHz
     clk_salida: out std_logic); -- reloj de salida: 0.5Hz
end divisor;

architecture Behavioral of divisor is
begin
  process(clk, rst)
  begin
    if rising_edge(clk_entrada) = '1' then
      contador <= contador + 1;
      if contador = 50000000 then -- Se activa si el contador llega a 50 millones
        contador <= 0;
        clk_aux <= not clk_aux; -- Estará en ese nivel por 50 millones de flancos de subida
      end if;
    end if;
  end process;
end Behavioral;
```
## Simulación
Por cuestiones prácticas, los programas de simulación como ModelSim, no soportan 
la escala de tiempo de segundos, a lo mucho pueden trabajar 
