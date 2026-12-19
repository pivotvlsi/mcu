# System Architecture: Arduino Simulator (Wokwi-Inspired)

## 1. Overview

This document defines the architecture for an MCU & circuit simulator inspired by **Wokwi** (visual, interactive electronics prototyping) with the deterministic testability goals of **Renode**.

**Reference**: This architecture models many patterns from Wokwi's public documentation and open-source components, adapted to our Sanskrit Devanagari codebase conventions.

**Initial Scope (MVP):**
- **MCU**: Arduino Uno (ATmega328P, simulated via an AVR8-compatible engine)
- **Components**: 1x Push Button (`बटनम्`), 1x LED (`दीपः`)
- **Subsystems**:
  1. **Backend Simulation Engine** (`यन्त्रम्` / Simulator Core)
  2. **Frontend GUI** (English user-facing web UI using custom elements)
  3. **Circuit Descriptor** (`परिपथवर्णनम्` / diagram.json-like circuit definition)

---

## 2. High-Level Architecture

```text
+---------------------------------------------+       WebSocket / JSON-RPC       +---------------------------------------------+
|              Frontend GUI                    | <------------------------------> |            Backend Engine                   |
|           (English UI Layer)                 |                                  |        (Simulation & Netlist)               |
|                                              |   User Events (Button Press,    |                                             |
| - परिपथदर्शनम् (Circuit Canvas)               |    Firmware Upload, Serial In)   | - यन्त्रम् (Simulator Controller)             |
|   Renders: Arduino, LED, Button, Wires       | -------------------------------> | - अङ्कगणकः (AVR CPU Emulator)               |
|                                              |                                  | - पिनजालम् (Pin & Wire Netlist)              |
| - यन्त्रसञ्चालनम् (Sim Controls)               |   State Updates (Pin States,     | - घटकाः (Component Models)                   |
|   Start/Stop/Step, Speed, Reset              |    LED brightness, Serial Out)   |   - दीपः (LED), बटनम् (Push Button)          |
|                                              | <------------------------------- | - क्रमसञ्चारः (Serial / UART)                 |
| - क्रमदर्शकम् (Serial Monitor)                |                                  | - कालचक्रम् (Virtual Clock & Timer Engine)    |
| - यन्त्रसूचकाः (Status Indicators)            |                                  | - यन्त्रप्रोग्रामः (Firmware Loader)            |
+---------------------------------------------+                                  +---------------------------------------------+
                                                                                           |
                                                                                  +--------v--------+
                                                                                  | परिपथवर्णनम्       |
                                                                                  | (Circuit JSON)   |
                                                                                  +-----------------+
```

---

## 3. Circuit Descriptor Format (`परिपथवर्णनम्`)

Modeled after Wokwi's `diagram.json`, the circuit is defined in a JSON file:

```json
{
  "संस्करणम्": 1,
  "भागाः": [
    {
      "नाम": "uno1",
      "प्रकारः": "arduino-uno",
      "स्थानम्": { "वामः": 100, "उपरि": 50 },
      "गुणाः": { "आवृत्तिः": "16m" }
    },
    {
      "नाम": "दीपः1",
      "प्रकारः": "led",
      "स्थानम्": { "वामः": 300, "उपरि": 100 },
      "गुणाः": { "वर्णः": "red", "गामा": "2.8" }
    },
    {
      "नाम": "बटनम्1",
      "प्रकारः": "pushbutton",
      "स्थानम्": { "वामः": 300, "उपरि": 200 },
      "गुणाः": { "वर्णः": "red", "प्रत्यावर्तनम्": "1" }
    }
  ],
  "सम्बन्धाः": [
    ["दीपः1:धनाग्रम्", "uno1:13", "green", []],
    ["दीपः1:ऋणाग्रम्", "uno1:GND.1", "black", []],
    ["बटनम्1:1.ल", "uno1:2", "blue", []],
    ["बटनम्1:2.ल", "uno1:GND.2", "black", []]
  ],
  "क्रमदर्शकम्": {
    "प्रदर्शनम्": "auto",
    "नवपङ्क्तिः": "lf"
  }
}
```

### 3.1 Field Mapping (Wokwi → Our Format)

