# Project Understandings & Contexts

## 1. Domain Context

- **Goal**: Build an MCU & circuit simulator inspired by **Wokwi** (visual, interactive electronics prototyping) with the deterministic testability goals of **Renode**.
  - From **Wokwi**: Interactive visual circuit canvas, immediate feedback on components (LED lighting up, push button clicks), Arduino Uno pinout familiarity, `diagram.json` circuit descriptor format, presentation-only web components (wokwi-elements), Chips API extensibility model, virtual nanosecond clock, pin-watch event-driven callbacks, contact bounce simulation.
  - From **Renode**: Clean separation of CPU/MCU execution, peripheral/GPIO modeling, deterministic testability, headless simulation capability, reproducible firmware test runs.

- **Why not just use Wokwi or Renode?**
  - Wokwi is a closed-source hosted service — no self-hosted or offline option, no access to simulation internals for custom extensions.
  - Renode is a full system emulator targeting production firmware debugging — heavy, no visual circuit canvas, steep learning curve for beginners.
  - This project targets the middle: a lightweight, open, visual simulator with deterministic internals suitable for education, rapid prototyping, and automated firmware testing.

---

## 2. Wokwi Reference Understandings

These are observations from Wokwi's public documentation and open-source components that inform our architecture.

### 2.1 Wokwi's Simulation Engine
- Wokwi uses **AVR8js** (TypeScript, MIT license) to simulate the ATmega328P for Arduino Uno.
- The simulation core is **not open-source** — only the UI component library (wokwi-elements) is MIT-licensed.
- Custom chips are compiled to **WASM** and run in the browser alongside the simulation.
- Virtual time is tracked in **nanoseconds** via `get_sim_nanos()`.
- Pin changes are **event-driven** via `pin_watch()` callbacks (RISING/FALLING/BOTH edges), not polled.
- Timers use **discrete event scheduling** (`timer_start()` / `timer_start_ns()`).
- The electrical model is **digital logic only** (HIGH/LOW with pull-up/pull-down). Analog support is described as "very limited."

### 2.2 Wokwi's diagram.json Format
- Top-level: `version` (always 1), `parts[]`, `connections[]`, optional `serialMonitor`.
- Each part: `id` (unique string), `type` (e.g. `"wokwi-led"`), `left`/`top` (pixel position), `attrs` (type-specific), optional `rotate`, `hide`.
- Each connection: 4-element array `["partId:pin", "partId:pin", "wireColor", [routingHints]]`.
- Wire routing: `"v<px>"` vertical, `"h<px>"` horizontal, `"*"` splits source/target instructions.
- Only the **first** MCU part in `parts` runs firmware.
- The pseudo-part `$serialMonitor` is used for serial connections.

### 2.3 Wokwi's Component Definitions (from docs)

#### Arduino Uno (`wokwi-arduino-uno`)
- ATmega328P simulated with AVR8js.
- Digital pins: D0–D13. Analog: A0–A5. PWM: 3, 5, 6, 9, 10, 11.
- Power pins: GND.1 (top), GND.2, GND.3 (bottom), VIN, 5V. Not simulated: 3.3V, IOREF, AREF, RESET.
- Alternate functions: D0 RX, D1 TX (USART); D2 INT0, D3 INT1; D10 SS, D11 MOSI, D12 MISO, D13 SCLK (SPI); A4 SDA, A5 SCL (I2C).
- On-board LEDs: L (D13, user-controllable), RX, TX (serial activity), ON (power).
- Attribute: `frequency` default `"16m"`, also `"8m"`, `"20m"`.
- SPI and I2C are **master mode only**. Analog comparator not implemented.

#### LED (`wokwi-led`)
- Standard 5 mm LED. Pins: A (anode, +), C (cathode, -).
- Attributes: `color` (default `"red"`), `lightColor` (glow override), `label`, `gamma` (default `"2.8"`; `"1.0"` disables), `flip`, `fps` (default `"80"`).
- Gamma correction makes short PWM pulses visible. Brightness averaged over 8 subframes of 1/fps seconds (~100 ms at default).

