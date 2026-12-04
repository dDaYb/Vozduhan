# Title

Vozduhan desktop air quality monitor enclosure

## Summary

A modular case for a CO₂ and fine-particle monitor with an OLED, a removable wiring panel and an optional status light.

## Description

Vozduhan shows air quality on a small desk display and sends readings to Home Assistant over Wi-Fi. The photo shows the printed and assembled monitor with the 0.96-inch OLED. Above the screen, **1–3 SK9822 LEDs** shine through a thin section of the lid. Light-coloured or translucent filament lets the indicator show through.

![Printed monitor with the screen and status light on](images/printed_assembly.jpg)

### What to print

For one monitor, print the base, middle section, one lid and the slide-in front panel (`Deckel`). Choose `vozduhan_(Top)_096oled_sk9822` for the pictured build and the supplied firmware. Choose `vozduhan_(Top)` for a 0.91-inch OLED if you plan to adapt the firmware for its smaller screen.

Use PLA or PETG, 0.2 mm layers, 2–3 walls and 15–20% infill. Place the base and middle section upright, the lid display-face down and the front panel flat on its perforated face. The parts are designed for support-free printing in these orientations.

### Assembly and electronics

Fit the NodeMCU v3 and BME280 in the base. Place the Sensirion SPS30 and Senseair S8 in the middle section with their air openings facing the vents. A 30 × 70 mm perfboard slides in behind the removable front panel. Fit the OLED and optional LEDs in the lid, then press the sections together on their corner pins.

![Front panel removed to show the perfboard and wiring](images/printed_assembly_perfboard.jpg)

### First-time firmware setup

ESPHome builds the program for the NodeMCU from the included configuration. The project guide walks through installing ESPHome Device Builder, copying the configuration and font, entering Wi-Fi details, flashing over USB and adding the monitor to Home Assistant. Set `led_count` to match your strip (1–3 LEDs). [Wiring and first-time flashing guide](https://github.com/dDaYb/Vozduhan#flash-the-firmware-for-the-first-time) · [Windows PowerShell flashing guide](https://github.com/dDaYb/Vozduhan#flash-from-windows-powershell)

### Home Assistant card

**[Try the interactive card](https://ddayb.github.io/Vozduhan/)** — switch languages, try different air conditions or toggle the indicator.

**Demo disclaimer.** Readings and history are simulated. Controls affect only the browser preview. Use your own station to assess actual air quality.

Choose **English** or **Русский** in the card settings.

[Install the dashboard card and connect your sensors](https://github.com/dDaYb/Vozduhan#home-assistant-dashboard-card)

### Remix credits

Based on Al-Hala’s Environment Monitor Housing, itself a remix of designs by and7ey and localhorst. This version changes the sensor mounts, internal layout and display lids. The enclosure is shared under CC BY-SA 4.0. [Original model](https://www.printables.com/model/1191088) · [Licence](https://creativecommons.org/licenses/by-sa/4.0/)
