# Backend & Simulation Engine Architecture

> **Governance**: All architecture and design documentation is written in **English**. All internal JavaScript variable, function, class, and module identifiers follow the repository rule in [AGENTS.md](../../AGENTS.md) and are written in **Sanskrit Devanagari script**.

---

## 1. Overview

This document defines the architecture of the browser-based **ATmega328P (Arduino Uno) Simulation Engine** that executes locally compiled Intel `.hex` firmware inside a dedicated **Web Worker** and drives the interactive Circuit, Firmware, and Debug views in [mcu_gui.js](../../scripts/gui/mcu_gui.js).

### Scope of Phase 1
- **Firmware Input**: User compiles C/C++ locally (e.g., via `avr-gcc` / `arduino-cli`) to standard Intel `.hex` and loads it into the browser.
- **Execution Model**: Dedicated **Web Worker** (`सिमुलेशन_कर्मकरः`) running the ATmega328P CPU core and peripherals off the main UI thread.
- **Circuit Model**: **Fully digital** logic netlist (`HIGH`, `LOW`, `FLOATING`).
- **Active Output Component**: **LED** only (illuminates when Anode `A` is `HIGH` and Cathode `K` is `LOW`).

---

## 2. System Architecture

```mermaid
flowchart TD
    UI["Main Thread: GUI (mcu_gui.js)"]
    FW["Firmware Tab (.hex Upload / Load)"]
    DBG["Debug Tab (R0-R31, PC, SP, SREG, GPIO)"]
    CANVAS["Circuit Canvas (Arduino Uno, Wires, Labels, LED, VCC, GND)"]
    NET["Digital Netlist Solver (परिपथ_जालकम्)"]

    subgraph WORKER["Web Worker (सिमुलेशन_कर्मकरः)"]
        HEX["Intel HEX Loader (हेक्स_भारकः)"]
        CPU["ATmega328P CPU Core (केन्द्रीय_संसाधकः)"]
        IO["Memory & I/O Hooks (स्मृति_प्रबन्धकः)"]
        GPIO["GPIO Controller: PORTB/C/D (पोर्ट_नियन्त्रकः)"]
        TMR["Timer0: millis / delay (कालगणकः)"]
    end

    FW -->|"postMessage: LOAD_HEX"| HEX
    HEX -->|"32KB Flash (Uint16Array)"| CPU
    CPU <--> IO
    IO <--> GPIO
    IO <--> TMR
    GPIO -->|"postMessage: GPIO_CHANGE"| NET
    CPU -->|"postMessage: STATE_UPDATE"| DBG
    NET -->|"LED ON / OFF state"| CANVAS
    UI <-->|"START / PAUSE / STEP / RESET / SPEED"| WORKER
```

---

## 3. Architecture Decision Records (ADRs)

### SIM-ADR-001: From-Scratch Local C++ Compiler (Embedded C → AVR ASM → Intel `.hex`)
- **Decision**: We will build our own **Embedded C → AVR Assembly → Binary / Intel `.hex` compiler from scratch in C++** (local CLI tool, with a future path to WebAssembly). The browser accepts the generated Intel `.hex` files directly and parses them via `हेक्स_भारकः`.
- **Rationale**: Full control over the compilation pipeline, zero external `avr-gcc` dependency, ability to emit C-line ↔ `PC` debug maps natively, and validated incrementally against the 220 open-source testcases in `tests/compiler/c-testsuite/`.
- **C++ Compiler Pipeline**:
  1. **Preprocessor** (`#define`, `#include`, comments)
  2. **Lexer & Recursive-Descent Parser** → AST
  3. **Semantic Analyzer & IR** (type checking, constant folding, register allocation for `R0–R31`)
  4. **AVR Code Generator** → ATmega328P Assembly
  5. **Two-Pass AVR Assembler** → 16-bit/32-bit little-endian machine code + Intel `.hex` formatter (`:LLAAAATT[DD...]CC` + `:00000001FF`)