| Wokwi `diagram.json` | Our `परिपथवर्णनम्` | Description |
|-----------------------|---------------------|-------------|
| `version`             | `संस्करणम्`         | Schema version (always 1) |
| `parts`               | `भागाः`             | Array of component instances |
| `parts[].id`          | `भागाः[].नाम`       | Unique part identifier |
| `parts[].type`        | `भागाः[].प्रकारः`    | Component type key |
| `parts[].left/top`    | `भागाः[].स्थानम्`    | Canvas position `{वामः, उपरि}` |
| `parts[].attrs`       | `भागाः[].गुणाः`      | Type-specific attributes |
| `connections`         | `सम्बन्धाः`          | Array of wire connections |
| `serialMonitor`       | `क्रमदर्शकम्`        | Serial monitor configuration |

### 3.2 Connection Format

Each connection is a 4-element array: `[source:pin, target:pin, wireColor, routingHints]`

- Pin references use `partId:pinName` format
- Wire routing hints (optional): `"v<px>"` vertical, `"h<px>"` horizontal, `"*"` splits source/target instructions

---

## 4. Core Backend Components (Sanskrit Devanagari Identifiers)

All code-level identifiers (classes, functions, variables) use Sanskrit Devanagari script.

### 4.1 `यन्त्रम्` — Simulator Controller

The top-level orchestrator. Responsibilities:
- Loads and validates `परिपथवर्णनम्` (circuit JSON)
- Instantiates `अङ्कगणकः` (CPU), `पिनजालम्` (netlist), and all `घटकाः` (components)
- Drives the simulation loop via `कालचक्रम्` (virtual clock)
- Emits state snapshots to the frontend over WebSocket
- Handles lifecycle: `आरम्भः()` (start), `विरामः()` (stop/pause), `एकपदम्()` (single-step), `पुनःस्थापनम्()` (reset)

```
यन्त्रम्
├── कालचक्रम् (Virtual Clock)
├── अङ्कगणकः (AVR CPU)
├── पिनजालम् (Netlist)
├── घटकाः[] (Components)
├── क्रमसञ्चारः (UART)
└── यन्त्रप्रोग्रामः (Firmware Loader)
```

### 4.2 `कालचक्रम्` — Virtual Clock & Timer Engine

Modeled after Wokwi's time API (`get_sim_nanos`, `timer_start`).

- **Virtual time**: Maintained in nanoseconds (`आभासीकालः`: `uint64`, nanoseconds since simulation start)
- **Timer scheduling**: Discrete event queue (`घटनापङ्क्तिः`), timers fire callbacks at scheduled virtual times
- **API**:
  - `वर्तमानकालः()` → `uint64` — current virtual time in nanoseconds (like `get_sim_nanos()`)
  - `समयकारः_आरम्भः(callback, microseconds, repeat)` — schedule a timer (like `timer_start()`)
  - `समयकारः_विरामः(timer_id)` — cancel a timer (like `timer_stop()`)
- **Synchronization**: MCU instruction cycles advance virtual time; component timers and pin-change events are interleaved with MCU steps in time order

### 4.3 `अङ्कगणकः` — AVR CPU Emulator

Emulates the ATmega328P instruction set. Reference: Wokwi uses **AVR8js** for Arduino Uno simulation.

- **Instruction execution**: Fetches opcodes from flash memory (`स्मृतिः`), decodes and executes AVR instructions
- **Registers**:
  - 32 general-purpose registers (`सामान्यनिबन्धकाः`: R0–R31)
  - Program Counter (`कार्यक्रमगणकः`)
  - Stack Pointer (`चितिसूचकः`)
  - Status Register SREG (`स्थितिनिबन्धकः`)
- **Memory spaces**:
  - Flash / Program Memory (`कार्यक्रमस्मृतिः`: 32 KB)
  - SRAM (`तात्कालिकस्मृतिः`: 2 KB)
  - EEPROM (`स्थायीस्मृतिः`: 1 KB)
  - I/O Registers (`निवेशनिर्गमनिबन्धकाः`: `PORTB`, `PORTC`, `PORTD`, `DDRB`, `DDRC`, `DDRD`, `PINB`, `PINC`, `PIND`)
- **GPIO Port Mapping** (ATmega328P):
  - `PORTB` / `DDRB` / `PINB` → D8–D13 (PB0–PB5)
  - `PORTC` / `DDRC` / `PINC` → A0–A5 (PC0–PC5)
  - `PORTD` / `DDRD` / `PIND` → D0–D7 (PD0–PD7)
