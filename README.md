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
- Select a resistor to edit its resistance, a pushbutton to press it, or a potentiometer to move the wiper.
- **Run sketch** starts the included Uno R3 Blink circuit. Load an example from the editor after choosing the target board. For the two Espressif boards, the Blink and Pushbutton examples use an external LED on GPIO 4.

## Simulation scope

The interpreter runs a subset of Arduino-style C++ on one target at a time. It supports basic GPIO, PWM duty, analog reads, delays, and serial output with simplified electrical behavior and timing. The Wi-Fi modules, addressable LEDs, Uno R4 WiFi LED matrix, and extra peripheral connectors appear in the models. Native firmware, Wi-Fi, I²C, SPI, and board-specific driver libraries are outside the simulation.
