# Frontend GUI Test Cases

## Test Framework & Harness (Perl + Selenium)

- **Test Runner**: Perl `Test::More` executed via `prove`
- **Browser Automation**: `Selenium::Remote::Driver` (ChromeDriver / GeckoDriver)
- **Custom Elements / Shadow DOM**: Query `<circuit-canvas>`, `<arduino-board>`, `<led-element>`, `<pushbutton-element>`, `<serial-monitor>`, and `<sim-controls>` using `$driver->find_element(...)` and `$driver->execute_script(...)` for shadow-root inspection.
- **Assertions**: Verify English-only UI labels, SVG attributes/styles (LED glow, button depression), WebSocket JSON-RPC traffic, and DOM state updates.

---

## 1. UI Governance & Rendering

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-01 | English UI Governance | Inspect all labels in `<sim-controls>`, `<serial-monitor>`, `<status-bar>`, and tooltips | App loaded | All user-facing text is in English; no Devanagari exposed in UI labels, buttons, or tooltips. |
| GUI-TC-02 | Circuit Rendering | Load `परिपथवर्णनम्.json` with 1 Arduino, 1 LED, 1 Button | Valid circuit JSON | `<arduino-board>`, `<led-element>`, `<pushbutton-element>` render at their `{वामः, उपरि}` positions; `<wire-layer>` draws all wires with correct colors and routing. |
| GUI-TC-03 | LED Color Attribute | Load circuit with `गुणाः.वर्णः = "green"` | Valid circuit | `<led-element>` renders with green fill and green glow color. |
| GUI-TC-04 | Button Color Attribute | Load circuit with `गुणाः.वर्णः = "blue"` | Valid circuit | `<pushbutton-element>` renders with blue button cap. |
| GUI-TC-05 | Button Label | Load circuit with `गुणाः.अभिलेखः = "RESET"` | Valid circuit | `<pushbutton-element>` shows "RESET" text overlay on the button. |
| GUI-TC-06 | Wire Colors | Load circuit with wires: green, black, blue | Valid circuit | Each `<wire-layer>` path renders in the specified color. |
| GUI-TC-07 | Empty Canvas | Load circuit with empty `भागाः` and `सम्बन्धाः` | Empty circuit | `<circuit-canvas>` renders with no components and no wires; no errors. |

---

## 2. Push Button Interaction

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-08 | Button Press (Mouse) | Mouse down on `<pushbutton-element>` | Simulation running | `संवादः` sends `बटन_निपीडनम्` with `क्रिया: "निपीडनम्"`; button visually depresses. |
| GUI-TC-09 | Button Release (Mouse) | Mouse up on `<pushbutton-element>` | Button pressed | `संवादः` sends `बटन_निपीडनम्` with `क्रिया: "मुक्तिः"`; button visually returns to default. |
| GUI-TC-10 | Auto-Release (Mouse Leave) | Mouse down on button, then move mouse off element | Button pressed | `संवादः` sends `मुक्तिः` automatically; button returns to default state. |
| GUI-TC-11 | Keyboard Shortcut Press | Press key matching `कुञ्चिका` attribute (e.g., "b") | Simulation running, canvas focused | `संवादः` sends `निपीडनम्`; button visually depresses. |
| GUI-TC-12 | Keyboard Shortcut Release | Release the `कुञ्चिका` key | Key pressed | `संवादः` sends `मुक्तिः`; button returns to default. |
| GUI-TC-13 | No Shortcut When Stopped | Press `कुञ्चिका` key with simulation stopped | Simulation stopped | No `बटन_निपीडनम्` message sent. |
| GUI-TC-14 | No Shortcut When Unfocused | Press `कुञ्चिका` key with serial monitor input focused | Focus on `<serial-monitor>` | Key input goes to serial input, not button. |

---

## 3. Simulation Controls

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-15 | Start Button | Click "Start" in `<sim-controls>` | Firmware loaded, simulation stopped | `संवादः` sends `यन्त्र_नियन्त्रणम्` (`आरम्भः`); "Start" disables, "Stop" enables. |
| GUI-TC-16 | Stop Button | Click "Stop" | Simulation running | `संवादः` sends `विरामः`; "Stop" disables, "Start" enables. |
| GUI-TC-17 | Step Button | Click "Step" | Simulation stopped, firmware loaded | `संवादः` sends `एकपदम्`. |
| GUI-TC-18 | Reset Button | Click "Reset" | Any state | `संवादः` sends `पुनःस्थापनम्`; all visual states reset. |
| GUI-TC-19 | Start Disabled (No Firmware) | No firmware loaded | App just loaded | "Start" and "Step" buttons are disabled; tooltip says "Load firmware first". |
| GUI-TC-20 | Speed Control | Adjust speed to 2x | Simulation running or stopped | `संवादः` sends `यन्त्र_नियन्त्रणम्` with `गतिगुणकः: 2.0`. |