#### Push Button (`wokwi-pushbutton`)
- 12 mm tactile momentary switch.
- Pins: 1.l, 1.r (contact 1, always connected), 2.l, 2.r (contact 2, always connected). Pressing bridges contact 1 to contact 2.
- Attributes: `color` (default `"red"`), `xray` (`"1"` shows internals), `label`, `key` (keyboard shortcut), `bounce` (default enabled, simulates 10–100 transitions over ~1 ms; `"0"` disables).
- Ctrl-click (Cmd-click on Mac) toggles sticky press.
- Automation: `pressed` attribute (int, 1 = press, 0 = release).

### 2.4 Wokwi's Chips API
- Custom chips defined in C/Rust/AssemblyScript compiled to WASM, plus a `.chip.json` descriptor.
- `.chip.json`: `name`, `author`, `pins[]` (numbered from 1; `""` = gap), optional `controls[]` (UI sliders), optional `display` (framebuffer).
- GPIO API: `pin_init(name, mode)`, `pin_mode()`, `pin_read()`, `pin_write()`, `pin_watch(config)` with edge + callback.
- Time API: `get_sim_nanos()`, `timer_init(config)` (only in `chip_init()`), `timer_start(micros, repeat)`, `timer_start_ns(nanos, repeat)`, `timer_stop()`.
- UART API: `uart_init(config)` with RX/TX pins, baud_rate, rx_data callback, write_done callback. `uart_write(buffer, count)`.
- I2C API: `i2c_init(config)` with address (7-bit; 0 = all), SDA/SCL pins, connect/read/write/disconnect callbacks.
- SPI API: `spi_init(config)` with SCK/MOSI/MISO pins, mode (0–3). No CS pin support — use `pin_watch` on CS. `spi_start(buffer, count)`, `spi_stop()`, done callback.
- Analog API: `pin_adc_read(pin)` reads voltage, `pin_dac_write(pin, voltage)`. Virtual ADC reference is 5V. Described as "very limited."

### 2.5 Wokwi's Firmware Loading (wokwi.toml)
- Project needs `wokwi.toml` + `diagram.json` at workspace root.
- `[wokwi]` section: `version = 1`, `firmware` (path to compiled binary), optional `elf`, `vcdFile`, `gdbServerPort`.
- Arduino Uno/Mega and ATtiny85 use `.hex` or `.elf`. ESP32 uses `.bin`/`.uf2`/`.elf`. Pico uses `.hex`/`.uf2`/`.elf`.
- **Wokwi does not compile** — users build externally and point `firmware` to the output.
- Other sections: `[[sdcard]]`, `[[chip]]` (custom WASM chips), `[[net.forward]]`, `[[mcu]]` (multi-MCU).

### 2.6 Wokwi-Elements (Open-Source UI Library)
- npm package: `@wokwi/elements`. MIT license.
- Built with **lit-element** (Web Components). Tooling: Rollup, TypeScript, Storybook.
- **Presentation only** — elements render hardware visuals but contain zero simulation logic.
- Custom HTML elements match `type` field in diagram.json (e.g., `<wokwi-led>`, `<wokwi-pushbutton>`).
- Each element exposes properties for state (e.g., LED brightness, button pressed) and attributes for configuration (color, label).

---

## 3. ATmega328P Hardware Understandings

### 3.1 Core Specifications
- **Architecture**: 8-bit AVR (modified Harvard — separate program and data buses)
- **Clock**: Up to 20 MHz; Arduino Uno runs at 16 MHz (62.5 ns per cycle)
- **Flash**: 32 KB (0.5 KB used by bootloader on real hardware; in simulation, full 32 KB available)
- **SRAM**: 2 KB (addresses 0x0100–0x08FF)
- **EEPROM**: 1 KB
- **I/O Registers**: 64 registers in I/O space (0x0020–0x005F), plus 160 extended I/O (0x0060–0x00FF)

### 3.2 Register File
- 32 general-purpose 8-bit registers: R0–R31
- R26:R27 = X pointer, R28:R29 = Y pointer, R30:R31 = Z pointer (16-bit indirect addressing)
- SREG (Status Register): C (Carry), Z (Zero), N (Negative), V (Overflow), S (Sign), H (Half-carry), T (Transfer), I (Global Interrupt Enable)
- SP (Stack Pointer): 16-bit, points into SRAM, grows downward
- PC (Program Counter): 14-bit (addresses 16-bit words in 32 KB flash)

