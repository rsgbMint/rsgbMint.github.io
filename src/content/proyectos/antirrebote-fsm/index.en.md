---
title: Debouncer with a state machine
description: A mechanical button does not switch cleanly from 0 to 1; it bounces for several milliseconds. This VHDL module filters the bounces with a 4-state FSM and outputs a clean level plus one pulse per press.
date: 2026-12-15
level: basico
category: I/O interface
hdl: VHDL
fpga: Gowin GW1NZ-1
toolchain: [GHDL, Yosys, nextpnr, Apicula, openFPGALoader]
tags: [FSM, Debouncer, Synchronizer, Testbench]
featured: false
draft: false
---

## Summary

When you press a push button, its metal contacts hit and separate several times before settling: that is **bounce**. An FPGA running at 27 MHz sees each of those contacts as a separate press, so a counter that should step by 1 jumps randomly.

This project solves it with a **finite state machine (FSM)** that only accepts a change if the input stays stable for a configurable time (10 ms by default). The outputs are:

- `btn_out`: the button level, without bounces.
- `pulso`: a `'1'` that lasts **a single clock cycle** every time a press is confirmed, ideal for incrementing counters or stepping through menus.

| Parameter | Value |
|---|---|
| Filter time | `T_MS` ms (generic, 10 ms by default) |
| Latency | 2 synchronizer cycles + N wait cycles |
| Resources on GW1NZ-1 | 58 LUT4 (5 %) · 24 FF (2 %) · 20 ALU |
| Maximum frequency | 139.9 MHz (required: 27 MHz) |

## The bounce problem

A typical bounce lasts 1 to 10 ms. At 27 MHz that is **up to 270,000 clock cycles** during which the input toggles uncontrollably. Two problems are mixed together:

1. **Metastability:** the button is asynchronous to the clock. If it changes right at the rising edge, a flip-flop can settle in an intermediate value. A **two-flip-flop synchronizer** solves it.
2. **Bounce:** even once synchronized, the signal keeps toggling. It is solved by requiring **stability for N cycles**:

$$
N = \frac{f_{clk}}{1000} \cdot T_{ms} = \frac{27\,000\,000}{1000} \cdot 10 = 270\,000
$$

## State machine design

The FSM has four states. The two **CONFIRMA** (confirm) states, in orange, are the key: there the machine waits for the input to prove that the change is real. If it returns to its previous value too early, it was a bounce and the machine goes back (red arrows).

![Debouncer state diagram](./diagrama-estados.en.svg)

| State | `btn_out` | Meaning | Leaves when… |
|---|---|---|---|
| REPOSO (idle) | 0 | Button released and stable | `sync(1) = 1` → CONFIRMA_1 |
| CONFIRMA_1 | 0 | Real press or bounce? | stable for N cycles → PRESIONADO (and emits `pulso`); back to 0 → REPOSO |
| PRESIONADO (pressed) | 1 | Button pressed and stable | `sync(1) = 0` → CONFIRMA_0 |
| CONFIRMA_0 | 1 | Really released? | stable for N cycles → REPOSO; back to 1 → PRESIONADO |

It is a **Moore** machine for `btn_out` (it depends only on the state), while `pulso` is generated on the CONFIRMA_1 → PRESIONADO transition and registered, so the output is glitch-free.

## VHDL description

Identifiers are in Spanish (the course language); comments are translated.

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity antirrebote is
  generic (
    CLK_HZ : positive := 27_000_000;  -- board clock frequency
    T_MS   : positive := 10           -- required stable time (ms)
  );
  port (
    clk     : in  std_logic;
    rst     : in  std_logic;          -- synchronous reset, active high
    btn_in  : in  std_logic;          -- raw button from the pin (bouncing)
    btn_out : out std_logic;          -- clean level
    pulso   : out std_logic           -- '1' for one cycle when a press is confirmed
  );
end entity antirrebote;

architecture rtl of antirrebote is
  constant N_ESPERA : positive := CLK_HZ / 1000 * T_MS;  -- clock cycles to wait

  type estado_t is (REPOSO, CONFIRMA_1, PRESIONADO, CONFIRMA_0);
  signal estado : estado_t := REPOSO;

  signal sync     : std_logic_vector(1 downto 0) := "00";  -- 2-flip-flop synchronizer
  signal contador : natural range 0 to N_ESPERA - 1 := 0;