---

## 4. Firmware Upload

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-21 | Valid HEX Upload | Select a valid `.hex` file | Circuit loaded | `संवादः` sends `यन्त्रप्रोग्रामः_स्थापनम्` with base64 data; status bar shows "blink.hex (2048 bytes)"; Start button enables. |
| GUI-TC-22 | Invalid File Extension | Select a `.txt` file | Circuit loaded | Frontend rejects with inline error "Only .hex and .elf files supported"; no message sent. |
| GUI-TC-23 | Upload Error Response | Backend returns JSON-RPC error for firmware upload | File sent | Frontend shows error message from backend (e.g., "Bad checksum at line 42"). |
| GUI-TC-24 | Re-Upload | Upload a second `.hex` while stopped | First firmware loaded | Status bar updates with new firmware info; "Start" button remains enabled. |

---

## 5. LED Visual State

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-25 | LED On | Receive `स्थिति_अद्यतनम्` with `दीपः1.प्रज्वलितम् = true` | LED was off | `<led-element>` renders lit: fill color full opacity, glow filter active. |
| GUI-TC-26 | LED Off | Receive `स्थिति_अद्यतनम्` with `दीपः1.प्रज्वलितम् = false` | LED was on | `<led-element>` renders off: fill color dim, no glow. |
| GUI-TC-27 | On-Board LED L | Receive `सूचकदीपाः.L = true` | Simulation running | `<arduino-board>` L LED indicator lights up. |
| GUI-TC-28 | RX/TX LEDs | Receive `सूचकदीपाः.RX = true` during serial activity | Serial data flowing | `<arduino-board>` RX/TX LED indicators flash. |
| GUI-TC-29 | Power LED | Simulation starts | Simulation running | `<arduino-board>` ON LED indicator is always lit. |

---

## 6. Serial Monitor

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-30 | Serial Output Display | Receive `क्रम_निर्गमः` with `आँकडाः: "Hello\n"` | Monitor visible | "Hello" appears in output area on a new line. |
| GUI-TC-31 | Serial Input Send | Type "test" and press Enter | Monitor visible, simulation running | `संवादः` sends `क्रम_निवेशः` with `आँकडाः: "test\n"` (using configured newline). |
| GUI-TC-32 | Newline LF | Config `नवपङ्क्तिः = "lf"` | Monitor configured | Input appended with `\n`. |
| GUI-TC-33 | Newline CRLF | Config `नवपङ्क्तिः = "crlf"` | Monitor configured | Input appended with `\r\n`. |
| GUI-TC-34 | Newline None | Config `नवपङ्क्तिः = "none"` | Monitor configured | Input sent without any appended newline. |
| GUI-TC-35 | Clear Button | Click "Clear" in serial monitor | Output has text | Output area clears; no message sent to backend. |
| GUI-TC-36 | Auto-Scroll | Receive continuous serial output | Monitor has existing text | Output area auto-scrolls to bottom to show latest text. |
| GUI-TC-37 | Display Auto | Config `प्रदर्शनम् = "auto"` | Monitor hidden | Monitor becomes visible when first `क्रम_निर्गमः` is received. |
| GUI-TC-38 | Display Never | Config `प्रदर्शनम् = "never"` | Monitor would receive output | Monitor remains hidden; serial still functions internally. |

---

## 7. Status Bar

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-39 | Running State | Receive `यन्त्र_स्थितिः` ("running") | Simulation started | Status bar shows "Running". |
| GUI-TC-40 | Stopped State | Receive `यन्त्र_स्थितिः` ("stopped") | Simulation stopped | Status bar shows "Stopped". |
| GUI-TC-41 | Virtual Time | Receive `स्थिति_अद्यतनम्` with `कालः: 1500000000` | Simulation running | Status bar shows virtual time "1.500 000 s". |
| GUI-TC-42 | Disconnected | WebSocket connection drops | Was connected | Status bar shows "Disconnected" in warning color. |
| GUI-TC-43 | Reconnected | WebSocket reconnects after drop | Was disconnected | Status bar returns to "Connected"; state re-syncs from snapshot. |

