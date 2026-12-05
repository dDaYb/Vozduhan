# Vozduhan air quality monitor

Vozduhan is a USB-powered desktop monitor for CO₂, airborne particles, temperature, humidity and pressure. The OLED shows live readings, and the light above it changes colour with the CO₂ or fine-particle level. You can also follow the readings in Home Assistant.

![Assembled Vozduhan with the OLED and status light on](images/printed_assembly.jpg)

**Beta hardware and firmware.** The photographed prototype has been printed, assembled and tested. Check the fit and pinout of your own modules before assembly.

**Electrical safety.** A wiring fault or short circuit can overheat wires and start a fire. Disconnect USB power before soldering or changing connections. Before first power-up, inspect for solder bridges, check polarity and check for a short between each supply rail and ground. Use a protected 5 V USB supply and supervise the first power-up. Disconnect power immediately if any part becomes unusually hot or smells burnt. You are responsible for checking and testing your own build.

## Print and assemble

Print the base, middle section, **one** display lid and removable front panel (`Deckel`). The 0.96-inch lid also needs the separate clear indicator insert. Choose the lid before buying the screen. The monitor in the photo uses the **0.96-inch 128×64 OLED lid** with an indicator above the screen. The current lid fits **one or two SK9822 LEDs** behind a clear insert. The other lid fits a narrow 0.91-inch 128×32 OLED and needs a different display layout in the firmware.

| Piece | Print orientation | What goes there |
| --- | --- | --- |
| `vozduhan_(Bottom)` | Base down | NodeMCU board and BME280 |
| `vozduhan_(Middle)` | Lower rim down | SPS30 and Senseair S8 |
| `vozduhan_(Top)_096oled_sk9822` or `vozduhan_(Top)` | Sloping display face down | Matching OLED and, on the 0.96-inch lid, the optional LED strip |
| `vozduhan_sk9822_clear_insert` | Flat on the bed | Clear indicator window for the 0.96-inch lid |
| `Deckel` | Flat perforated face down | Slides in over the wiring |

Use PLA or PETG, 0.2 mm layers, 2–3 walls and 15–20% infill. The parts are designed to print without supports in the orientations above. [3MF files](export/) · [STL files](export/stl/) · [Fusion and STEP files](cad/)

1. Fit the NodeMCU in the base with its USB port facing the cable opening. Slide the BME280 into its side pocket.
2. Fit the middle section onto the corner pins. Align the SPS30 air ports with the side vents and place the S8 beside the perforated wall.
3. Wire the modules using the table below. Slide the 30 × 70 mm perfboard into the front guides.
4. Fit the OLED in the matching lid. The 0.96-inch version uses four M2 × 3 mm screws. Fit the clear insert and place the optional strip behind it, fit the lid and slide the front panel into place.

![Front panel removed to show the installed perfboard](images/printed_assembly_perfboard.jpg)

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

## Electronics and wiring

The supplied firmware is configured for a NodeMCU v3 (ESP8266), a 0.96-inch SSD1306 I²C OLED, a Sensirion SPS30, a Senseair S8 and a GY-BME280. The ESP32 layouts above require a separate board and pin configuration.

| Module signal | Connect to NodeMCU |
| --- | --- |
| OLED, SPS30 and BME280 — SDA / SCL | D2 (GPIO4) / D1 (GPIO5) |
| Senseair S8 — RX / TX | D5 (GPIO14, transmit) / D6 (GPIO12, receive) |
| Optional SK9822 strip — clock in / data in | D8 (GPIO15) / D7 (GPIO13) |

Power the OLED and BME280 from 3.3 V. Use the USB 5 V supply for the SPS30, S8 and LED strip, and connect all grounds together. Connect SPS30 pin 4 (`SEL`) to ground to select I²C. The configured I²C addresses are `0x3C` (OLED), `0x69` (SPS30) and `0x76` (BME280).

## Flash the firmware for the first time

ESPHome turns a configuration file into the program that runs on the NodeMCU. This project includes the configuration and display font. The steps below use **Home Assistant OS** and a USB data cable.