- **Browser HEX Parser Requirements (`हेक्स_भारकः`)**:
  - Parse standard Intel HEX records (`:LLAAAATT[DD...]CC`).
  - Validate per-line two's-complement checksums and reject malformed records with a clear English error message.
  - Support record types `00` (Data), `01` (End of File), `02` (Extended Segment Address), and `04` (Extended Linear Address).
  - Load decoded bytes into a `Uint8Array(32768)` (32 KB ATmega328P flash) and expose as `Uint16Array` (little-endian 16-bit AVR instruction words).

### SIM-ADR-002: Web Worker Execution Model (`सिमुलेशन_कर्मकरः`)
- **Decision**: Execute the CPU instruction loop inside a dedicated **Web Worker** (`scripts/sim/sim_worker.js`).
- **Rationale**: Keeps the Circuit Canvas, pan/zoom, and Debug UI completely responsive even when executing at high cycle rates (up to 16 MHz scaled by the speed selector).
- **Batching & Speed Control**:
  - The worker executes instruction batches on a fixed tick interval (e.g., every 16 ms) scaled by the user's speed multiplier (`0.25x`, `0.5x`, `1x`, `2x`).
  - `STEP` executes exactly one AVR instruction (`एकपदम्()`) and immediately posts a `STATE_UPDATE`.
  - `STATE_UPDATE` snapshots are throttled to ~30–60 Hz during continuous `START` execution to avoid flooding the main thread.

### SIM-ADR-003: ATmega328P CPU Core (`केन्द्रीय_संसाधकः`) & Peripherals
- **Decision**: Implement a clean-room ATmega328P instruction set simulator in ES modules with memory-mapped I/O hooks.
- **CPU State**:
  - `प्रोग्राम_स्मृतिः`: `Uint16Array(16384)` (32 KB Flash)
  - `दत्तांश_स्मृतिः`: `Uint8Array(2304)` covering:
    - `0x0000–0x001F`: General-purpose registers `R0–R31`
    - `0x0020–0x005F`: Standard I/O registers (`DDRB/C/D`, `PORTB/C/D`, `PINB/C/D`, `SREG`, `SPL`, `SPH`, `TCCR0A/B`, `TCNT0`, `OCR0A/B`)
    - `0x0060–0x00FF`: Extended I/O registers (`TIMSK0`, `TIFR0`, etc.)
    - `0x0100–0x08FF`: 2 KB Internal SRAM
  - `कार्यक्रम_गणकः` (`PC`), `चक्र_गणना` (`cycles`), `विरामबिन्दवः` (Set of breakpoint PC addresses).
- **Phase 1 Peripherals**:
  - **`पोर्ट_नियन्त्रकः` (GPIO)**: Hooks `DDRB` (`0x24`), `PORTB` (`0x25`), `PINB` (`0x23`), `DDRC` (`0x27`), `PORTC` (`0x28`), `PINC` (`0x26`), `DDRD` (`0x2A`), `PORTD` (`0x2B`), `PIND` (`0x29`). Maps bits to Arduino Uno pins `D0–D13` and `A0–A5`.
  - **`कालगणकः` (Timer0)**: Drives `TCNT0` and `TOV0` overflow interrupt (`0x0020` vector) so standard Arduino `delay()` and `millis()` loops work out of the box.

### SIM-ADR-004: Fully Digital Netlist & Phase 1 LED Solver (`परिपथ_जालकम्`)
- **Decision**: Evaluate the circuit on the main thread using a **fully digital** netlist built from the current canvas schematic (`.ped` representation).
- **Net Extraction**:
  - Connected graph (Union-Find / Disjoint Set) over:
    1. Component pins (`data-pin` coordinates)
    2. Committed orthogonal wires (`#wire-layer polyline`) and T-junction solder dots
    3. Wires sharing the same **case-sensitive** wire label (virtual net connection)
- **Digital Logic Levels**:
  - `HIGH` (1): Driven by Voltage Source `+` terminal (when voltage > 0) or an Arduino GPIO pin configured as `OUTPUT` (`DDRx` bit = 1) with `PORTx` bit = 1.
  - `LOW` (0): Driven by `GND` symbol, Voltage Source `−` terminal, or an Arduino GPIO pin configured as `OUTPUT` with `PORTx` bit = 0.
  - `FLOATING` (`Z`): Undriven net (or GPIO configured as `INPUT` without pull-up).