- **Peripherals (simulated on-chip)**:
  - Timer0 (8-bit), Timer1 (16-bit), Timer2 (8-bit) — for PWM on pins 3, 5, 6, 9, 10, 11
  - USART0 — hardware serial (D0 RX, D1 TX)
  - SPI — master mode (D10 SS, D11 MOSI, D12 MISO, D13 SCK)
  - I2C/TWI — master mode (A4 SDA, A5 SCL)
  - External Interrupts: INT0 (D2), INT1 (D3)
  - ADC: 10-bit, channels A0–A5

### 4.4 `अर्डुइनो_फलकम्` — Arduino Uno Board Model

Represents the physical board, following Wokwi's `wokwi-arduino-uno` part definition.

- **Pins exposed to netlist**:
  - Digital: `D0`–`D13` (D0=RX, D1=TX)
  - Analog: `A0`–`A5`
  - Power: `5V`, `GND.1` (top header), `GND.2`, `GND.3` (bottom header), `VIN`
  - Not simulated (MVP): `3.3V`, `IOREF`, `AREF`, `RESET`
- **On-board LEDs**:
  - `L` — connected to D13 (`LED_BUILTIN`), user-controllable
  - `RX`, `TX` — flash on serial activity
  - `ON` — power indicator (always lit when simulation runs)
- **Attributes**:
  - `आवृत्तिः` (frequency): default `"16m"`, also `"8m"`, `"20m"`
- **Alternate pin functions**: Automatically resolved when firmware configures peripheral registers

### 4.5 `पिनजालम्` — Pin & Wire Netlist

Manages all electrical/logical connections between component pins.

- **Net resolution model**: Digital logic levels (not analog nodal solver for MVP)
- **Pin states** (`पिनस्थितिः`):
  - `उच्चः` (HIGH / 5V / logic 1)
  - `निम्नः` (LOW / 0V / logic 0)
  - `अनिश्चितः` (Floating / Hi-Z)
- **Pin modes** (`पिनविधिः`), mirroring Wokwi's GPIO API:
  - `निवेशः` (INPUT) — high-impedance
  - `निवेशः_ऊर्ध्वकर्षणम्` (INPUT_PULLUP) — internal pull-up, reads HIGH when undriven
  - `निर्गमः` (OUTPUT) — drives HIGH or LOW
  - `अनुरूपः` (ANALOG) — for ADC reads (future)
- **Wire** (`तारः`): Connects two pin endpoints; propagates state changes
- **Pin-change callbacks** (`पिन_परिवर्तनम्`): Event-driven, modeled after Wokwi's `pin_watch()` API
  - `पिन_निरीक्षणम्(pin, edge, callback)` — register a watch (RISING/FALLING/BOTH)
  - `पिन_निरीक्षण_विरामः(pin)` — stop watching
  - Only one watch per pin (matches Wokwi behavior)
- **Net propagation**: When a pin's output changes, all pins on the same net are updated and their watch callbacks fire

### 4.6 `दीपः` — LED Component Model

Modeled after Wokwi's `wokwi-led` part.

- **Pins**: `धनाग्रम्` (Anode / A), `ऋणाग्रम्` (Cathode / C)
- **Behavior**: Lights up when Anode is HIGH and Cathode is LOW (forward bias)
- **State**: `प्रज्वलितम्` (is_lit: boolean)
- **Attributes** (from circuit JSON `गुणाः`):
  - `वर्णः` (color): default `"red"` — sets the LED color in the GUI
  - `प्रकाशवर्णः` (lightColor): optional override for the glow color
  - `अभिलेखः` (label): optional text label
  - `गामा` (gamma): default `"2.8"` — gamma correction for PWM brightness perception; `"1.0"` disables
  - `फ्रेम_दरः` (fps): default `"80"` — brightness averaging frame rate
- **PWM Brightness** (future): When driven by a PWM pin, brightness is averaged over subframes (8 subframes per 1/fps period, ~100ms at default) to simulate perceived brightness with gamma correction

### 4.7 `बटनम्` — Push Button Component Model

Modeled after Wokwi's `wokwi-pushbutton` (12mm tactile momentary switch).

- **Pins**: `1.ल` (1.left), `1.द` (1.right), `2.ल` (2.left), `2.द` (2.right)
  - Contact 1 pins (`1.ल`, `1.द`) are always internally connected
  - Contact 2 pins (`2.ल`, `2.द`) are always internally connected
  - **Pressing** bridges contact 1 to contact 2
  - **Releasing** isolates contact 1 from contact 2