---

## 8. Accessibility

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-44 | Keyboard Navigation | Tab through all controls | App loaded | Focus moves through sim controls, button, serial input in logical order. |
| GUI-TC-45 | ARIA Labels | Inspect all interactive elements | App loaded | Each has an `aria-label`: buttons, LED (with state), push button. |
| GUI-TC-46 | Screen Reader State | LED turns on | Screen reader active | `aria-live` region announces "LED on" (or similar). |
| GUI-TC-47 | Color Contrast | Inspect LED colors against canvas background | App loaded | All LED colors meet WCAG AA contrast ratio. |

---

## 9. Loading & Empty States

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-48 | Initial Empty State | Load app with no circuit JSON | App just started | Canvas shows placeholder text "Load a circuit to begin"; all controls disabled except Upload. |
| GUI-TC-49 | No Firmware State | Load circuit JSON without uploading firmware | Circuit loaded | Start and Step buttons disabled; tooltip shows "Load firmware first". |
| GUI-TC-50 | Disconnected Overlay | WebSocket drops while running | Was connected and running | Canvas dims with overlay; all controls disabled except Reset; status shows "Disconnected — Reconnecting...". |

---

## 10. Error Display

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-51 | Firmware Error Toast | Upload malformed `.hex` file; backend returns error | Circuit loaded | Red toast appears top-right: "Firmware error: <message>"; auto-dismisses after 5s. |
| GUI-TC-52 | Invalid File Toast | Select a `.txt` file for upload | Circuit loaded | Red toast: "Only .hex files are supported"; no message sent to backend. |
| GUI-TC-53 | Disconnect Toast | WebSocket connection drops | Was connected | Yellow toast: "Connection lost — reconnecting..."; persists until reconnected. |
| GUI-TC-54 | Toast Dismiss | Click close button on error toast | Toast visible | Toast dismisses immediately. |

---

## 11. Layout & Theme

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-55 | Full-Width Canvas (MVP) | Load app in MVP mode | No code editor | Simulation panel occupies full viewport width below toolbar. |
| GUI-TC-56 | Serial Monitor Auto-Show | Receive serial output with प्रदर्शनम् = "auto" | Monitor hidden | Serial monitor panel slides up from bottom of simulation panel. |
| GUI-TC-57 | Serial Monitor Collapse | Click collapse handle on serial monitor | Monitor visible | Monitor collapses to a thin bar; click again to expand. |
| GUI-TC-58 | CSS Custom Properties | Inspect computed styles | App loaded | All theme colors use CSS custom properties (--canvas-bg, --text-primary, etc.). |

---

## 12. Pin Tooltip & Hover

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-59 | Arduino Pin Tooltip | Hover over D13 pin on `<arduino-board>` | Simulation running, D13 set to OUTPUT HIGH | Tooltip shows "D13 (OUTPUT) — HIGH". |
| GUI-TC-60 | LED Pin Tooltip | Hover over `<led-element>` anode | LED placed | Tooltip shows "Anode (+)", connected net, state. |
| GUI-TC-61 | Button Pin Tooltip | Hover over `<pushbutton-element>` pin 1.l | Button placed | Tooltip shows "1.l", state (HIGH/LOW). |
| GUI-TC-62 | Wire Hover Highlight | Hover over a wire | Circuit loaded | All wires on the same net highlight (stroke-width increases to 4px); tooltip shows net name and state. |
| GUI-TC-63 | Tooltip Disappears | Move mouse away from pin | Tooltip visible | Tooltip disappears. |

---