1. In Home Assistant, open **Settings → Apps**, find **ESPHome Device Builder** in the app store, install it and start it. Open its web interface.
2. Copy [vozduhan.yaml](vozduhan.yaml) and the entire [fonts folder](fonts/) into Home Assistant’s `/config/esphome/` folder. For example, with the **Samba share** app you can open the shared `config` folder from your computer and copy both items into `esphome`. The font should end up at `/config/esphome/fonts/LiberationSans-Bold.ttf`.
3. In Device Builder, open **Secrets**. Add the keys below, replacing the example values with your own. If a key already exists, use its existing value or update it intentionally. Use a 2.4 GHz Wi-Fi network. The OTA password is a password you choose for future firmware updates.

   ```yaml
   wifi_ssid: "Your Wi-Fi network name"
   wifi_password: "Your Wi-Fi password"
   ota_password: "Choose a firmware update password"
   ```

4. Refresh Device Builder and open **Edit** on the Vozduhan card. At the top of the file, set `led_count` to `"2"` for this lid with two LEDs, or `"1"` for a single LED. The default is one LED. The optional `temperature_offset` adjusts the BME280 reading in °C and defaults to `"-2.0"`. Save any changes.
5. Plug the NodeMCU into the **computer running Home Assistant OS** using the USB data cable. On the Vozduhan card choose **Install**, select the USB option for the computer running Device Builder, and choose the board’s serial port. Wait for the upload to finish. If you cannot identify the port, unplug the board, check which entry disappears, then reconnect it.
6. After the board restarts, look for readings on the OLED. In Home Assistant, open **Settings → Devices & services** and configure the discovered ESPHome device. If discovery misses it, choose **Add integration → ESPHome** and enter `vozduhan.local` or the station’s IP address. For later updates, choose **Install → Wirelessly** while the station is online.

### Flash from Windows PowerShell

You can flash Vozduhan directly from a Windows PC. You need internet access for the first build, a NodeMCU v3 (ESP8266), a USB **data** cable and the password for your 2.4 GHz Wi-Fi network.

1. On the repository page, choose **Code → Download ZIP** and extract it. Open the extracted folder containing `vozduhan.yaml` and `fonts` in File Explorer. Type `powershell` in the address bar and press Enter. Run all the commands below in that window.