- **Phase 1 LED Rule**:
  - An LED component (`data-type="led"`) illuminates (`.प्रकाशित`) if and only if:
    - Net(`A`) === `HIGH` **and** Net(`K`) === `LOW`.
  - Otherwise, the LED is OFF.

### SIM-ADR-005: Multi-Board Instance Isolation
- **Decision**: Maintain a map of `केन्द्रीय_संसाधकः` instances keyed by Arduino Uno component ID (`boardId`, e.g., `UNO_1`, `UNO_2`) inside the Web Worker.
- **Rationale**: Matches the existing Board Selector in the Firmware and Debug tabs so multiple Arduino Uno boards on the same canvas can run independent `.hex` firmwares simultaneously.

### SIM-ADR-006: Debug Architecture
- **Execution Control**: Non-blocking `START`, `PAUSE`, `STEP` (1 AVR instruction via `एकपदम्()`), and `RESET` commands over the Web Worker channel.
- **Breakpoints (`विरामबिन्दवः`)**: Per-board `Set` of Flash `PC` addresses checked before each instruction; hitting a breakpoint pauses execution and emits `BREAKPOINT_HIT`. Because we control the C++ compiler, it can also emit a C-line ↔ `PC` map for source-level breakpoints.
- **Live State Snapshots (`STATE_UPDATE`)**: Streams `pc`, `sp`, `sreg` (`I T H S V N Z C`), `cycles`, `R0–R31`, and GPIO port registers (`DDRx`/`PORTx`/`PINx`) at ~30 Hz while running and immediately on `STEP`/`PAUSE`/`BREAKPOINT_HIT`.
- **Event Log**: Every `GPIO_CHANGE` updates the Circuit canvas LED and appends a cycle-stamped entry to the Debug tab event log.

---

## 4. Worker Message Protocol

```mermaid
sequenceDiagram
    participant Main as Main Thread (mcu_gui.js)
    participant Worker as Web Worker (sim_worker.js)

    Main->>Worker: { type: "LOAD_HEX", boardId, hexText }
    Worker-->>Main: { type: "HEX_LOADED", boardId, byteCount, ok, error }

    Main->>Worker: { type: "START", speed }
    loop Every 16ms frame
        Worker-->>Main: { type: "GPIO_CHANGE", boardId, pins: { D13: 1, ... } }
        Worker-->>Main: { type: "STATE_UPDATE", boardId, pc, sp, sreg, cycles, regs }
    end

    Main->>Worker: { type: "PAUSE" }
    Main->>Worker: { type: "STEP", boardId }
    Worker-->>Main: { type: "STATE_UPDATE", ... }
    Main->>Worker: { type: "RESET", boardId }
```

| Direction | Message `type` | Payload | Purpose |
| :--- | :--- | :--- | :--- |
| Main → Worker | `LOAD_HEX` | `{ boardId, hexText }` | Parse `.hex` and load into board's Flash |
| Main → Worker | `START` | `{ speed }` | Begin continuous cycle execution |
| Main → Worker | `PAUSE` | `{}` | Pause execution |
| Main → Worker | `STEP` | `{ boardId }` | Execute 1 instruction on `boardId` |
| Main → Worker | `RESET` | `{ boardId }` | Reset CPU, SRAM, and peripherals |
| Main → Worker | `SET_SPEED` | `{ speed }` | Update simulation speed multiplier |
| Main → Worker | `SET_BREAKPOINT` | `{ boardId, pc, enabled }` | Toggle PC breakpoint |
| Worker → Main | `HEX_LOADED` | `{ boardId, byteCount, ok, error }` | Confirm flash load or report checksum error |
| Worker → Main | `GPIO_CHANGE` | `{ boardId, pins }` | Notify changed digital pin states (`HIGH`/`LOW`/`Z`) |
| Worker → Main | `STATE_UPDATE` | `{ boardId, pc, sp, sreg, cycles, regs }` | Update Debug tab registers & status bar |
| Worker → Main | `BREAKPOINT_HIT` | `{ boardId, pc }` | Notify UI that execution paused at breakpoint |

