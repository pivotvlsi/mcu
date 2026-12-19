# Top-Level Architecture Test Cases & Verification Matrix

Each functionality and requirement in the MVP has corresponding test cases. These are **system-level** tests that verify end-to-end behavior across backend and frontend. Module-level tests are in `simulator_test_cases.md` and `gui_test_cases.md`.

---

## 1. Simulation Lifecycle

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| TC-001 | Simulation Start | Load valid `परिपथवर्णनम्.json` and firmware `.hex`, send `यन्त्र_नियन्त्रणम्` (`आरम्भः`) | Circuit JSON and firmware loaded | `यन्त्रम्` transitions to running state; `अङ्कगणकः` begins executing instructions; `कालचक्रम्.आभासीकालः` advances; frontend receives `यन्त्र_स्थितिः` ("running"). |
| TC-002 | Simulation Stop | Send `यन्त्र_नियन्त्रणम्` (`विरामः`) while running | Simulation running | `यन्त्रम्` stops the loop; `कालचक्रम्` freezes; no further `स्थिति_अद्यतनम्` emitted; no memory/timer leaks. |
| TC-003 | Simulation Reset | Send `यन्त्र_नियन्त्रणम्` (`पुनःस्थापनम्`) | Simulation stopped or running | `अङ्कगणकः` PC resets to 0x0000; all registers cleared; `पिनजालम्` reset to initial state; all components reset; `कालचक्रम्.आभासीकालः` = 0. |
| TC-004 | Single Step | Send `यन्त्र_नियन्त्रणम्` (`एकपदम्`) while stopped | Simulation paused with firmware loaded | Exactly one AVR instruction executes; `कालचक्रम्` advances by that instruction's cycle count; state snapshot emitted. |
| TC-005 | No Firmware Error | Send `यन्त्र_नियन्त्रणम्` (`आरम्भः`) without loading firmware | No firmware loaded | Backend rejects with error; frontend shows "No firmware loaded" message. |

---

## 2. Circuit JSON Loading & Validation

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| TC-006 | Valid Circuit Load | Load `परिपथवर्णनम्.json` with 1 Arduino, 1 LED, 1 Button | Valid JSON file | All `भागाः` instantiated; all `सम्बन्धाः` wired in `पिनजालम्`; frontend renders all components. |
| TC-007 | Duplicate Part ID | Load circuit with two parts having same `नाम` | Malformed JSON | Backend rejects with descriptive error naming the duplicate ID. |
| TC-008 | Invalid Part Type | Load circuit with `"प्रकारः": "unknown-part"` | Unknown type | Backend rejects with error listing the unknown type. |
| TC-009 | Invalid Pin Reference | Connection references non-existent pin `"uno1:D99"` | Invalid pin | Backend rejects with error naming the invalid pin reference. |
| TC-010 | Empty Circuit | Load circuit with empty `भागाः` and `सम्बन्धाः` | Valid but empty | Backend accepts; no components; frontend renders empty canvas. |

---

## 3. Firmware Upload & Execution

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| TC-011 | HEX Upload | Upload valid Arduino `.hex` via `यन्त्रप्रोग्रामः_स्थापनम्` | Circuit loaded | `यन्त्रप्रोग्रामः` parses HEX; bytes written to `कार्यक्रमस्मृतिः`; PC reset to 0x0000. |
| TC-012 | Invalid HEX | Upload malformed `.hex` (bad checksum) | Circuit loaded | Backend rejects with parse error; CPU state unchanged. |
| TC-013 | Oversized Firmware | Upload `.hex` with >32 KB of data | Circuit loaded | Backend rejects with "firmware exceeds flash size" error. |
| TC-014 | Blink Sketch | Upload standard Blink sketch (`digitalWrite(13, HIGH/LOW)` with `delay(1000)`) and run | Valid circuit + firmware | Pin D13 toggles between `उच्चः` and `निम्नः` every ~1 second of virtual time; built-in LED L and external LED (if wired to D13) toggle correspondingly. |
| TC-015 | Re-upload Firmware | Upload a second firmware while simulation is stopped | First firmware already loaded | Old firmware replaced; PC reset; running the new firmware executes different behavior. |

---

## 4. Pin & Netlist System

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| TC-016 | Pin Direction Output | Firmware sets `D13` as `OUTPUT` and writes `HIGH` | Simulation running | `पिनजालम्` resolves D13 net to `उच्चः` (HIGH). |
| TC-017 | Pin Input Pullup | Firmware sets `D2` as `INPUT_PULLUP`, no external drive | No connection to D2 | `पिनजालम्` resolves D2 net to `उच्चः` (HIGH, weak pull-up). |
| TC-018 | Pin Input Floating | Firmware sets `D4` as `INPUT`, no external drive | No connection to D4 | `पिनजालम्` resolves D4 net to `अनिश्चितः` (Floating). |
| TC-019 | GND Connection | Wire D2 (INPUT_PULLUP) directly to GND | Circuit wired | `पिनजालम्` resolves D2 net to `निम्नः` (LOW — GND overrides pull-up). |
| TC-020 | Multi-Pin Net | Wire D8 (OUTPUT HIGH), D9 (INPUT), and D10 (INPUT_PULLUP) to the same net | Circuit wired | Net resolves to `उच्चः` (OUTPUT wins); D9 and D10 both read HIGH. |

