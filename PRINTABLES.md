# Title

Vozduhan desktop air quality monitor enclosure

## Summary

A modular case for a CO₂ and fine-particle monitor with an OLED, a removable wiring panel and an optional status light.

## Description

Vozduhan shows air quality on a small desk display and sends readings to Home Assistant over Wi-Fi. The photo shows the printed and assembled monitor with the 0.96-inch OLED. Above the screen, **1–3 SK9822 LEDs** shine through a thin section of the lid. Light-coloured or translucent filament lets the indicator show through.

![Printed monitor with the screen and status light on](images/printed_assembly.jpg)

**Beta hardware and firmware.** The photographed prototype has been printed, assembled and tested. Check the fit and pinout of your own modules before assembly.

**Electrical safety.** A wiring fault or short circuit can overheat wires and start a fire. Disconnect USB power before soldering or changing connections. Before first power-up, inspect for solder bridges, check polarity and check for a short between each supply rail and ground. Use a protected 5 V USB supply and supervise the first power-up. Disconnect power immediately if any part becomes unusually hot or smells burnt. You are responsible for checking and testing your own build.

### What to print

For one monitor, print the base, middle section, one lid and the slide-in front panel (`Deckel`). Choose `vozduhan_(Top)_096oled_sk9822` for the pictured build and the supplied firmware. Choose `vozduhan_(Top)` for a 0.91-inch OLED if you plan to adapt the firmware for its smaller screen.

Use PLA or PETG, 0.2 mm layers, 2–3 walls and 15–20% infill. Place the base and middle section upright, the lid display-face down and the front panel flat on its perforated face. The parts are designed for support-free printing in these orientations.

### Assembly and electronics

Fit the NodeMCU v3 and BME280 in the base. Place the Sensirion SPS30 and Senseair S8 in the middle section with their air openings facing the vents. A 30 × 70 mm perfboard slides in behind the removable front panel. Fit the OLED and optional LEDs in the lid, then press the sections together on their corner pins.

![Front panel removed to show the perfboard and wiring](images/printed_assembly_perfboard.jpg)

![Senseair S8 LP in the middle section and GY-BME280 in the base, highlighted in green](images/sensor-mounts.png)

The S8 rests on the shelf next to the perforated wall. The side and end walls hold the module in place. Two openings beside the pin headers let you route the wires toward the centre of the case. The BME280 sits vertically in the side pocket of the base.

![Senseair S8 LP mount viewed from the wire side, empty and with the module installed](images/middle_s8_led.png)

The prototype photos show the previous mount. The revised mount has been checked in CAD and still needs a test print.

### Controller boards and BME280

![NodeMCU v3 in the base, the six-pin GY-BME280 above its pocket, two ESP32 layouts and a LOLIN D1 mini](images/base-board-options.jpg)

The top row shows the project's ESP8266 and GY-BME280 CAD models. The sensor is lifted out of its pocket in the close-up so you can see its orientation.

The middle row compares two simplified ESP32 layouts in the same base. The DevKitC V4 has one centred Micro-USB port. The S3 board has two offset ports, so check which one your cable needs to reach. Before using either board, check the mounting points and cable opening on your print and adapt the ESPHome board and pin settings. Physical fit is unverified for both ESP32 variants. [DevKitC V4 drawing](https://dl.espressif.com/dl/schematics/esp32_devkitc_v4_dimensions.pdf) · [S3-DevKitC-1 v1.0 drawing](https://dl.espressif.com/dl/DXF_ESP32-S3-DevKitC-1_V1_20210312CB.pdf)

The bottom row shows a simplified LOLIN D1 mini v3.1.0 (ESP8266) in the same base, with a closer view of its Micro-USB port. The board measures 34.2 × 25.6 mm. Its proposed mounting position and cable clearance still need a physical fit check. [WEMOS board specifications](https://docs.wemos.cc/en/latest/d1/d1_mini_3.1.0.html)

### First-time firmware setup

ESPHome builds the program for the NodeMCU from the included configuration. The project guide walks through installing ESPHome Device Builder, copying the configuration and font, entering Wi-Fi details, flashing over USB and adding the monitor to Home Assistant. Set `led_count` to match your strip (1–3 LEDs). [Wiring and first-time flashing guide](https://github.com/dDaYb/Vozduhan#flash-the-firmware-for-the-first-time) · [Windows PowerShell flashing guide](https://github.com/dDaYb/Vozduhan#flash-from-windows-powershell)

### Home Assistant card

**[Try the interactive card](https://ddayb.github.io/Vozduhan/)** — switch languages, try different air conditions or toggle the indicator.

**Demo disclaimer.** Readings and history are simulated. Controls affect only the browser preview. Use your own station to assess actual air quality.

Choose **English** or **Русский** in the card settings.

[Install the dashboard card and connect your sensors](https://github.com/dDaYb/Vozduhan#home-assistant-dashboard-card)

### Remix credits

Based on Al-Hala’s Environment Monitor Housing, itself a remix of designs by and7ey and localhorst. This version changes the sensor mounts, internal layout and display lids. The enclosure is shared under CC BY-SA 4.0. [Original model](https://www.printables.com/model/1191088) · [Licence](https://creativecommons.org/licenses/by-sa/4.0/)