begin

  -- 1) Synchronizer: avoids metastability when bringing an asynchronous signal into the clk domain
  process (clk)
  begin
    if rising_edge(clk) then
      sync <= sync(0) & btn_in;
    end if;
  end process;

  -- 2) State machine with a stability counter
  process (clk)
  begin
    if rising_edge(clk) then
      pulso <= '0';
      if rst = '1' then
        estado   <= REPOSO;
        contador <= 0;
      else
        case estado is
          when REPOSO =>                      -- button released and stable
            contador <= 0;
            if sync(1) = '1' then
              estado <= CONFIRMA_1;
            end if;

          when CONFIRMA_1 =>                  -- real press or bounce?
            if sync(1) = '0' then
              estado <= REPOSO;               -- it was a bounce: discard it
            elsif contador = N_ESPERA - 1 then
              estado <= PRESIONADO;
              pulso  <= '1';                  -- press confirmed
            else
              contador <= contador + 1;
            end if;

          when PRESIONADO =>                  -- button pressed and stable
            contador <= 0;
            if sync(1) = '0' then
              estado <= CONFIRMA_0;
            end if;

          when CONFIRMA_0 =>                  -- really released?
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

Three design decisions:

- **The time is set with a `generic`**, not a number hidden in the code. The same module works on any board, and the testbench can use a small N.
- **The counter is cleared in the stable states**, so each confirmation starts from zero.
- **`natural range 0 to N_ESPERA - 1`** lets the tool infer the counter width (19 bits for 270,000).

## Verification

The testbench applies a press with bounces, holds it, releases it with more bounces and finally injects an isolated 3-cycle glitch. To keep the simulation short it uses `CLK_HZ => 10_000` and `T_MS => 1`, that is, **N = 10 cycles**.

![GHDL simulation waveforms](./simulacion.en.svg)

What you can see:

- During the bounces the FSM enters and leaves **CONFIRMA_1** without reaching PRESIONADO: the counter rises a little and returns to 0.
- Only when the input stays stable for 10 cycles does it move to **PRESIONADO**, and **a single `pulso`** appears.
- The same happens in **CONFIRMA_0** on release, and the final glitch never reaches the output.

The testbench is also self-checking, with an `assert` that counts the pulses:

```text
$ ghdl -r --std=08 tb_antirrebote
tb_antirrebote.vhd:49:7:@10450us:(report note): OK: 1 pulso(s) para 1 pulsación con rebotes + 1 glitch
```

## Synthesis and implementation

The whole flow uses **open-source** tools, from simulation to bitstream:

```bash
ghdl -a --std=08 antirrebote.vhd                                  # analysis
yosys -m ghdl -p "ghdl --std=08 antirrebote.vhd -e antirrebote; \
                  synth_gowin -top antirrebote -json antirrebote.json"
nextpnr-himbaechel --json antirrebote.json --write pnr.json \
  --device GW1NZ-LV1QN48C6/I5 --vopt family=GW1NZ-1 \
  --vopt cst=antirrebote.cst --freq 27                            # place & route
gowin_pack -d GW1NZ-1 -o antirrebote.fs pnr.json                  # bitstream (Apicula)
openFPGALoader antirrebote.fs                                     # program
```

nextpnr results on the GW1NZ-1, the FPGA of the Explorer Lite-1k:

| Resource | Used | Available | % |
|---|---|---|---|
| LUT4 | 58 | 1,152 | 5 % |
| Flip-flops | 24 | 864 | 2 % |
| ALU (carry) | 20 | 864 | 2 % |
| I/O | 5 | 48 | 10 % |
| **f<sub>max</sub>** | **139.9 MHz** | 27 MHz required | ✓ |

The 24 flip-flops are: 2 in the synchronizer, 19 in the counter, 2 for the state and 1 for `pulso`. The 20 ALUs form the counter's carry chain.

## Files

- [`antirrebote.vhd`](/archivos/antirrebote-fsm/antirrebote.vhd): the module
- [`tb_antirrebote.vhd`](/archivos/antirrebote-fsm/tb_antirrebote.vhd): self-checking testbench
- [`antirrebote.cst`](/archivos/antirrebote-fsm/antirrebote.cst): pin constraints (example values; adapt them to your board)
- [`Makefile`](/archivos/antirrebote-fsm/Makefile): `make sim`, `make`, `make prog`

## Next steps

- Instantiate several debouncers with `for ... generate` for a full keypad.
- Use `pulso` to drive a BCD counter and show it on the seven-segment display.