### 3.3 GPIO Ports
| Port | DDR Register | PORT Register | PIN Register | Arduino Pins |
|------|-------------|---------------|--------------|-------------|
| B | DDRB (0x24) | PORTB (0x25) | PINB (0x23) | D8–D13 (PB0–PB5) |
| C | DDRC (0x27) | PORTC (0x28) | PINC (0x26) | A0–A5 (PC0–PC5) |
| D | DDRD (0x2A) | PORTD (0x2B) | PIND (0x29) | D0–D7 (PD0–PD7) |

- **DDRx**: Data Direction Register. Bit = 1 → OUTPUT, Bit = 0 → INPUT.
- **PORTx**: Output value (when OUTPUT) or pull-up enable (when INPUT). Writing 1 to INPUT pin enables internal pull-up.
- **PINx**: Read pin input value. Writing 1 to PINx toggles the corresponding PORTx bit (ATmega328P feature).

### 3.4 Timer/Counter Peripherals
| Timer | Size | Registers | PWM Pins | Modes |
|-------|------|-----------|----------|-------|
| Timer0 | 8-bit | TCCR0A, TCCR0B, TCNT0, OCR0A, OCR0B | D6 (OC0A), D5 (OC0B) | Normal, CTC, Fast PWM, Phase Correct PWM |
| Timer1 | 16-bit | TCCR1A, TCCR1B, TCCR1C, TCNT1, OCR1A, OCR1B, ICR1 | D9 (OC1A), D10 (OC1B) | Normal, CTC, Fast PWM, Phase Correct, Phase/Freq Correct |
| Timer2 | 8-bit | TCCR2A, TCCR2B, TCNT2, OCR2A, OCR2B | D11 (OC2A), D3 (OC2B) | Normal, CTC, Fast PWM, Phase Correct PWM |

- Prescaler options: 1, 8, 64, 256, 1024 (Timer0/1); 1, 8, 32, 64, 128, 256, 1024 (Timer2).
- PWM frequency at 16 MHz, prescaler 64, 8-bit: ~976 Hz (Fast PWM), ~490 Hz (Phase Correct).
- Arduino `analogWrite()` uses Timer0 (pins 5, 6), Timer1 (pins 9, 10), Timer2 (pins 3, 11).

### 3.5 USART0 (Serial)
- Registers: UDR0 (data), UCSR0A/B/C (control/status), UBRR0H/L (baud rate).
- Baud rate = `F_CPU / (16 * (UBRR0 + 1))` for normal mode.
- Arduino `Serial.begin(9600)` → UBRR0 = 103 at 16 MHz.
- Interrupts: USART_RX (receive complete), USART_UDRE (data register empty), USART_TX (transmit complete).

### 3.6 External Interrupts
- INT0 (D2, PD2): Trigger on low level, any change, falling edge, or rising edge (ISC01:ISC00 in EICRA).
- INT1 (D3, PD3): Same options (ISC11:ISC10 in EICRA).
- Pin Change Interrupts: PCINT0–PCINT23 covering all digital and analog pins (3 groups: PCIE0/1/2).

### 3.7 ADC (Analog-to-Digital Converter)
- 10-bit resolution, 6 channels (A0–A5 = ADC0–ADC5).
- Reference voltage: AVCC (5V default), internal 1.1V, or external AREF.
- Registers: ADMUX (channel + reference select), ADCSRA (control/status), ADC (result).
- Conversion takes 13 ADC clock cycles; ADC clock = F_CPU / prescaler (typically 125 kHz for 10-bit accuracy).

### 3.8 SPI (Serial Peripheral Interface)
- Master mode only (for MVP, matching Wokwi).
- Pins: D10 (SS), D11 (MOSI), D12 (MISO), D13 (SCK).
- Registers: SPCR (control), SPSR (status), SPDR (data).
- Clock modes 0–3 (CPOL, CPHA). Clock rate: F_CPU/2 to F_CPU/128.

### 3.9 I2C/TWI (Two-Wire Interface)
- Master mode only (for MVP, matching Wokwi).
- Pins: A4 (SDA), A5 (SCL).
- Registers: TWBR (bit rate), TWCR (control), TWSR (status), TWDR (data), TWAR (address).
- Standard mode (100 kHz) and Fast mode (400 kHz).

