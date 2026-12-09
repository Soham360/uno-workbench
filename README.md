# Uno Workbench

Uno Workbench is a static 3D electronics simulator for Arduino-style sketches. Open `index.html` with `boards.js` beside it, or use [the GitHub Pages site](https://soham360.github.io/uno-workbench/).

## Boards

| Family | Models |
| --- | --- |
| Arduino | Uno R3 (DIP), Uno R4 Minima, Uno R4 WiFi, Mega 2560 Rev3, Leonardo, Nano, Nano Every, Micro |
| Raspberry Pi | Pico, Pico W |
| Espressif | ESP32-DevKitC V4 (ESP32-WROOM-32), ESP32-S3-DevKitC-1 v1.1 (ESP32-S3-WROOM-1 N8) |

The 3D models use the published PCB footprints and header layouts, with simplified geometry for the connectors and surface components. Board dimensions, port labels, and component placement are based on [Arduino's hardware documentation](https://docs.arduino.cc/hardware/), the [Raspberry Pi Pico-series documentation](https://www.raspberrypi.com/documentation/microcontrollers/pico-series.html), and Espressif's [ESP32-DevKitC V4](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-devkitc/user_guide.html) and [ESP32-S3-DevKitC-1 v1.1](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide_v1.1.html) guides.

## Controls

- Use **Add board** to place a board and **Sketch target** beside the editor to choose which board runs your sketch.
- Drag a part to move it. Drag the background to orbit, Shift-drag to pan, and scroll to zoom. Use **Top** to line up connections. Select a part to rotate, delete, or inspect it.
- Use **Add wire** (W), then click two pins or breadboard holes. Hover to identify a pin. Terminals with the same signal on one board share an electrical connection.
- Drag a component over free breadboard sockets and release when its leads are highlighted. The model connects each five-hole terminal strip internally, isolates the two sides of the center trench, and has four independent continuous power rails. Drag the part out to unplug it. The four-pin pushbutton connects its two pins on each side permanently and joins both sides when pressed.
- Select a resistor to edit its resistance, a pushbutton to press it, or a potentiometer to move the wiper.
- **Run sketch** starts the included Uno R3 Blink circuit. Load an example from the editor after choosing the target board. For the two Espressif boards, the Blink and Pushbutton examples use an external LED on GPIO 4.

## Simulation scope

The interpreter runs a subset of Arduino-style C++ on one target at a time. It supports basic GPIO, PWM duty, analog reads, delays, and serial output with simplified timing. The DC solver models resistor networks, 10 kΩ potentiometers, LEDs, pushbuttons and pull-ups. PWM is simulated as an average output voltage. The Wi-Fi modules, addressable LEDs, Uno R4 WiFi LED matrix, and extra peripheral connectors appear in the models. Native firmware, Wi-Fi, I²C, SPI, and board-specific driver libraries are outside the simulation.


## CAD references

These are references for future mesh work. The simulator currently uses procedural geometry.

| Part | Source |
| --- | --- |
| Uno R3 | User-supplied SolidWorks STEP assembly |
| Leonardo with headers | [Arduino catalog on TraceParts](https://www.traceparts.com/en/product/arduino-arduino-leonardo-with-headers?CatalogPath=ARDUINO_402646572%3AARDUINO.010&Product=90-09082024-050544) |
| Nano and Mega 2560 Rev3 | [Nano A000005](https://www.snapeda.com/parts/ARDUINO%20NANO%20A000005/Arduino/view-part/) and [Mega A000067](https://www.snapeda.com/parts/A000067/Arduino/view-part/) |
| Pico and Pico W | [Raspberry Pi technical documentation](https://www.raspberrypi.com/documentation/microcontrollers/pico-series.html) |
| ESP32-DevKitC V4 | [CC0 STEP model on Innerscene](https://www.innerscene.com/tools/library/3d-parts/esp32-devkitc-v4-layout-1ab70892) |
| Through-hole LED, resistor, tactile switch, and potentiometer | [KiCad 3D package library](https://kicad.github.io/packages3d/) |
| Solderless breadboard layout | [BusBoard BB400 mechanical reference](https://www.busboard.com/BB400) |
