---
title: Antirrebote con máquina de estados
description: Un botón mecánico no cambia de 0 a 1 limpiamente; rebota durante varios milisegundos. Este módulo en VHDL filtra esos rebotes con una FSM de 4 estados y entrega un nivel limpio y un pulso por pulsación.
date: 2026-12-15
level: basico
category: Interfaz de E/S
hdl: VHDL
fpga: Gowin GW1NZ-1
toolchain: [GHDL, Yosys, nextpnr, Apicula, openFPGALoader]
tags: [FSM, Antirrebote, Sincronizador, Testbench]
featured: false
draft: false
---

## Resumen

Al presionar un pulsador, los contactos metálicos chocan y se separan varias veces antes de quedarse quietos: es el **rebote**. Una FPGA a 27 MHz ve cada uno de esos choques como una pulsación distinta, así que un contador que debería subir de 1 en 1 salta de forma aleatoria.

Este proyecto resuelve el problema con una **máquina de estados finitos (FSM)** que solo acepta un cambio si la entrada se mantiene estable durante un tiempo configurable (10 ms por defecto). El resultado:

- `btn_out`: el nivel del botón, sin rebotes.
- `pulso`: un `'1'` que dura **un solo ciclo de reloj** cada vez que se confirma una pulsación, ideal para incrementar contadores o avanzar menús.

| Parámetro | Valor |
|---|---|
| Tiempo de filtrado | `T_MS` ms (genérico, 10 ms por defecto) |
| Latencia | 2 ciclos del sincronizador + N ciclos de espera |
| Recursos en GW1NZ-1 | 58 LUT4 (5 %) · 24 FF (2 %) · 20 ALU |
| Frecuencia máxima | 139.9 MHz (requerido: 27 MHz) |

## El problema del rebote

Un rebote típico dura entre 1 y 10 ms. A 27 MHz eso equivale a **hasta 270 000 ciclos de reloj** durante los cuales la entrada cambia sin control. Hay dos problemas mezclados:

1. **Metaestabilidad:** el botón es asíncrono respecto al reloj. Si cambia justo en el flanco de subida, un flip-flop puede quedar en un valor intermedio. Se resuelve con un **sincronizador de dos flip-flops**.
2. **Rebote:** aun sincronizada, la señal sigue oscilando. Se resuelve exigiendo **estabilidad durante N ciclos**:

$$
N = \frac{f_{clk}}{1000} \cdot T_{ms} = \frac{27\,000\,000}{1000} \cdot 10 = 270\,000
$$

## Diseño de la máquina de estados

La FSM tiene cuatro estados. Los dos estados **CONFIRMA** (en naranja) son la clave: ahí se espera a que la entrada demuestre que el cambio es real. Si vuelve a su valor anterior antes de tiempo, era un rebote y la máquina regresa (flechas rojas).

![Diagrama de estados del antirrebote](./diagrama-estados.svg)

| Estado | `btn_out` | Qué significa | Sale cuando… |
|---|---|---|---|
| REPOSO | 0 | Botón suelto y estable | `sync(1) = 1` → CONFIRMA_1 |
| CONFIRMA_1 | 0 | ¿Pulsación real o rebote? | estable N ciclos → PRESIONADO (y emite `pulso`); vuelve a 0 → REPOSO |
| PRESIONADO | 1 | Botón presionado y estable | `sync(1) = 0` → CONFIRMA_0 |
| CONFIRMA_0 | 1 | ¿Se soltó de verdad? | estable N ciclos → REPOSO; vuelve a 1 → PRESIONADO |

Es una máquina tipo **Moore** para `btn_out` (depende solo del estado), mientras que `pulso` se genera en la transición CONFIRMA_1 → PRESIONADO y se registra, para que la salida no tenga *glitches*.

## Descripción en VHDL

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity antirrebote is
  generic (
    CLK_HZ : positive := 27_000_000;  -- frecuencia del reloj de la placa
    T_MS   : positive := 10           -- tiempo de estabilidad exigido (ms)
  );
  port (
    clk     : in  std_logic;
    rst     : in  std_logic;          -- reset síncrono, activo en alto
    btn_in  : in  std_logic;          -- botón tal cual llega del pin (con rebotes)
    btn_out : out std_logic;          -- nivel limpio
    pulso   : out std_logic           -- '1' durante un ciclo al confirmar una pulsación
  );
end entity antirrebote;

architecture rtl of antirrebote is
  constant N_ESPERA : positive := CLK_HZ / 1000 * T_MS;  -- ciclos de reloj a esperar

  type estado_t is (REPOSO, CONFIRMA_1, PRESIONADO, CONFIRMA_0);
  signal estado : estado_t := REPOSO;

  signal sync     : std_logic_vector(1 downto 0) := "00";  -- sincronizador de 2 flip-flops
  signal contador : natural range 0 to N_ESPERA - 1 := 0;