- **Typical wiring**: One contact to MCU pin (INPUT_PULLUP), other contact to GND. Pin reads LOW when pressed.
- **State**: `निपीडितम्` (is_pressed: boolean)
- **Events from GUI**:
  - `निपीडनम्` (press) → bridges contacts
  - `मुक्तिः` (release) → isolates contacts
- **Attributes** (from circuit JSON `गुणाः`):
  - `वर्णः` (color): default `"red"`
  - `अभिलेखः` (label): optional text
  - `कुञ्चिका` (key): keyboard shortcut for quick press (active during simulation)
  - `प्रत्यावर्तनम्` (bounce): default `"1"` (enabled) — simulates contact bounce (10–100 transitions over ~1ms); `"0"` disables
- **Bounce simulation**: When enabled, a press/release generates rapid HIGH/LOW transitions before settling, matching real switch behavior. Essential for testing debounce firmware logic.

### 4.8 `क्रमसञ्चारः` — Serial / UART Subsystem

Modeled after Wokwi's Serial Monitor and UART API.

- **Hardware UART**: Connected to MCU USART0 (D0 RX, D1 TX)
- **Baud rate**: Auto-detected from firmware's `Serial.begin(baud)` configuration of USART registers
- **Data flow**:
  - **MCU → GUI**: Bytes written to USART TX data register are buffered and sent to `क्रमदर्शकम्` (Serial Monitor) in the frontend
  - **GUI → MCU**: User input from the serial monitor is delivered to USART RX, readable via `Serial.read()`
- **Configuration** (from `क्रमदर्शकम्` section of circuit JSON):
  - `प्रदर्शनम्` (display): `"auto"` (default), `"always"`, `"never"`, `"plotter"`, `"terminal"`
  - `नवपङ्क्तिः` (newline): `"lf"` (default), `"cr"`, `"crlf"`, `"none"` — appended to user input
  - `संक्षिप्तम्` (collapse): `false` (default) — start collapsed
  - `पङ्क्तिअन्तपरिवर्तनम्` (convertEol): `false` (default) — only for terminal mode

### 4.9 `यन्त्रप्रोग्रामः` — Firmware Loader

Loads compiled firmware into the CPU's flash memory.

- **Supported formats** (MVP): `.hex` (Intel HEX), `.elf` (ELF with debug symbols)
- **Loading process**:
  1. User uploads firmware file via GUI or specifies path in config
  2. `यन्त्रप्रोग्रामः` parses the binary format
  3. Writes decoded bytes into `अङ्कगणकः.कार्यक्रमस्मृतिः` (CPU flash memory, 32 KB)
  4. Resets program counter to 0x0000 (reset vector)
- **No compilation**: The simulator does not compile sketches. Users must compile externally (Arduino IDE/CLI, PlatformIO) and upload the resulting `.hex`/`.elf`.
- **Config file** (`यन्त्रविन्यासः.toml`), modeled after Wokwi's `wokwi.toml`:
  ```toml
  [यन्त्रम्]
  संस्करणम् = 1
  यन्त्रप्रोग्रामः = "build/sketch.ino.hex"
  ```

---

## 5. Frontend Architecture

### 5.1 UI Component Model

Modeled after Wokwi's open-source **wokwi-elements** library (MIT-licensed lit-element web components).

- **Presentation only**: Frontend elements handle rendering and user interaction. Simulation logic lives entirely in the backend.
- **Custom HTML elements** (English tag names, Devanagari internal identifiers):
  - `<circuit-canvas>` — renders the circuit board, wires, and component positions from `परिपथवर्णनम्`
  - `<arduino-board>` — visual representation of Arduino Uno (pin headers, on-board LEDs)
  - `<led-element>` — LED with color, glow, brightness animation
  - `<pushbutton-element>` — clickable push button with press/release events, keyboard shortcut support
  - `<serial-monitor>` — text terminal for serial I/O
  - `<sim-controls>` — Start/Stop/Step/Reset/Speed controls

### 5.2 State Synchronization (Frontend ↔ Backend)

**Protocol**: WebSocket with JSON-RPC messages.

