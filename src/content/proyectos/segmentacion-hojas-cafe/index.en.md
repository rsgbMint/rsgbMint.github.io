---
title: Coffee leaf segmentation with a neural network on FPGA
description: A neural network implemented on the FPGA classifies every pixel of a coffee-leaf image as healthy or symptomatic, in real time at HDMI video rate, and computes the affected area.
date: 2026-12-07
level: avanzado
category: Vision & AI in hardware
hdl: VHDL · Verilog
fpga: Gowin GW1NR-9C (Explorer Edge-9k)
toolchain: [Gowin EDA, Python]
tags: [Neural networks, Segmentation, Real time, HDMI, Precision agriculture]
cover: ./demo-explorer-edge.jpg
stamp: PAPER UNDER REVIEW
org: LIECAR · UNSAAC
role: Lead author
featured: true
draft: false
---

## Summary

Leaf diseases such as coffee rust reduce coffee yield, and estimating what percentage of each leaf is affected is usually done by eye. This system does it **inside a low-cost FPGA**: a neural network classifies every pixel of the leaf image as **healthy** or **symptomatic tissue**, and the result is shown on an HDMI monitor together with the leaf area, the symptomatic area and the severity percentage.

All processing happens in hardware, synchronized with the video raster: no processor or computer runs the inference.

## How it works

1. **Image upload:** from the browser, using the FPGAeduDesign web tool, the image is sent to the board over UART.
2. **Storage:** the FPGA stores the image in the board's PSRAM.
3. **Pixel-by-pixel inference:** while each video frame is drawn, a fixed-point neural network classifies every pixel at the same rate it is sent to the screen.
4. **On-screen results:** the HDMI output shows the original image, the segmentation and the area counters.

## From the first version to the current one

The first version detected **coffee rust** and computed the infection severity. The current version runs on the **Explorer Edge-9k**, generalizes detection to any symptomatic tissue, uploads images from the browser and adds a verification method to make sure the hardware reproduces the trained model exactly.

![First version: coffee rust detection with a neural network on FPGA, projected in class](./primera-version-roya.jpg)

## Publication

The results of this work are in a paper submitted to the *Journal of Real-Time Image Processing* (Springer Nature), currently **under review**. See [Publications](/en/publicaciones/).