## 13. Wire Routing

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-64 | Simple L-Route | Load circuit with wire having empty hints | Valid connection | Wire routes horizontal-then-vertical from source pin to target pin. |
| GUI-TC-65 | Hint-Based Route | Load circuit with hints `["v50", "h100"]` | Valid connection | Wire goes 50px down from source, then 100px right, then L-route to target. |
| GUI-TC-66 | Star Separator | Load circuit with hints `["v20", "*", "v-30"]` | Valid connection | Source-side goes 20px down; target-side goes 30px up; L-route connects them. |
| GUI-TC-67 | Wire Color | Load circuit with wire color "red" | Valid connection | SVG path stroke is red. |
| GUI-TC-68 | Default Wire Color | Load circuit with wire having no color specified | Valid connection | SVG path stroke is green (#4CAF50). |

---

## 14. Transport Abstraction

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-69 | WebSocket Connect | App starts with WebSocket backend running | Backend available | `संवादः` connects via `तन्तुवाहकः`; status shows "Connected". |
| GUI-TC-70 | WebSocket Reconnect | Kill backend process while app is running | Was connected | Status shows "Disconnected"; auto-reconnect attempts with exponential backoff (1s, 2s, 4s...30s max). |
| GUI-TC-71 | Transport Interface | Swap `तन्तुवाहकः` for a mock `वाहकः` | Test environment | `संवादः` works identically with mock transport; all messages route correctly. |

---

## 15. Component Sidebar & Drag-and-Drop

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|-------------- |-----------------|
| GUI-TC-72 | Sidebar Collections | Page loads | — | Left sidebar shows collapsible collections: Board, Input, Output, Connector. Only SVG components shown (no wire card). |
| GUI-TC-73 | Drag to Canvas | Drag Arduino Uno card onto canvas | Sidebar visible | `component-dropped` event fires with `{प्रकारः, वामः, उपरि}`. Placeholder text removed. |
| GUI-TC-74 | Drop Highlight | Drag a card over the canvas area | Sidebar visible | Canvas shows dashed blue outline (`.ड्रॉप-लक्ष्य` class). Outline disappears on drag leave. |
| GUI-TC-75 | Click Pin Starts Wire | Click any pin on a component | Component on canvas | Dashed preview line appears from pin, cursor becomes crosshair, target pins glow green. No mode toggle needed. |
| GUI-TC-76 | On-Canvas Reposition | Click and drag a placed component | Component on canvas | Component moves to new position. `{वामः, उपरि}` updated. |
| GUI-TC-77 | Delete Component | Select a component, press Delete key | Component selected (blue outline) | Component removed from canvas and from `परिपथवर्णनम्`. |
| GUI-TC-78 | Wire Creation | Click source pin, then click target pin on another component | 2+ components on canvas | Wire created as `<line>` in `सम्बन्धाः[]`. Blue line renders between pin centers. Hints clear, cursor returns to default. |
| GUI-TC-79 | Wire Cancel | Press Escape or click empty canvas during wire drawing | Wire preview visible | Preview line disappears. Hints clear. Cursor returns to default. |
| GUI-TC-80 | Pin Equidistant Spacing | Place Arduino Uno on canvas, measure pin gaps | Arduino on canvas | All pins within each header are spaced at exactly 14px center-to-center. Pins individually distinguishable. No irregular gaps. |
| GUI-TC-81 | Pin Contrast Visibility | Place any component on canvas | Component on canvas | Pins are dark yellow (#C8A415) with dark brown outlines (#7A6300). Clearly visible against green PCB and grey canvas at all zoom levels. |
| GUI-TC-82 | Pin Hover Highlight | Hover mouse over a pin | Component on canvas | Pin enlarges (radius grows) and glows blue to indicate it is connectable. |
| GUI-TC-83 | Arduino GPIO Accuracy | Place Arduino Uno, inspect pin labels | Arduino on canvas | Top-left: RX/D0 through D7 (8 pins). Top-right: D8 through SCL (10 pins). Bottom-left: IOREF through VIN (7 power). Bottom-right: A0–A5 (6 analog). PWM pins marked with ~. |
| GUI-TC-84 | Pin Data Attributes | Inspect any pin element in DOM | Component on canvas | Each pin has class `पिन` and `data-pin` attribute matching its label (e.g., `data-pin="D13"`, `data-pin="A0"`). |
| GUI-TC-85 | LED 2-Pin Layout | Place LED on canvas | LED on canvas | LED has exactly 2 pins at bottom: Anode (A) and Kathode (K), equidistant. Flat edge marks cathode side. |
| GUI-TC-86 | Button 2-Pin Layout | Place Push Button on canvas | Button on canvas | Button has exactly 2 pins: pin 1 (top) and pin 2 (bottom), equidistant from center of body. |
| GUI-TC-87 | Sidebar Collections | Page loads | — | Sidebar shows 4 collapsible sections: Board, Input, Output, Connector. Click header toggles expand/collapse. |
| GUI-TC-88 | SVG-Only Sidebar | Page loads | — | Sidebar cards show only the SVG icon, no text. Component name and description appear only on hover tooltip. |
| GUI-TC-89 | Sidebar Tooltip | Hover over a sidebar card | Sidebar visible | Tooltip appears showing bold component name + short description (e.g. "Arduino Uno — ATmega328P board, 31 pins"). |
| GUI-TC-90 | Canvas Toolbar Visible | Page loads | — | Toolbar above canvas shows 5 buttons: Rotate CW, Rotate CCW, Zoom In, Zoom Out, Delete. All have SVG icons. |
| GUI-TC-91 | Rotate Component | Select a component, click Rotate | Component selected | Component rotates 90° clockwise. Transform attribute updated. |
| GUI-TC-92 | Zoom In | Click Zoom In button | Canvas visible | Canvas scale increases by 1.25×. Components and grid scale accordingly. |
| GUI-TC-93 | Zoom Out | Click Zoom Out button | Canvas visible | Canvas scale decreases by 0.8×. Components and grid scale accordingly. |
| GUI-TC-94 | Delete Shortcut | Select a component, press `d` key | Component selected | Component removed from canvas. Same as clicking Delete button or pressing Delete key. |
| GUI-TC-95 | Rotate CW Shortcut | Select a component, press `r` key | Component selected | Component rotates 90° clockwise. Same as clicking Rotate CW button. |
| GUI-TC-96 | Rotate CCW Shortcut | Select a component, press `R` (Shift+r) | Component selected | Component rotates 90° counter-clockwise. Same as clicking Rotate CCW button. |
| GUI-TC-97 | Wire as Line | Click source pin, then click target pin | 2 components on canvas | Wire renders as SVG `<line>` (not an SVG component). Blue line (#1E88E5) connects the two pin centers. |
| GUI-TC-98 | Wire Follows Move | Drag a component with wires attached | Component with wires | All connected wires update endpoints to follow component's new position. |
| GUI-TC-99 | Wire Follows Rotate | Rotate a component with wires attached | Component with wires | Wires recalculate pin positions using rotation transform. Endpoints stay on correct pins. |
| GUI-TC-100 | Connection Hints | Click any pin on a component | Components on canvas | Unconnected target pins on other components glow green (pulsing). Already-connected pins show orange. No mode toggle needed. |
| GUI-TC-101 | Wire Deletion | Click a wire, press Delete | Wire on canvas | Wire turns red on selection, removed on Delete. Wire removed from सम्बन्धाः[]. |
| GUI-TC-102 | Component Delete Cascades | Delete a component with wires | Component with wires selected | Component and all its connected wires are removed. |


---

## 13. Workspace Tabs (Circuit, Firmware, Debug)

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|--------------|-----------------|
| GUI-TC-103 | Tab Bar Rendered | Inspect `[role="tablist"]` via Selenium | App loaded | Three English tabs visible: **Circuit** (`aria-selected="true"`), **Firmware**, **Debug**. |
| GUI-TC-104 | Switch to Firmware Tab | Click **Firmware** tab | Circuit tab active | `#circuit-tab-panel` hidden, `#firmware-tab-panel` visible, Firmware tab marked `aria-selected="true"`. |
| GUI-TC-105 | Switch to Debug Tab | Click **Debug** tab | Any tab active | `#debug-tab-panel` visible showing **CPU Registers (ATmega328P)**, **GPIO Pin States**, and **Execution & Event Log**. |
| GUI-TC-106 | Switch Back to Circuit Tab | Click **Circuit** tab after viewing Debug | Debug tab active | `#circuit-tab-panel` restored with all placed components and wires intact. |

---

## 14. Embedded C Code Editor & Converted Intel HEX Viewer

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|--------------|-----------------|
| GUI-TC-107 | Split Editor Layout | Open **Firmware** tab | App loaded | Both `#c-code-editor` (Embedded C Code `main.c`) and `#hex-viewer-output` (Converted Intel HEX Viewer `.hex`) are visible side-by-side. |
| GUI-TC-108 | Embedded C Editing | Type valid AVR C code into `#c-code-editor` | Firmware tab active | Editor accepts and retains C source text without losing formatting. |
| GUI-TC-109 | HEX Viewer Read-Only | Attempt to type into `#hex-viewer-output` | Firmware tab active | `#hex-viewer-output` has `readonly` attribute and rejects direct manual edits. |
| GUI-TC-110 | Convert to HEX & Load | Click **Convert to HEX** (`#convert-hex-btn`), then **Load into Simulator** (`#firmware-apply-btn`) | C code entered | Converted Intel HEX records appear in `#hex-viewer-output`; Load dispatches firmware to simulator and enables Start/Step. |

---

## 15. Multi-Board Canvas & Zoom Bounds

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|--------------|-----------------|
| GUI-TC-111 | Add Multiple Boards | Drag **Arduino Uno** from sidebar onto canvas twice | Circuit tab active | Two distinct boards render on canvas with unique IDs (`uno1`, `uno2`) and independent pin sets. |
| GUI-TC-112 | Multi-Board Wiring | Wire a pin on `uno1` to a pin on `uno2` (or to separate LEDs) | 2 boards on canvas | Wire connects exact pin centers across boards; moving either board updates wire endpoints. |
| GUI-TC-113 | Zoom In Upper Bound | Click **Zoom In** repeatedly | Canvas visible | Canvas scales up by `1.25×` per click and clamps cleanly at `3.0×` max without breaking pin hit-testing. |
| GUI-TC-114 | Zoom Out Lower Bound | Click **Zoom Out** repeatedly | Canvas visible | Canvas scales down by `0.8×` per click and clamps cleanly at `0.4×` min with pin labels remaining legible. |

---

## 16. Wire Tool in Connector (`w` Shortcut) & Equidistant Labeled Board Pins

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|--------------|-----------------|
| GUI-TC-115 | Wire in Connector Sidebar | Inspect `.संग्रह-सूचि[data-collection="connector"]` | App loaded | Wire card (`.तार-बटन्`) is present inside **Connector** with tooltip mentioning `w` shortcut. |
| GUI-TC-116 | Wire Shortcut (`w`) | Press `w` key on keyboard | Circuit tab active | Wire mode toggles active (`#circuit-canvas.तार-सक्रिय`); pressing `w` or `Escape` exits wire mode. |
| GUI-TC-117 | Equidistant Board Pins | Measure `cx` spacing between adjacent pins on top and bottom headers of Arduino Uno | Arduino Uno on canvas | All adjacent pins within each header have uniform equidistant spacing (`14px` ± `0.5px`). |
| GUI-TC-118 | Every Board Pin Marked with Name | Count visible `<text>` pin labels on Arduino Uno and verify non-empty names | Arduino Uno on canvas | Every one of the 31 pins has a clear, visible name label (`RX/D0`..`SCL`, `IOREF`..`A5`) aligned to its pin. |
| GUI-TC-119 | Wire Tool Pin Anchor & Mouse Follow | Enter wire mode (sidebar Wire or `w`), click a source pin, move mouse | Component on canvas | Wire anchors at the clicked pin and a live preview segment follows the mouse cursor. |
| GUI-TC-120 | Wire Waypoints on Canvas Click | While drawing a wire, click 2 points on empty canvas, then click a target pin | Wire started from source pin | Each canvas click pastes a bend point (waypoint) and continues following the mouse; clicking target pin commits the multi-segment wire (`<polyline>`). |
| GUI-TC-121 | Escape Exits Wire Mode | While in wire mode (idle or mid-wire), press `Escape` | Wire mode active | In-progress preview wire is cleared, connection hints disappear, and GUI returns to normal mode (`#circuit-canvas` no longer has `.तार-सक्रिय`). |
| GUI-TC-122 | Bigger Pin Marking Text | Inspect `font-size` of pin labels on Arduino Uno, LED, and Push Button | Components on canvas | Board pin labels have `font-size >= 8`, LED and Push Button labels have `font-size >= 10`, bold and high-contrast. |
| GUI-TC-123 | Strict 0°/90° Orthogonal Wires | Draw a wire with diagonal mouse clicks between D13 and LED A, inspect every consecutive point pair in `<polyline>` | Wire committed on canvas | Every segment satisfies `dx == 0` (90°) or `dy == 0` (0°); zero diagonal segments allowed. |
| GUI-TC-124 | Solid Black Permanent Wire on Click | Start wire from pin, click canvas once, inspect `#wire-layer polyline:not(.तार-पूर्वावलोकन)` | Wire mode active | Clicked segment is immediately permanent as a solid black (`#000000`) `<polyline>`. |
| GUI-TC-125 | Escape Deletes Only Uncommitted Part | Start wire from pin, click 1 canvas waypoint, move mouse, press `Escape` | 1 permanent segment + 1 preview segment | Preview segment (`.तार-पूर्वावलोकन`) is deleted, the 1 clicked solid black segment remains permanent on canvas, and wire mode exits to normal mode. |
| GUI-TC-126 | Sticky Canvas Toolbar on Scroll | Zoom in and scroll `.कैनवास-आवरणम्`, inspect `#canvas-toolbar` computed position & bounding rect | Canvas zoomed in | `#canvas-toolbar` has `position: sticky` (`top: 0px`) and remains visible at the top of the canvas viewport after scrolling. |
| GUI-TC-127 | Uniform Canvas Background on Zoom | Zoom in (`3.0×`) and zoom out (`0.4×`), compare computed `background-color` of `.कैनवास-आवरणम्` and `#circuit-canvas` | Canvas visible | Both `.कैनवास-आवरणम्` and `#circuit-canvas` have the exact same non-white `--canvas-bg` background color at all zoom levels. |
| GUI-TC-128 | Place Board Anywhere on Canvas | Drop an Arduino Uno at far coordinates (e.g., `(900, 500)`) on `#circuit-canvas` | Circuit tab active | Board renders at the dropped coordinates (`left > 600px`, `top > 300px`) anywhere across the spacious canvas (`2400×1600` min), accounting for zoom level. |
| GUI-TC-129 | Solder Dot at 3-Wire Junction | Connect 3 wire segments meeting at the same point `(x, y)` | Wire mode active | A solid black solder dot (`<circle class="सोल्डर-बिन्दुः" fill="#000000">`) renders automatically at `(x, y)`. |
| GUI-TC-130 | Max 3 Wires per Junction | Attempt to attach a 4th wire at an existing 3-wire solder dot `(x, y)` | 3-wire junction exists at `(x, y)` | The 4th wire attachment at `(x, y)` is rejected; junction degree remains 3 and no 4-way junction is created. |
| GUI-TC-131 | Wire Only in Wire Mode | In normal mode (without pressing `w` or Wire), click a pin on Arduino Uno | Normal mode active | No wire preview or wire is started. |
| GUI-TC-132 | Crosshair Cursor in Wire Mode | Enter wire mode (`w` or sidebar Wire), inspect `#circuit-canvas` computed `cursor`; press `Escape` | Circuit tab active | Computed `cursor` is `crosshair` in wire mode, and returns to `default`/`auto` after pressing `Escape`. |
| GUI-TC-133 | Delete Mode & Scissors Cursor | Click Delete button (`#delete-btn`) with nothing selected | Circuit tab active | Canvas enters Delete mode (`#circuit-canvas.हटाओ-सक्रिय`) with scissors SVG cursor; pressing `Escape` exits Delete mode. |
| GUI-TC-134 | Click to Delete in Delete Mode | Enter Delete mode, click a placed component or wire | Delete mode active | Clicked component (and its connected wires) or clicked wire is immediately deleted. |
| GUI-TC-135 | Multi-Select Group Move | Select 2 components (`Shift+Click`), drag one component by `(+50, +30)` | Normal mode, 2 components on canvas | Both selected components move together by `(+50, +30)` and connected wires update orthogonally. |
| GUI-TC-136 | Move Wire on Canvas | In Select/Normal mode, drag a committed wire `<polyline>` by `(dx, dy)` | Wire on canvas | Wire points shift orthogonally to the new position, maintaining strict 0°/90° segments and updating solder dots. |
| GUI-TC-137 | Virtuoso Status Bar: Active Mode | Switch between Select (default), Wire (`w`), Delete (`#delete-btn`), and `Escape` | Circuit tab active | Status bar displays `Mode: Select`, `Mode: Wire`, `Mode: Delete`, and returns to `Mode: Select` on `Escape`. |
| GUI-TC-138 | Virtuoso Status Bar: Live (X, Y) Coordinates | Move mouse over `#circuit-canvas` | Circuit tab active | Status bar updates live canvas cursor coordinates `(X, Y)` in real time. |
| GUI-TC-139 | Virtuoso Status Bar: Zoom Readout | Click Zoom In / Zoom Out | Circuit tab active | Status bar displays current zoom percentage (e.g., `100%`, `125%`, `300%`, `40%`). |