**Backend → Frontend (State Updates)**:
```json
{
  "jsonrpc": "2.0",
  "method": "स्थिति_अद्यतनम्",
  "params": {
    "कालः": 1500000000,
    "पिनाः": {
      "uno1:13": { "स्थितिः": "उच्चः", "विधिः": "निर्गमः" }
    },
    "घटकाः": {
      "दीपः1": { "प्रज्वलितम्": true, "दीप्तिः": 1.0 },
      "बटनम्1": { "निपीडितम्": false }
    },
    "सूचकदीपाः": {
      "L": true, "RX": false, "TX": true, "ON": true
    }
  }
}
```

**Frontend → Backend (User Events)**:
```json
{
  "jsonrpc": "2.0",
  "method": "बटन_निपीडनम्",
  "params": { "भागनाम": "बटनम्1", "क्रिया": "निपीडनम्" }
}
```

```json
{
  "jsonrpc": "2.0",
  "method": "यन्त्रप्रोग्रामः_स्थापनम्",
  "params": { "सञ्चिका": "sketch.hex", "आँकडाः": "<base64>" }
}
```

```json
{
  "jsonrpc": "2.0",
  "method": "यन्त्र_नियन्त्रणम्",
  "params": { "क्रिया": "आरम्भः" }
}
```

### 5.3 Event Types Summary

| Direction | Method | Description |
|-----------|--------|-------------|
| FE → BE | `यन्त्र_नियन्त्रणम्` | Start/Stop/Step/Reset simulation |
| FE → BE | `बटन_निपीडनम्` | Button press/release event |
| FE → BE | `यन्त्रप्रोग्रामः_स्थापनम्` | Upload firmware |
| FE → BE | `क्रम_निवेशः` | Serial monitor input from user |
| BE → FE | `स्थिति_अद्यतनम्` | Pin/component state snapshot |
| BE → FE | `क्रम_निर्गमः` | Serial output from MCU |
| BE → FE | `यन्त्र_स्थितिः` | Simulation lifecycle status |

---

## 6. Simulation Loop

### 6.1 Hybrid Tick + Event Model

```
┌─────────────────────────────────────────────────────┐
│                 यन्त्रम् Main Loop                    │
│                                                     │
│  while (चालितम् == true):                            │
│    1. अङ्कगणकः.एकपदम्()                              │
│       → Execute next AVR instruction                │
│       → Advance कालचक्रम् by instruction cycles      │
│       → If GPIO register written → पिनजालम् update   │
│                                                     │
│    2. कालचक्रम्.घटनाः_प्रक्रिया()                       │
│       → Fire any timers whose deadline ≤ now         │
│       → Process pin-change callbacks                │
│                                                     │
│    3. If pin state changed since last snapshot:      │
│       → Recompute component states (LED, etc.)      │
│       → Emit स्थिति_अद्यतनम् to frontend              │
│                                                     │
│    4. Check for incoming frontend events             │
│       → Button press → update पिनजालम्               │
│       → Serial input → write to USART RX            │
│       → Control commands → pause/resume/reset       │
└─────────────────────────────────────────────────────┘
```

### 6.2 Timing Model

- **MCU clock**: 16 MHz default → 1 instruction cycle = 62.5 ns
- **Virtual time unit**: Nanoseconds (`uint64`)
- **GUI update throttle**: State snapshots sent at most every ~12.5 ms (80 fps, matching LED fps default), not on every instruction cycle
- **Simulation speed**: Configurable multiplier (`गतिगुणकः`): 1x (real-time), faster, or single-step

---

## 7. Component Plugin Architecture (Future)

Modeled after Wokwi's Chips API for extensibility. Custom components can be added as plugins.

### 7.1 Component Interface (`घटक_अन्तरफलकम्`)

Every component must implement:

```
घटक_अन्तरफलकम् {
  आरम्भः(पिनजालम्, गुणाः)    // init: register pins, set modes, start timers
  पिन_परिवर्तनम्(pin, value)  // callback: a connected pin changed state
  स्थितिः() → Object          // return current state for GUI snapshot
  विनाशः()                    // cleanup
}
```

### 7.2 Component Definition Format (`घटकवर्णनम्.json`)

Modeled after Wokwi's `.chip.json`:

```json
{
  "नाम": "custom-sensor",
  "कर्ता": "author",
  "सूच्यः": ["VCC", "GND", "OUT", "IN"],
  "नियन्त्रणाः": [
    { "नाम": "threshold", "अभिलेखः": "Threshold", "प्रकारः": "range", "न्यूनतमम्": 0, "अधिकतमम्": 1023 }
  ]
}
```