begin

  -- 1) Sincronizador: evita metaestabilidad al llevar una señal asíncrona al dominio de clk
  process (clk)
  begin
    if rising_edge(clk) then
      sync <= sync(0) & btn_in;
    end if;
  end process;

  -- 2) Máquina de estados con contador de estabilidad
  process (clk)
  begin
    if rising_edge(clk) then
      pulso <= '0';
      if rst = '1' then
        estado   <= REPOSO;
        contador <= 0;
      else
        case estado is
          when REPOSO =>                      -- botón suelto y estable
            contador <= 0;
            if sync(1) = '1' then
              estado <= CONFIRMA_1;
            end if;

          when CONFIRMA_1 =>                  -- ¿la pulsación es real o un rebote?
            if sync(1) = '0' then
              estado <= REPOSO;               -- era un rebote: se descarta
            elsif contador = N_ESPERA - 1 then
              estado <= PRESIONADO;
              pulso  <= '1';                  -- pulsación confirmada
            else
              contador <= contador + 1;
            end if;

          when PRESIONADO =>                  -- botón presionado y estable
            contador <= 0;
            if sync(1) = '0' then
              estado <= CONFIRMA_0;
            end if;

          when CONFIRMA_0 =>                  -- ¿se soltó de verdad?
            if sync(1) = '1' then
              estado <= PRESIONADO;
            elsif contador = N_ESPERA - 1 then
              estado <= REPOSO;
            else
              contador <= contador + 1;
            end if;
        end case;
      end if;
    end if;
  end process;

  btn_out <= '1' when estado = PRESIONADO or estado = CONFIRMA_0 else '0';

end architecture rtl;
```

Tres decisiones de diseño:

- **El tiempo se configura con `generic`**, no con un número escondido en el código. Así el mismo módulo sirve para cualquier placa y el *testbench* puede usar un N pequeño.
- **El contador se reinicia en los estados estables**, de modo que cada confirmación empieza desde cero.
- **`natural range 0 to N_ESPERA - 1`** deja que la herramienta calcule el ancho del contador (19 bits para 270 000).

## Verificación

El *testbench* aplica una pulsación con rebotes, la mantiene, la suelta con más rebotes y al final mete un *glitch* aislado de 3 ciclos. Para que la simulación sea corta se usa `CLK_HZ => 10_000` y `T_MS => 1`, es decir **N = 10 ciclos**.

![Formas de onda de la simulación en GHDL](./simulacion.svg)

Lo que se observa:

- Durante los rebotes la FSM entra y sale de **CONFIRMA_1** sin llegar a PRESIONADO: el contador sube un poco y vuelve a 0.
- Solo cuando la entrada queda estable 10 ciclos se pasa a **PRESIONADO** y aparece **un único `pulso`**.
- Al soltar ocurre lo mismo en **CONFIRMA_0**, y el *glitch* final no llega a la salida.

El *testbench* además se verifica solo, con un `assert` que cuenta los pulsos:

```text
$ ghdl -r --std=08 tb_antirrebote
tb_antirrebote.vhd:49:7:@10450us:(report note): OK: 1 pulso(s) para 1 pulsación con rebotes + 1 glitch
```

## Síntesis e implementación

Todo el flujo usa herramientas **open source**, desde la simulación hasta el *bitstream*:

```bash
ghdl -a --std=08 antirrebote.vhd                                  # análisis
yosys -m ghdl -p "ghdl --std=08 antirrebote.vhd -e antirrebote; \
                  synth_gowin -top antirrebote -json antirrebote.json"
nextpnr-himbaechel --json antirrebote.json --write pnr.json \
  --device GW1NZ-LV1QN48C6/I5 --vopt family=GW1NZ-1 \
  --vopt cst=antirrebote.cst --freq 27                            # place & route
gowin_pack -d GW1NZ-1 -o antirrebote.fs pnr.json                  # bitstream (Apicula)
openFPGALoader antirrebote.fs                                     # programar
```

Resultado de nextpnr en la GW1NZ-1, la FPGA de la Explorer Lite-1k:

| Recurso | Usado | Disponible | % |
|---|---|---|---|
| LUT4 | 58 | 1 152 | 5 % |
| Flip-flops | 24 | 864 | 2 % |
| ALU (acarreo) | 20 | 864 | 2 % |
| E/S | 5 | 48 | 10 % |
| **f<sub>max</sub>** | **139.9 MHz** | 27 MHz requeridos | ✓ |

Los 24 flip-flops son: 2 del sincronizador, 19 del contador, 2 del estado y 1 de `pulso`. Los 20 ALU forman la cadena de acarreo del contador.

## Archivos

- [`antirrebote.vhd`](/archivos/antirrebote-fsm/antirrebote.vhd): el módulo
- [`tb_antirrebote.vhd`](/archivos/antirrebote-fsm/tb_antirrebote.vhd): *testbench* autoverificable
- [`antirrebote.cst`](/archivos/antirrebote-fsm/antirrebote.cst): restricciones de pines (de ejemplo; ajústalas a tu placa)
- [`Makefile`](/archivos/antirrebote-fsm/Makefile): `make sim`, `make`, `make prog`

## Siguientes pasos

- Instanciar varios antirrebotes con `for ... generate` para un teclado completo.
- Usar `pulso` para alimentar un contador BCD y mostrarlo en el display de siete segmentos.
