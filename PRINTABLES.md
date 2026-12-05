# Title

Vozduhan desktop air quality monitor enclosure

## Summary

A modular case for a CO₂ and fine-particle monitor with an OLED, a removable wiring panel and an optional status light.

## Description

Vozduhan shows air quality on a small desk display and sends readings to Home Assistant over Wi-Fi. The photo shows the printed and assembled monitor with the 0.96-inch OLED. The current lid has a separate clear window above the screen for **one or two SK9822 LEDs**.

![Printed monitor with the screen and status light on](images/printed_assembly.jpg)

**Beta hardware and firmware.** The photographed prototype has been printed, assembled and tested. Check the fit and pinout of your own modules before assembly.

**Electrical safety.** A wiring fault or short circuit can overheat wires and start a fire. Disconnect USB power before soldering or changing connections. Before first power-up, inspect for solder bridges, check polarity and check for a short between each supply rail and ground. Use a protected 5 V USB supply and supervise the first power-up. Disconnect power immediately if any part becomes unusually hot or smells burnt. You are responsible for checking and testing your own build.

### What to print

For one monitor, print the base, middle section, one lid and the slide-in front panel (`Deckel`). Choose `vozduhan_(Top)_096oled_sk9822` with the separate `vozduhan_sk9822_clear_insert` for the supplied firmware. Choose `vozduhan_(Top)` for a 0.91-inch OLED if you plan to adapt the firmware for its smaller screen.

Use PLA or PETG, 0.2 mm layers, 2–3 walls and 15–20% infill. Place the base and middle section upright, the lid display-face down and the front panel flat on its perforated face. The parts are designed for support-free printing in these orientations.

### Assembly and electronics

Fit the NodeMCU v3 and BME280 in the base. Place the Sensirion SPS30 and Senseair S8 in the middle section with their air openings facing the vents. A 30 × 70 mm perfboard slides in behind the removable front panel. Fit the OLED and optional LEDs in the lid, then press the sections together on their corner pins.

![Front panel removed to show the perfboard and wiring](images/printed_assembly_perfboard.jpg)

![Senseair S8 LP in the middle section and GY-BME280 in the base, highlighted in green](images/sensor-mounts.png)

The S8 rests on the shelf next to the perforated wall. The side and end walls hold the module in place. Two openings beside the pin headers let you route the wires toward the centre of the case. The BME280 sits vertically in the side pocket of the base.

![Senseair S8 LP mount viewed from the wire side, empty and with the module installed](images/middle_s8_led.png)

The prototype photos show the previous mount. The revised mount has been checked in CAD and still needs a test print.

### Controller mounting and USB access

![Controller boards in the printed base, sensor modules, and a front view of the S3 USB opening](images/base-board-options.jpg)

The two support rails in the printable base have four Ø2.5 mm holes on a **26 × 53 mm** pattern. The rail tops are 6.50 mm above the outside bottom. The cable window in the opposite wall from the removable front panel is **18 × 12 mm**. Its lower edge is 2.89 mm above the outside bottom.

| Board | How it sits in the base | USB access |
| --- | --- | --- |
| NodeMCU v3 (ESP8266) | The project board uses the four-hole pattern. In the assembly it sits component-side down, with the headers up. | Its Micro-USB socket faces the window. |
| LOLIN D1 mini v3.1.0 | Its two diagonal holes do not match the base. The rails can support it, but a carrier is needed to hold it in the position shown. | The slightly off-centre Micro-USB socket clears the window. |
| ESP32-DevKitC V4 | Its 48.26 mm PCB is shorter than the 53 mm hole spacing. It rests across the rails and needs its own retention. | The central Micro-USB socket clears the window. |
| ESP32-S3-DevKitC-1 v1.0 | The PCB clears the base in the position shown. It has no matching four-hole pattern and needs its own retention. | With the board centred, each port is partly behind the wall. Choose a port before designing a carrier or revising the opening. |

**How the fit was checked.** The three alternative boards are centred across the base, component-side up, with their PCB undersides on the rail tops and their USB-side PCB edges 7.5 mm behind the outside face of the wall. The PCB envelope of each board clears the printable base in this position. A section 0.30 mm below the rail tops crosses header pin locations on all three boards. Downward pins or solder tails at those locations hit plastic. A carrier must provide clearance beneath the headers as well as retain the board. The depicted sockets are recessed about 6.4 mm. The USB check projects a 7.5 × 3.2 mm connector envelope straight through the wall. The S3 port centres are 6.7 mm either side of the board centreline. The wall masks about 1.4–1.5 mm of the outer side of each connector envelope. Plug overmoulds vary. Check your cable, header orientation and board revision before printing a carrier.