---

## 4. Component Understandings (MVP)

### 4.1 Arduino Uno Board (`अर्डुइनो_फलकम्`)
- Operates at 5V logic (`उच्चः` = 5V / 1, `निम्नः` = 0V / 0).
- Digital pins `D0`–`D13` can be configured as `INPUT`, `INPUT_PULLUP`, or `OUTPUT` via DDRx/PORTx registers.
- Analog pins `A0`–`A5` can also be used as digital I/O (D14–D19 internally).
- Built-in LED on `D13` (`LED_BUILTIN`) reflects the state of PORTB bit 5.
- RX/TX LEDs flash on USART0 activity (data written to / read from UDR0).
- Power-on LED (`ON`) is always lit during simulation.
- Pin `D13` also serves as SPI SCK — when SPI is active, the LED may flicker.

### 4.2 Push Button (`बटनम्`)
- 12mm tactile momentary switch with 4 pins (2 contacts, each with left and right terminals).
- Contact 1 (`1.ल`, `1.द`) and Contact 2 (`2.ल`, `2.द`) are internally bridged pairs.
- **Released (`मुक्तिः`)**: Contacts 1 and 2 are isolated (open circuit). If the MCU pin is `INPUT_PULLUP`, the internal pull-up drives it `HIGH` (`उच्चः`).
- **Pressed (`निपीडनम्`)**: Contacts 1 and 2 are bridged. If one side is GND, the MCU pin is pulled to `LOW` (`निम्नः`).
- **Contact bounce**: Real mechanical switches exhibit 10–100 rapid transitions over ~1 ms on press and release. This is critical for testing firmware debounce logic (e.g., `millis()` -based debounce, state machine debounce).
- **Keyboard shortcut** (`कुञ्चिका`): Allows mapping a keyboard key to press/release for rapid testing.

### 4.3 LED (`दीपः`)
- Polarized component: Anode (`धनाग्रम्`, +) and Cathode (`ऋणाग्रम्`, -).
- **Forward bias** (lit): Anode = `उच्चः` (HIGH), Cathode = `निम्नः` (LOW) → `प्रज्वलितम् = true`.
- **Off**: Any other combination → `प्रज्वलितम् = false`.
- **No current-limiting resistor simulation** in MVP (digital model only). In real circuits, a 220Ω–1kΩ resistor is required; this is a visual/educational simplification.
- **PWM brightness** (future): When driven by a PWM-capable pin (Timer output), the LED's perceived brightness is computed using gamma correction (`गामा = 2.8` by default). Brightness is averaged over 8 subframes per 1/fps period.
- **Color rendering**: The `वर्णः` attribute sets the visual color. The `प्रकाशवर्णः` attribute overrides the glow color if needed.

---

## 5. Netlist Resolution Understanding

### 5.1 Digital Net Model
- Each wire connects exactly two pin endpoints. Multiple wires can connect to the same pin, forming a **net** (all pins on the net share the same resolved state).
- Resolution priority (highest wins):
  1. **OUTPUT driving HIGH** → net = `उच्चः`
  2. **OUTPUT driving LOW** or **GND power pin** → net = `निम्नः`
  3. **5V power pin** → net = `उच्चः`
  4. **INPUT_PULLUP** (no stronger driver) → net = `उच्चः` (weak)
  5. **INPUT** (no driver) → net = `अनिश्चितः` (Floating)
- **Conflict**: Two OUTPUTs driving opposite values on the same net is undefined behavior (short circuit). In MVP, log a warning; in real hardware this damages chips.