---

## 8. Architecture Decisions (ADRs)

### ADR-001: Decoupled Backend and GUI
- **Decision**: Separate the simulation engine (backend) from the visual circuit/UI (frontend), communicating over a bidirectional message channel (WebSocket/JSON-RPC).
- **Rationale**: Allows deterministic, headless testing of firmware and peripherals without requiring a browser/GUI, while keeping the GUI responsive and purely English-facing. Matches Wokwi's separation between simulation core and wokwi-elements (presentation-only web components).

### ADR-002: Event-Driven + Tick-Based Hybrid Simulation
- **Decision**: Step the MCU on a fixed clock/tick (`कालचक्रम्`), but propagate GPIO and component state changes only when pin states change (`पिन_परिवर्तनम्`).
- **Rationale**: Avoids unnecessary GUI updates on every clock cycle while maintaining accurate timing for blinking LEDs and button debouncing. Mirrors Wokwi's approach where pin changes are event-driven callbacks (`pin_watch`) while the CPU runs on virtual time steps.

### ADR-003: Sanskrit Devanagari Code Identifiers, English UI & Docs
- **Decision**: All backend/frontend symbol names (variables, functions, classes) are written in Sanskrit Devanagari; all user-facing UI labels, controls, and documentation are in English.
- **Rationale**: Follows repository governance in `AGENTS.md`.

### ADR-004: diagram.json-Compatible Circuit Format
- **Decision**: Use a JSON circuit descriptor (`परिपथवर्णनम्`) structurally compatible with Wokwi's `diagram.json` (parts array + connections array + serial monitor config).
- **Rationale**: Familiar format for anyone coming from Wokwi. Enables potential import/export of Wokwi circuits. The `parts[].id:pinName` connection syntax is well-established.

### ADR-005: Digital Logic Netlist (No Analog Solver for MVP)
- **Decision**: The netlist (`पिनजालम्`) resolves digital logic levels only (HIGH/LOW/Floating) with pull-up/pull-down support. No analog nodal solver or current/voltage computation.
- **Rationale**: MVP scope covers LED (on/off) and push button (contact/open), which need only digital states. Analog can be layered on later.

### ADR-006: No In-Browser Compilation
- **Decision**: The simulator loads pre-compiled firmware (`.hex`/`.elf`) only. No Arduino sketch compilation.
- **Rationale**: Compilation requires a full toolchain (avr-gcc). Wokwi handles this server-side. For MVP, users compile externally and upload. Keeps the simulator focused on simulation.

### ADR-007: Presentation-Only Frontend Components
- **Decision**: Frontend UI elements are presentation-only (render state, capture events). All simulation logic runs in the backend.
- **Rationale**: Matches Wokwi's wokwi-elements philosophy. Enables headless testing, keeps the frontend thin, and avoids duplicating logic.

### ADR-008: Virtual Nanosecond Clock
- **Decision**: Virtual time is tracked in nanoseconds (`uint64`), with discrete event scheduling for timers.
- **Rationale**: Nanosecond resolution supports sub-microsecond timing needed for SPI/I2C protocols. Matches Wokwi's `get_sim_nanos()` and `timer_start_ns()` APIs.

### ADR-009: Contact Bounce Simulation
- **Decision**: The push button model simulates contact bounce by default (10–100 transitions over ~1ms), configurable via attribute.
- **Rationale**: Matches Wokwi's bounce behavior. Essential for testing firmware debounce algorithms, which is a core learning use case.

---

## 9. Data Flow Diagrams

### 9.1 Button Press → LED Toggle (Typical Firmware Flow)

```
User clicks button in GUI
  │
  ▼
Frontend sends: {"method": "बटन_निपीडनम्", "params": {"भागनाम": "बटनम्1", "क्रिया": "निपीडनम्"}}
  │
  ▼
यन्त्रम् receives event → बटनम्1.निपीडनम्()
  │
  ▼
पिनजालम्: Bridges बटनम्1 contacts → pin D2 net now connected to GND net
  │
  ▼
पिन_परिवर्तनम् callback fires for D2: उच्चः → निम्नः
  │
  ▼
अङ्कगणकः: INT0 (D2) interrupt fires (if enabled) or digitalRead(2) returns LOW
  │
  ▼
Firmware: digitalWrite(13, HIGH)
  │
  ▼
अङ्कगणकः: Writes PORTB bit 5 → GPIO register change detected
  │
  ▼
पिनजालम्: D13 state → उच्चः
  │
  ▼
दीपः1: Anode (D13) = उच्चः, Cathode (GND) = निम्नः → प्रज्वलितम् = true
  │
  ▼
यन्त्रम् emits स्थिति_अद्यतनम् → Frontend renders LED lit
```