The Blender scene includes the controller layouts, a six-pin GY-BME280, Senseair S8 LP, SPS30, 0.91- and 0.96-inch OLEDs, a 30 × 70 mm perfboard, a 5 mm LED and an SK9822 strip. It combines project CAD, Espressif RF-module geometry and reconstructed board details. Component finishes, connector shells and LED packages are visual approximations. The supplied firmware targets NodeMCU v3. [Download the Blender scene](cad/Vozduhan_electronics.blend)

Board references and model credits · [LOLIN D1 mini v3.1.0](https://www.wemos.cc/en/latest/d1/d1_mini_3.1.0.html) · [DevKitC V4 drawing](https://dl.espressif.com/dl/schematics/esp32_devkitc_v4_dimensions.pdf) · [S3 v1.0 drawing](https://dl.espressif.com/dl/DXF_ESP32-S3-DevKitC-1_V1_20210312CB.pdf) · [S3 USB placement DXF](https://dl.espressif.com/dl/DXF_ESP32-S3-DevKitC-1_V1_20210312CB.dxf) · [Espressif KiCad library](https://github.com/espressif/kicad-libraries) · [Espressif model licence, CC BY-SA 4.0 with exception](https://github.com/espressif/kicad-libraries/blob/main/LICENSE.md).

### Clear SK9822 indicator insert

![Inside and outside views of the clear insert and its four retaining grooves](images/sk9822-clear-insert.jpg)

Print the lid and insert from the same revision. Print the 0.8 mm insert flat in **colourless transparent PETG**, using 0.2 mm layers, 100% infill and no supports. Keep the four tabs and spring tongue free of brim residue. [Insert STL](export/stl/vozduhan_sk9822_clear_insert.stl) · [Insert 3MF](export/vozduhan_sk9822_clear_insert.3mf)

1. Before fitting the LED strip, turn the lid inside-up. Align the four tabs with the wide entry slots. Gently press the small tooth on the spring tongue toward the opposite long edge of the insert and lower the tabs into the slots.
2. Slide the insert **4.5 mm toward the tongue** until the tabs reach their stops. Release the tongue into its notch. The grooves hold the insert against the lid and the tooth prevents it from sliding back. To remove it, retract the tooth, slide back and lift out.
3. Centre two SK9822 emitters behind the **23 × 5.2 mm** window. For 5 mm packages, use a strip with centres spaced at most 18 mm apart (for example 60 LEDs/m). Set `led_count` to `2`, or centre one emitter and set it to `1`.

The insertion path and retention were checked in CAD. Spring feel, print tolerances and colour visibility still need a test print.

### First-time firmware setup

ESPHome builds the program for the NodeMCU from the included configuration. The project guide walks through installing ESPHome Device Builder, copying the configuration and font, entering Wi-Fi details, flashing over USB and adding the monitor to Home Assistant. Set `led_count` to 2 for the two-LED window, or 1 for a single centred LED. [Wiring and first-time flashing guide](https://github.com/dDaYb/Vozduhan#flash-the-firmware-for-the-first-time) · [Windows PowerShell flashing guide](https://github.com/dDaYb/Vozduhan#flash-from-windows-powershell)

### Home Assistant card

**[Try the interactive card](https://ddayb.github.io/Vozduhan/)** — switch languages, try different air conditions or toggle the indicator.

**Demo disclaimer.** Readings and history are simulated. Controls affect only the browser preview. Use your own station to assess actual air quality.

Choose **English** or **Русский** in the card settings.

[Install the dashboard card and connect your sensors](https://github.com/dDaYb/Vozduhan#home-assistant-dashboard-card)

### Remix credits

Based on Al-Hala’s Environment Monitor Housing, itself a remix of designs by and7ey and localhorst. This version changes the sensor mounts, internal layout and display lids. The enclosure is shared under CC BY-SA 4.0. [Original model](https://www.printables.com/model/1191088) · [Licence](https://creativecommons.org/licenses/by-sa/4.0/)
