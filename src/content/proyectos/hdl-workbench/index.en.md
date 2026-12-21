---
title: FPGAeduDesign HDL Workbench
description: A digital design environment inside VS Code that takes a VHDL, Verilog or SystemVerilog project from source code to the FPGA using only open-source tools.
date: 2026-11-23
level: avanzado
category: EDA tooling
hdl: VHDL · Verilog · SystemVerilog
fpga: Gowin and Lattice
toolchain: [Yosys, GHDL, Icarus Verilog, nextpnr, Apicula, openFPGALoader]
tags: [VS Code, Open-source EDA, FPGAeduDesign ecosystem]
repo: https://github.com/FPGAeduDesign/FPGAeduDesign_VSCode
stamp: IN DEVELOPMENT
org: FPGAeduDesign
role: Creator, lead and developer
featured: true
---

## Summary

The open-source FPGA flow (Yosys, nextpnr, Apicula, openFPGALoader) is powerful, but for a beginner it means learning half a dozen command-line tools before blinking an LED. **HDL Workbench** brings that whole flow into VS Code, so students can focus on digital design instead of configuration.

It is part of the **FPGAeduDesign board ecosystem** and will be publicly released soon.

## What it does

| Stage | What the tool does |
|---|---|
| Projects | Create empty projects or start from examples, manage sources and testbenches, pick the top module |
| Analysis | View the hierarchical RTL circuit and the state-machine diagrams of your own code |
| Simulation | Run testbenches and inspect waveforms inside the editor |
| Pins | Assign pins on an interactive board view and edit CST, PCF or LPF constraints |
| Implementation | Generate the bitstream and program the FPGA's SRAM or Flash |

## Tools it orchestrates

GHDL for VHDL; Icarus Verilog for Verilog and SystemVerilog; Yosys for synthesis and analysis; nextpnr with each family's packer for implementation; and openFPGALoader for programming. It runs on Windows and Linux.

## Credits

Built on [Lushay Code](https://github.com/lushaylabs/lushay-code) by Lushay Labs, under the MIT license.