### 9.2 Serial Output Flow

```
Firmware: Serial.println("Hello")
  │
  ▼
अङ्कगणकः: Writes bytes to USART TX data register (UDR0)
  │
  ▼
क्रमसञ्चारः: Buffers bytes, emits at baud-rate timing
  │
  ▼
यन्त्रम् sends: {"method": "क्रम_निर्गमः", "params": {"आँकडाः": "Hello\n"}}
  │
  ▼
Frontend: क्रमदर्शकम् (Serial Monitor) displays "Hello"
```

---

## 10. Technology Stack (Proposed — TBDs Pending)

| Layer | Technology | Status | Rationale |
|-------|-----------|--------|-----------|
| Backend language | TypeScript or Rust | **TBD-004** | TS aligns with avr8js; Rust for performance |
| AVR emulation | avr8js (wrap) or custom | **TBD-001** | avr8js is MIT, Wokwi-tested; custom = months of effort |
| Frontend framework | Vanilla JS + Custom Elements v1 (no framework) | Decided | Zero build step; native ES modules; Devanagari identifiers work natively in JS |
| Transport | Abstract `वाहकः` interface; MVP: WebSocket | Decided (GUI-ADR-006) | Abstract interface; WebSocket for MVP, Web Worker swappable later |
| Target platform | Web-only, desktop (Tauri), or both | **TBD-002** | Shapes transport and deployment |
| Circuit format | JSON | Decided | Compatible with Wokwi's diagram.json |
| Firmware format | Intel HEX parser | Decided | Standard Arduino output format |
| Build/bundle | None (plain HTML + ES modules) | Decided | No build step; serve statically; add bundler only if needed later |

---

## 11. Open Decisions (TBDs)

These decisions must be resolved before implementation begins. See `understandings.md §8` for full context.

| ID | Decision | Options | Impact | Dependencies |
|----|----------|---------|--------|-------------- |
| TBD-001 | AVR CPU engine | (a) Wrap avr8js, (b) Build from scratch, (c) Port avr8js to Rust | Timeline (weeks vs months), correctness risk, language choice | Blocks TBD-004 |
| TBD-002 | Target platform | (a) Web-only, (b) Desktop (Tauri), (c) Both | Deployment, file access, offline capability | Blocks TBD-003 |
| ~~TBD-003~~ | ~~Transport layer~~ | **Resolved**: (c) Abstract `वाहकः` interface, MVP uses WebSocket | See GUI-ADR-006 | Resolved |
| TBD-004 | Backend language | (a) TypeScript, (b) Rust, (c) Hybrid | Ecosystem, performance, avr8js compatibility | Depends on TBD-001 |
| TBD-005 | Resistor warnings | (a) Warn on LED without resistor, (b) Skip for MVP | Educational value vs simplicity | Independent |
| TBD-006 | Future compilation | (a) Never, (b) Server-side later | Post-MVP roadmap scope | Independent |

---

## 12. File Structure (Current)

```
mcu/
├── AGENTS.md                                ← Repository governance
├── top_architecture/
│   ├── top_level_architecture.md            ← This document (system-wide)
│   ├── understandings.md                    ← Domain context, Wokwi reference, feasibility
│   ├── top_arch_test_cases.md               ← System-level end-to-end test cases
│   ├── top_arch_flows.md                    ← System-level data flows
│   └── architecture.drawio                  ← Visual architecture diagram
├── gui_architecture/
│   ├── gui_architecture.md                  ← Frontend GUI architecture
│   ├── gui_test_cases.md                    ← GUI test cases
│   └── gui_flows.md                         ← GUI interaction flows
├── simulator_architecture/
│   ├── simulator_architecture.md            ← Backend simulator architecture
│   ├── simulator_test_cases.md              ← Simulator unit/integration test cases
│   └── simulator_flows.md                   ← Simulator internal flows
├── backend/                                 ← (future) Simulation engine source
├── frontend/                                ← (future) GUI source
├── shared/                                  ← (future) Protocol definitions
└── examples/                                ← (future) Example circuits + firmware
```