---

## 5. Planned Module Layout (`scripts/sim/`)

| File | Primary Class / Exports (Devanagari) | Responsibility |
| :--- | :--- | :--- |
| `scripts/sim/hex_loader.js` | `हेक्स_भारकः` | Intel `.hex` parser & checksum validator |
| `scripts/sim/avr_cpu.js` | `केन्द्रीय_संसाधकः` | ATmega328P instruction decoder, ALU, memory map |
| `scripts/sim/avr_peripherals.js` | `पोर्ट_नियन्त्रकः`, `कालगणकः` | `PORTB/C/D` GPIO & `Timer0` |
| `scripts/sim/sim_worker.js` | `सिमुलेशन_कर्मकरः` | Web Worker entry point & message loop |
| `scripts/sim/netlist_solver.js` | `परिपथ_जालकम्` | Digital netlist extraction & Phase 1 LED evaluation |

---

## 6. Phased Implementation Roadmap

- **Phase 1 (Current Target)**:
  - `हेक्स_भारकः` (Intel HEX parser)
  - `केन्द्रीय_संसाधकः` (ATmega328P core instructions)
  - `पोर्ट_नियन्त्रकः` (GPIO `PORTB/C/D`) + `कालगणकः` (`Timer0`)
  - `सिमुलेशन_कर्मकरः` (Web Worker + `START`/`PAUSE`/`STEP`/`RESET`/`SPEED`)
  - `परिपथ_जालकम्` (Fully digital netlist + LED glow on `A=HIGH, K=LOW`)
  - Wire Debug Tab (`R0–R31`, `PC`, `SP`, `SREG`, GPIO states) to live `STATE_UPDATE` messages
- **Phase 2 (Future)**:
  - Push Button digital input (`PINx` updates + pin-change interrupts)
  - USART Serial Monitor, ADC, PWM LED brightness

---

## 7. User Prompts Log

| # | Date / Time | User Prompt (Verbatim) | Resulting Architecture Decision |
| :---: | :--- | :--- | :--- |
| 1 | 2026-12-20 07:46 | `now coding part. tell me how wokwi loaded hex in browser and how it ran?` | Explained Wokwi / `avr8js` HEX loading, Flash `Uint16Array`, `CPU` execution loop, and `AVRIOPort` UI hooks. |
| 2 | 2026-12-20 07:46 | `discuss the arch first.` | Proposed modular browser simulator architecture and key design decisions. |
| 3 | 2026-12-20 07:50 | `I will do the hex in c++ locally. Execute in worker mode. fully digital. First phase only LED. Create new folder backend_arch and update backend_arch.md there` | Created `docs/backend_arch/backend_arch.md` with `SIM-ADR-001`–`005` (local C++ `.hex`, Web Worker, fully digital netlist, Phase 1 LED). |
| 4 | 2026-12-20 09:22 | `ok, for C compiler download these tescases` | Downloaded 220 `c-testsuite` C compiler testcases into `tests/compiler/c-testsuite/`. |
| 5 | 2026-12-20 09:24 | `can we use these simulators/compilers itself?` | Discussed using `avr-gcc` / `avr8js` directly vs. building from scratch. |
| 6 | 2026-12-20 09:26 | `ok, how debug is designed?` | Documented Debug architecture (`SIM-ADR-006`): Worker Step/Pause/Reset, `PC` breakpoints, C-line ↔ `PC` map, `STATE_UPDATE` snapshots, and GPIO event log. |
| 7 | 2026-12-20 09:30 | `we will build c++ from scratch itself` | Updated `SIM-ADR-001` to build our own Embedded C → AVR ASM → Intel `.hex` compiler from scratch in C++. |
| 8 | 2026-12-20 09:32 | `download the test case suites` | Downloaded `avr8js` (14 `.spec.ts` suites) into `tests/sim/avr8js/` and `simavr` (56 `.c` tests) into `tests/sim/simavr/`. |