### 5.2 Event-Driven Propagation
- Pin state changes propagate **immediately** through the net (zero propagation delay for digital model).
- Components register `पिन_निरीक्षणम्` (pin watch) callbacks for RISING, FALLING, or BOTH edges.
- Callbacks fire synchronously during the simulation step that caused the change.
- Only one watch per pin (matches Wokwi's `pin_watch` behavior).

---

## 6. Intel HEX Format Understanding

The `.hex` file is the primary firmware upload format for Arduino Uno.

### 6.1 Record Format
Each line: `:LLAAAATT[DD...]CC`
- `:` — start code
- `LL` — byte count (data bytes in this record)
- `AAAA` — 16-bit address (byte address in flash)
- `TT` — record type: `00` = Data, `01` = EOF, `02` = Extended Segment Address, `03` = Start Segment, `04` = Extended Linear Address, `05` = Start Linear Address
- `DD...` — data bytes
- `CC` — two's complement checksum (sum of all bytes including checksum = 0x00)

### 6.2 Loading into Simulation
- Parse each `00` (Data) record: write `DD` bytes to flash at address `AAAA`.
- `01` (EOF) record signals end of file.
- Arduino Uno uses only `00` and `01` records (flash ≤ 32 KB, no extended addressing needed).
- After loading, reset PC to `0x0000` (reset vector).

---

## 7. Communication Protocol Understanding

### 7.1 JSON-RPC 2.0
- Chosen for structured, bidirectional messaging between frontend and backend.
- Each message: `{"jsonrpc": "2.0", "method": "...", "params": {...}}` (notification, no response expected) or with `"id"` for request/response.
- State updates (`स्थिति_अद्यतनम्`) are **notifications** (no response needed) — fire-and-forget for performance.
- Control commands (`यन्त्र_नियन्त्रणम्`) are **requests** (with `id`) — the backend confirms the action.

### 7.2 Transport Options (TBD)
> **Open Decision**: The transport layer is not yet finalized. Options under consideration:
> - **Web Worker + `postMessage`**: For browser-only deployment, simulation runs in a Web Worker.
> - **WebSocket**: For client-server deployment, simulation runs in a separate process.
> - **Abstract transport interface**: Defines a common API that works over both. This is the approach documented in the architecture but needs a final decision.

---

## 8. Open Decisions & TBDs

| ID | Decision | Options | Impact |
|----|----------|---------|--------|
| TBD-001 | AVR CPU engine | Use avr8js (wrap), build from scratch, or port to Rust | Determines backend language, effort, and timeline |
| TBD-002 | Target platform | Web-only, desktop (Tauri), or both | Shapes transport, build, and deployment |
| TBD-003 | Transport layer | Web Worker, WebSocket, or abstract interface | Affects architecture coupling and testability |
| TBD-004 | Backend language | TypeScript, Rust, or hybrid | Ecosystem, performance, and avr8js compatibility |
| TBD-005 | Current-limiting resistor | Simulate or skip for MVP | Affects whether circuits without resistors show warnings |
| TBD-006 | Firmware compilation | Never, or add server-side compilation later | Scope of post-MVP roadmap |

---

## 9. Feasibility Assessment

### 9.1 What is Feasible for MVP
- **Digital netlist** (HIGH/LOW/Floating with pull-ups): Simple state resolution, no complex math. ✅
- **LED on/off model**: Trivial forward-bias check. ✅
- **Push button with bounce**: Timer-scheduled transitions on the event queue. ✅
- **Circuit JSON parsing**: Standard JSON with known schema. ✅
- **Intel HEX parsing**: Well-documented, simple text format. ✅
- **WebSocket/JSON-RPC protocol**: Standard, well-supported in all languages. ✅
- **Frontend web components**: Lit/Web Components are lightweight and well-documented. ✅
- **Serial monitor**: USART TX/RX bridged to a text terminal. ✅

### 9.2 What is Hard
- **AVR CPU emulation** (if building from scratch): 130+ instructions, 3 timers with multiple modes, USART, SPI, I2C, ADC, interrupt controller with priority. This is **months of work** for correctness. Using avr8js (MIT) reduces this to integration effort. ⚠️
- **PWM brightness with gamma correction**: Requires subframe averaging synchronized with virtual time. Medium complexity, can be deferred post-MVP. ⚠️
- **Full timer peripheral emulation**: Timer0/1/2 have multiple modes (Normal, CTC, Fast PWM, Phase Correct PWM, Phase & Frequency Correct). Each mode has different TOP values, compare match behavior, and overflow timing. Even avr8js has edge cases here. ⚠️

### 9.3 What is Out of Scope
- Analog nodal solver / current simulation ❌ (MVP)
- In-browser sketch compilation ❌
- Multi-MCU simulation ❌ (MVP)
- WiFi / network simulation ❌ (MVP)
- GDB debugging ❌ (MVP)
- Logic analyzer ❌ (MVP)
- SD card simulation ❌ (MVP)