2. Install Python 3.11 for Windows if needed. You can run `winget install -e --id Python.Python.3.11` or use the [Python installer](https://www.python.org/downloads/windows/). After installation, reopen PowerShell in the project folder. Create a local environment and install the ESPHome version tested with this station:

   ```powershell
   py -3.11 -m venv .venv
   .\.venv\Scripts\python.exe -m pip install "esphome==2026.6.5"
   .\.venv\Scripts\esphome.exe version
   ```

3. In the same folder, create `secrets.yaml` with these three entries. Replace all example values with your own. If using Notepad, choose **Save as type → All files** so the filename ends in `.yaml`. Keep this file private and retain the OTA password for wireless updates.

   ```yaml
   wifi_ssid: "Your 2.4 GHz network name"
   wifi_password: "Your Wi-Fi password"
   ota_password: "Choose a firmware update password"
   ```

4. Connect the NodeMCU to your PC. Validate the configuration and list the available serial ports:

   ```powershell
   .\.venv\Scripts\esphome.exe config .\vozduhan.yaml
   .\.venv\Scripts\python.exe -m serial.tools.list_ports -v
   ```

   Look for the USB serial adapter and note its port, for example `COM5`. If several ports appear, compare the list with the board unplugged and plugged in. If no port appears, try another data cable and check **Device Manager → Ports (COM & LPT)**.

5. Replace `COM5` below with your board’s port. This command builds the firmware, writes it over USB and starts the log viewer. The first build also downloads the compiler.

   ```powershell
   .\.venv\Scripts\esphome.exe run .\vozduhan.yaml --device COM5
   ```

   Wait for the upload to finish and the board to restart. The OLED should begin showing readings. Press **Ctrl+C** to exit the log viewer. To view logs over Wi-Fi, use `.\.venv\Scripts\esphome.exe logs .\vozduhan.yaml --device vozduhan.local`.

6. For later updates, power the station and connect the PC to the same network. From the same folder, run:

   ```powershell
   .\.venv\Scripts\esphome.exe run .\vozduhan.yaml --device vozduhan.local
   ```

   If Windows cannot resolve `vozduhan.local`, substitute the station’s IP address from your router’s connected-device list.

[Official ESPHome installation guide](https://esphome.io/install/) · [Official command-line reference](https://esphome.io/guides/cli/)

## Reading the monitor

The screen shows CO₂ in ppm, PM2.5 in µg/m³, temperature, relative humidity and pressure in mmHg. A missing reading appears as `--` at startup or after 60 seconds without an update. The particle index in Home Assistant is an estimate based on the latest PM2.5 sample. In automatic mode the LED follows the worse of the CO₂ and particle levels. Blue means the station is waiting for data, unless an available sensor already calls for a warning.

## Home Assistant dashboard card

**[Try the interactive card](https://ddayb.github.io/Vozduhan/)** — switch languages, try different air conditions or toggle the indicator.

**Demo disclaimer.** Readings and history are simulated. Controls affect only the browser preview. Use your own station to assess actual air quality.

The large dial combines several readings into a comfort score. The PM2.5 tile shows the particle AQI separately. The card includes 24-hour trends, room conditions, LED controls and an SPS30 fan-cleaning button. To switch between the two languages, edit the card, open its visual editor, choose **English** or **Русский** under **Language / Язык**, then save. Each card has its own setting. Existing cards default to Russian. In YAML, set `language: en` or `language: ru`.

[Russian screenshot](images/home-assistant-card.png) · [English screenshot](images/home-assistant-card-en.png)

### Install the card

1. Add the station to Home Assistant using the ESPHome integration. Open **Settings → Devices & services → ESPHome**, select your Vozduhan device and check that its CO₂ and PM2.5 readings are updating.
2. Download [vozduhan-air-card.js](lovelace/vozduhan-air-card.js) using GitHub’s **Download raw file** button. Copy it to `/config/www/vozduhan-air-card/vozduhan-air-card.js` on your Home Assistant server. Create the folders if needed. If you have just created `www` for the first time, restart Home Assistant.
3. In your Home Assistant user profile, enable **Advanced mode**. As an administrator, open **Settings → Dashboards → ⋮ → Resources → Add resource**. Enter `/local/vozduhan-air-card/vozduhan-air-card.js?v=1.1.0`, select **JavaScript module**, save and refresh the browser. [Official resource setup guide](https://contributors.home-assistant.io/frontend/custom-ui/resources/)
   **Updating from 1.0.0?** Copy the new JavaScript file over the old one, edit the existing resource URL to end in `?v=1.1.0`, then reload the dashboard.

4. Open an editable dashboard, choose **Edit dashboard → Add card → Manual**, and paste the YAML below. Replace each example entity ID on the right with the ID from your station. Find it by opening the entity on the device page and selecting its settings. Keep the keys on the left as shown.

```yaml
type: custom:vozduhan-air-card
language: en
subtitle: Demo · Vozduhan
layout: full
show_controls: true
show_sparklines: true
show_advice: true
hours_to_show: 24
pressure_unit: mmHg
entities:
  co2: sensor.vozduhan_co2
  pm1: sensor.vozduhan_pm1_0
  pm25: sensor.vozduhan_pm2_5
  pm4: sensor.vozduhan_pm4_0
  pm10: sensor.vozduhan_pm10_0
  aqi: sensor.vozduhan_air_quality_index_aqi
  aqi_status: sensor.vozduhan_air_quality_status
  temperature: sensor.vozduhan_temperature
  humidity: sensor.vozduhan_humidity
  pressure: sensor.vozduhan_pressure
  status: binary_sensor.vozduhan_status
  led: light.vozduhan_aqi_led
  led_auto: switch.vozduhan_aqi_led_auto_color
  clean_fan: button.vozduhan_sps30_clean_fan
```

5. Save the card. Compare its CO₂ reading with the station’s entity in Home Assistant. If a tile is blank, check that entity ID and its current state. The trend lines fill as Home Assistant records history. If the editor reports “Custom element doesn't exist”, open the resource URL on your Home Assistant server to check that it serves the JavaScript file, then reload the dashboard.

The standalone card works with the default dashboard theme. For a full page with extra history graphs, diagnostics and calibration controls, see the [example dashboard view](lovelace/air-quality-view.yaml). That view also uses Bubble Card and references the Pi5 Bubble theme. Adapt its entity IDs and select a theme installed on your system.

## Model credits

The enclosure is a remix of Al-Hala’s Environment Monitor Housing, which credits earlier designs by and7ey and localhorst. Vozduhan changes the internal layout, board mounts and display lids to fit this sensor set. The enclosure is shared under CC BY-SA 4.0. [Original model](https://www.printables.com/model/1191088) · [Enclosure licence](https://creativecommons.org/licenses/by-sa/4.0/) · [Optional front-panel 5 mm LED holder](https://www.printables.com/model/625992-5mm-led-holder/files)