---

## 5. Push Button Integration

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| TC-021 | Button Press End-to-End | User clicks button in GUI; button wired between D2 (INPUT_PULLUP) and GND | Simulation running | Frontend sends `बटन_निपीडनम्`; backend bridges contacts; D2 transitions from `उच्चः` to `निम्नः`; frontend shows updated pin state. |
| TC-022 | Button Release End-to-End | User releases button | Button currently pressed | Frontend sends `मुक्तिः`; backend isolates contacts; D2 returns to `उच्चः`; frontend shows updated state. |
| TC-023 | Button + Interrupt | Button wired to D2 (INT0), firmware enables falling-edge INT0 | Simulation running, ISR defined | Pressing button → D2 falls → INT0 ISR fires in `अङ्कगणकः`. |
| TC-024 | Button Bounce | Press button with `प्रत्यावर्तनम् = "1"` | Bounce enabled | D2 shows rapid HIGH/LOW transitions over ~1 ms before settling to LOW. Firmware without debounce may count multiple presses. |
| TC-025 | Button No Bounce | Press button with `प्रत्यावर्तनम् = "0"` | Bounce disabled | D2 transitions immediately to LOW with no intermediate states. |
| TC-026 | Keyboard Shortcut | Press keyboard key mapped to `कुञ्चिका` attribute | Simulation running, key configured | Same as mouse press: `बटन_निपीडनम्` sent on keydown, `मुक्तिः` on keyup. |

---

## 6. LED Integration

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| TC-027 | LED On (Forward Bias) | Firmware sets D13 HIGH; LED anode wired to D13, cathode to GND | Simulation running | `दीपः.प्रज्वलितम् = true`; frontend renders LED lit with glow. |
| TC-028 | LED Off (No Drive) | Firmware sets D13 LOW | LED was lit | `दीपः.प्रज्वलितम् = false`; frontend renders LED off. |
| TC-029 | LED Reverse Bias | LED anode wired to GND, cathode to D13 (OUTPUT HIGH) | Reversed wiring | `दीपः.प्रज्वलितम् = false` (cathode HIGH, anode LOW — no forward bias). |
| TC-030 | LED Color Attribute | Load circuit with `"गुणाः": {"वर्णः": "green"}` | Circuit loaded | Frontend renders LED in green color. |
| TC-031 | On-Board LED L | Firmware toggles D13 | Simulation running | Both the on-board `L` LED on `<arduino-board>` and the external `<led-element>` (if wired to D13) toggle together. |

---

## 7. Serial Monitor Integration

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| TC-032 | Serial Output | Firmware does `Serial.begin(9600); Serial.println("Hello")` | Simulation running | `क्रम_निर्गमः` received by frontend; `<serial-monitor>` displays "Hello". |
| TC-033 | Serial Input | User types "test" in `<serial-monitor>` and presses Enter | Simulation running, Serial initialized | Frontend sends `क्रम_निवेशः`; firmware `Serial.read()` returns 't', 'e', 's', 't' + newline character. |
| TC-034 | Baud Rate | Firmware uses `Serial.begin(115200)` | Simulation running | Serial communication works correctly at 115200 baud. |
| TC-035 | Serial Newline Config | `क्रमदर्शकम्.नवपङ्क्तिः = "crlf"` | Config set | User input appended with `\r\n` instead of `\n`. |

---

## 8. State Synchronization & Throttling

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| TC-036 | State Snapshot | Run simulation for 100 ms of virtual time | Simulation running | Frontend receives `स्थिति_अद्यतनम्` messages containing `कालः`, `पिनाः`, `घटकाः`, `सूचकदीपाः`. |
| TC-037 | Throttled Updates | Toggle a pin every 100 µs for 20 ms | Rapid pin changes | Frontend receives at most ~2 `स्थिति_अद्यतनम्` messages (one per ~12.5 ms), not 200. |
| TC-038 | No-Change Optimization | Run simulation with no pin or component state changes for 50 ms | Stable state | No `स्थिति_अद्यतनम्` messages emitted during the stable period. |

---

## 9. Error Handling

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| TC-039 | WebSocket Disconnect | Frontend disconnects mid-simulation | Simulation running | Backend pauses simulation; on reconnect, frontend receives fresh state snapshot. |
| TC-040 | Invalid JSON-RPC | Frontend sends malformed JSON | Connected | Backend responds with JSON-RPC error (-32700 Parse error). |
| TC-041 | Unknown Method | Frontend sends `{"method": "unknown_method"}` | Connected | Backend responds with JSON-RPC error (-32601 Method not found). |
