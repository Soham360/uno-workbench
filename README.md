# Uno Workbench

A standalone 3D electronics workbench for experimenting with Arduino-style sketches. Open `index.html` in a modern browser. No installation, build step, network access, or external scripts are required.

- Start with **Run sketch** to blink the onboard and wired LEDs.
- Add an Uno R3, Nano, Mega 2560, Leonardo, ESP32 DevKit, or Raspberry Pi Pico with **Add board**. Select the board that runs the sketch beside the editor.
- Drag a component to move it in the plane. Drag the background or right-drag to orbit, scroll to zoom, and use **Top** to line up connections. Select a part and use **Rotate** or **Delete** to edit it.
- Use **Add wire** (W), then click two pins or breadboard holes. Hover over an endpoint to see its label. The breadboard has independent five-hole strips on each side of its center gap and four continuous rails.
- Select a resistor to change its resistance, a pushbutton to press or release it, or a potentiometer to adjust its wiper. Drag the part over free breadboard holes and release to plug in its leads. The preview marks each socket. Drag the part away to unplug it. A pushbutton has two permanently connected pins per side and bridges the two sides when pressed.
- Load example sketches from the editor. The pushbutton and potentiometer examples describe their wiring in comments.

## Simulation scope

The built-in interpreter supports a subset of Arduino-style C++ with functions, variables, arithmetic, conditionals, loops, GPIO, PWM duty, analog input, delays, and serial output. It runs one sketch at a time and uses simplified pin layouts, timing, and circuit behavior. It does not compile native board firmware, support Arduino libraries or peripherals such as Wi-Fi and I²C, or model reactive components and transients. The DC solver models resistor networks, 10 kΩ potentiometers, LEDs, switches, and pull-ups. PWM is represented as an average output voltage. For ESP32 and Pico, the runtime uses the same Arduino-style API as the AVR boards.
