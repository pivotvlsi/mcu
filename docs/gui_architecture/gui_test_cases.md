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
| GUI-TC-72 | Sidebar Collections | Page loads | — | Left sidebar shows collapsible collections: Board, Input, Output, Sources, Connector (including Wire tool `w`). |
| GUI-TC-73 | Drag to Canvas | Drag Arduino Uno card onto canvas | Sidebar visible | `component-dropped` event fires with `{प्रकारः, वामः, उपरि}`. Placeholder text removed. |
| GUI-TC-74 | Drop Highlight | Drag a card over the canvas area | Sidebar visible | Canvas shows dashed blue outline (`.ड्रॉप-लक्ष्य` class). Outline disappears on drag leave. |
| GUI-TC-75 | Click Pin Starts Wire (Wire Mode) | Enter Wire mode (`w` or Connector → Wire) and click on or within `20px` of any pin | Component on canvas | Dashed 0°/90° orthogonal preview appears from pin (`10px` half-grid snapped), cursor is `crosshair`, target pins pulse green. |
| GUI-TC-76 | On-Canvas Reposition | Click and drag a placed component | Component on canvas | Component moves to new position. `{वामः, उपरि}` updated. |
| GUI-TC-77 | Delete Component | Select a component, press Delete key | Component selected (blue outline) | Component removed from canvas and from `परिपथवर्णनम्`. |
| GUI-TC-78 | Wire Creation | In Wire mode (`w`), click source pin, then click target pin | 2+ components on canvas | Wire created as solid black (`#000000`) orthogonal `<polyline>` in `सम्बन्धाः[]` between pin centers. |
| GUI-TC-79 | Wire Cancel (`Escape`) | Press `Escape` during wire drawing | Wire preview visible | Uncommitted preview disappears (any already-clicked solid segments remain), hints clear, and mode returns to Select (`default` cursor). |
| GUI-TC-80 | Pin Equidistant Spacing | Place Arduino Uno on canvas, measure pin gaps | Arduino on canvas | All pins within each header are spaced at exactly `40px` center-to-center (`2 × 20px` snap radius). No irregular gaps. |
| GUI-TC-81 | Pin Contrast Visibility | Place any component on canvas | Component on canvas | Pins are dark yellow (#C8A415) with dark brown outlines (#7A6300). Clearly visible against green PCB and grey canvas at all zoom levels. |
| GUI-TC-82 | Pin Hover Highlight | Hover mouse over a pin | Component on canvas | Pin enlarges (radius grows) and glows blue to indicate it is connectable. |
| GUI-TC-83 | Arduino GPIO Accuracy | Place Arduino Uno, inspect pin labels | Arduino on canvas | Top-left: RX/D0 through D7 (8 pins). Top-right: D8 through SCL (10 pins). Bottom-left: IOREF through VIN (7 power). Bottom-right: A0–A5 (6 analog). PWM pins marked with ~. |
| GUI-TC-84 | Pin Data Attributes | Inspect any pin element in DOM | Component on canvas | Each pin has class `पिन` and `data-pin` attribute matching its label (e.g., `data-pin="D13"`, `data-pin="A0"`). |
| GUI-TC-85 | LED 2-Pin Layout | Place LED on canvas | LED on canvas | LED has exactly 2 pins at bottom: Anode (A) and Kathode (K), equidistant. Flat edge marks cathode side. |
| GUI-TC-86 | Button 2-Pin Layout | Place Push Button on canvas | Button on canvas | Button has exactly 2 pins: pin 1 (top) and pin 2 (bottom), equidistant from center of body. |
| GUI-TC-87 | Sidebar Collections | Page loads | — | Sidebar shows 5 collapsible sections: Board, Input, Output, Sources, Connector. Click header toggles expand/collapse. |
| GUI-TC-88 | SVG-Only Sidebar | Page loads | — | Sidebar cards show only the SVG icon, no text. Component name and description appear only on hover tooltip. |
| GUI-TC-89 | Sidebar Tooltip | Hover over a sidebar card | Sidebar visible | Tooltip appears showing bold component name + short description (e.g. "Arduino Uno — ATmega328P board, 31 pins"). |
| GUI-TC-90 | Canvas Toolbar Visible | Page loads | — | Sticky toolbar above canvas shows 6 buttons: Select, Rotate CW, Rotate CCW, Zoom In, Zoom Out, Delete. All have SVG icons. |
| GUI-TC-91 | Rotate Component | Select a component, click Rotate | Component selected | Component rotates 90° clockwise. Transform attribute updated. |
| GUI-TC-92 | Zoom In | Click Zoom In button | Canvas visible | Canvas scale increases by 1.25×. Components and grid scale accordingly. |
| GUI-TC-93 | Zoom Out | Click Zoom Out button | Canvas visible | Canvas scale decreases by 0.8×. Components and grid scale accordingly. |
| GUI-TC-94 | Delete Shortcut | Select a component, press `d` key | Component selected | Component removed from canvas. Same as clicking Delete button or pressing Delete key. |
| GUI-TC-95 | Rotate CW Shortcut | Select a component, press `r` key | Component selected | Component rotates 90° clockwise. Same as clicking Rotate CW button. |
| GUI-TC-96 | Rotate CCW Shortcut | Select a component, press `R` (Shift+r) | Component selected | Component rotates 90° counter-clockwise. Same as clicking Rotate CCW button. |
| GUI-TC-97 | Wire as Orthogonal Polyline | In Wire mode (`w`), click source pin, then click target pin | 2 components on canvas | Wire renders as solid black (`#000000`) orthogonal SVG `<polyline>` (not an SVG component) connecting the two pin centers. |
| GUI-TC-98 | Wire Follows Move | Drag a component with wires attached | Component with wires | All connected wires update endpoints to follow component's new position. |
| GUI-TC-99 | Wire Follows Rotate | Rotate a component with wires attached | Component with wires | Wires recalculate pin positions using rotation transform. Endpoints stay on correct pins. |
| GUI-TC-100 | Connection Hints | Enter Wire mode (`w`) and click any pin on a component | Components on canvas | Unconnected target pins pulse green; already-connected pins glow orange. |
| GUI-TC-101 | Wire Deletion | Click a wire, press Delete | Wire on canvas | Wire turns red on selection, removed on Delete. Wire removed from सम्बन्धाः[]. |
| GUI-TC-102 | Component Delete Cascades | Delete a component with wires | Component with wires selected | Component and all its connected wires are removed. |


---

## 16. Workspace Tabs (Circuit, Firmware, Debug)

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|--------------|-----------------|
| GUI-TC-103 | Tab Bar Rendered | Inspect `[role="tablist"]` via Selenium | App loaded | Three English tabs visible: **Circuit** (`aria-selected="true"`), **Firmware**, **Debug**. |
| GUI-TC-104 | Switch to Firmware Tab | Click **Firmware** tab | Circuit tab active | `#circuit-tab-panel` hidden, `#firmware-tab-panel` visible, Firmware tab marked `aria-selected="true"`. |
| GUI-TC-105 | Switch to Debug Tab | Click **Debug** tab | Any tab active | `#debug-tab-panel` visible showing **CPU Registers (ATmega328P)**, **GPIO Pin States**, and **Execution & Event Log**. |
| GUI-TC-106 | Switch Back to Circuit Tab | Click **Circuit** tab after viewing Debug | Debug tab active | `#circuit-tab-panel` restored with all placed components and wires intact. |

---

## 17. Embedded C Code Editor & Converted Intel HEX Viewer

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|--------------|-----------------|
| GUI-TC-107 | Split Editor Layout | Open **Firmware** tab | App loaded | Both `#c-code-editor` (Embedded C Code `main.c`) and `#hex-viewer-output` (Converted Intel HEX Viewer `.hex`) are visible side-by-side. |
| GUI-TC-108 | Embedded C Editing | Type valid AVR C code into `#c-code-editor` | Firmware tab active | Editor accepts and retains C source text without losing formatting. |
| GUI-TC-109 | HEX Viewer Read-Only | Attempt to type into `#hex-viewer-output` | Firmware tab active | `#hex-viewer-output` has `readonly` attribute and rejects direct manual edits. |
| GUI-TC-110 | Convert to HEX & Load | Click **Convert to HEX** (`#convert-hex-btn`), then **Load into Simulator** (`#firmware-apply-btn`) | C code entered | Converted Intel HEX records appear in `#hex-viewer-output`; Load dispatches firmware to simulator and enables Start/Step. |

---

## 18. Multi-Board Canvas & Zoom Bounds

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|--------------|-----------------|
| GUI-TC-111 | Add Multiple Boards | Drag **Arduino Uno** from sidebar onto canvas twice | Circuit tab active | Two distinct boards render on canvas with unique IDs (`uno1`, `uno2`) and independent pin sets. |
| GUI-TC-112 | Multi-Board Wiring | Wire a pin on `uno1` to a pin on `uno2` (or to separate LEDs) | 2 boards on canvas | Wire connects exact pin centers across boards; moving either board updates wire endpoints. |
| GUI-TC-113 | Zoom In Upper Bound | Click **Zoom In** repeatedly | Canvas visible | Canvas scales up by `1.25×` per click and clamps cleanly at `3.0×` max without breaking pin hit-testing. |
| GUI-TC-114 | Zoom Out Lower Bound | Click **Zoom Out** repeatedly | Canvas visible | Canvas scales down by `0.8×` per click and clamps cleanly at `0.4×` min with pin labels remaining legible. |

---

## 19. Wire Tool (`w` Shortcut), Placement, Alignment & Virtuoso Ergonomics

| ID | Requirement | Test Case | Precondition | Expected Result |
|----|-------------|-----------|--------------|-----------------|
| GUI-TC-115 | Wire in Connector Sidebar | Inspect `.संग्रह-सूचि[data-collection="connector"]` | App loaded | Wire card (`.तार-बटन्`) is present inside **Connector** with tooltip mentioning `w` shortcut. |
| GUI-TC-116 | Wire Shortcut (`w`) | Press `w` key on keyboard | Circuit tab active | Wire mode toggles active (`#circuit-canvas.तार-सक्रिय`); pressing `w` or `Escape` exits wire mode. |
| GUI-TC-117 | Equidistant Board Pins (`>= 40px`) | Measure `cx` spacing between adjacent pins on top and bottom headers of Arduino Uno | Arduino Uno on canvas | All adjacent pins within each header have uniform equidistant spacing (`40px` ± `0.5px`, matching `2 × 20px` snap radius). |
| GUI-TC-118 | Every Board Pin Marked with Name | Count visible `<text>` pin labels on Arduino Uno and verify non-empty names | Arduino Uno on canvas | Every one of the 31 pins has a clear, visible name label (`RX/D0`..`SCL`, `IOREF`..`A5`) aligned to its pin. |
| GUI-TC-119 | Wire Tool Pin Anchor & Mouse Follow | Enter wire mode (sidebar Wire or `w`), click a source pin, move mouse | Component on canvas | Wire anchors at the clicked pin and a live preview segment follows the mouse cursor. |
| GUI-TC-120 | Wire Waypoints on Canvas Click | While drawing a wire, click 2 points on empty canvas, then click a target pin | Wire started from source pin | Each canvas click pastes a bend point (waypoint) and continues following the mouse; clicking target pin commits the multi-segment wire (`<polyline>`). |
| GUI-TC-121 | Escape Exits Wire Mode | While in wire mode (idle or mid-wire), press `Escape` | Wire mode active | In-progress preview wire is cleared, connection hints disappear, and GUI returns to normal mode (`#circuit-canvas` no longer has `.तार-सक्रिय`). |
| GUI-TC-122 | Bigger Pin Marking Text | Inspect `font-size` of pin labels on Arduino Uno, LED, and Push Button | Components on canvas | Board pin labels have `font-size >= 11px`, LED and Push Button labels have `font-size >= 12px`, bold and high-contrast. |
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
| GUI-TC-135 | Multi-Select Group Move | Select 2 components (`Shift+Click`), drag one component by `(+60, +40)` | Normal mode, 2 components on canvas | Both selected components move together snapped to the `20px` dot grid (`left % 20 === 0`, `top % 20 === 0`) and connected wires update orthogonally. |
| GUI-TC-136 | Move Wire on Canvas | In Select/Normal mode, drag a committed wire `<polyline>` by `(dx, dy)` | Wire on canvas | Wire points shift orthogonally to the new position, maintaining strict 0°/90° segments and updating solder dots. |
| GUI-TC-137 | Virtuoso Status Bar: Active Mode | Switch between Select (default), Wire (`w`), Delete (`#delete-btn`), and `Escape` | Circuit tab active | Status bar displays `Mode: Select`, `Mode: Wire`, `Mode: Delete`, and returns to `Mode: Select` on `Escape`. |
| GUI-TC-138 | Virtuoso Status Bar: Live (X, Y) Coordinates | Move mouse over `#circuit-canvas` | Circuit tab active | Status bar updates live canvas cursor coordinates `(X, Y)` in real time. |
| GUI-TC-139 | Virtuoso Status Bar: Zoom Readout | Click Zoom In / Zoom Out | Circuit tab active | Status bar displays current zoom percentage (e.g., `100%`, `125%`, `300%`, `40%`). |
| GUI-TC-140 | Pin Proximity Snap on Wire Click | In Wire mode, click `12px` away from a pin (not directly on the circle) to start and finish a wire | Wire mode active | Wire automatically snaps and attaches to the nearest pin within `20px` radius. |
| GUI-TC-141 | Select Button in Toolbar | Enter Wire mode (`w`), then click **Select** button (`#select-btn`) in `#canvas-toolbar` | Wire mode active | Tool switches to Select mode (`Mode: Select`), Wire/Delete modes deactivate, and `#select-btn` is highlighted active. |
| GUI-TC-142 | Wire Cannot Go Backward | Start a wire, click a horizontal segment going right (`+80px`), then click backward (`-40px` along same horizontal line) | Wire mode active | Backward 180° waypoint is rejected; wire point count does not increase. |
| GUI-TC-143 | Group Move Selected Wires | Select 2 wires (`Shift+Click` / `.चयनित-तार`), drag one wire by `(+40, +20)` | Select mode, 2 wires on canvas | Both selected wires move together by `(+40, +20)` and solder dots update. |
| GUI-TC-144 | Connect Wire by Clicking Near Target Pin | In Wire mode, click `12px` away from source pin (`D11~`), then click `12px` away from target pin (`1` on Push Button) | Wire mode active | Wire snaps to both nearest source and target pins within `20px` and commits a solid black orthogonal `<polyline>` connection. |
| GUI-TC-145 | Half-Grid (`10px`) Wire Snapping | In Wire mode, click off-grid canvas coordinates (e.g., `(203, 187)`) and inspect the committed waypoint coordinates | Wire mode active | Wire waypoint coordinates snap to `10px` multiples (`x % 10 === 0` or `y % 10 === 0`), overlapping the `20px` dots or at exact `1/2` dot distance. |
| GUI-TC-146 | Connect Second End to Any Different Pin (Including Same Board) | In Wire mode, start wire at `D2` on Arduino Uno, then click within `20px` of `GND` on the same Arduino Uno | Wire mode active | Wire snaps its second end cleanly to `GND` center, clears preview, and commits the solid black orthogonal `<polyline>`. |
| GUI-TC-147 | Grid-Aligned Placement & Drag (`20px` Canvas Dots) | Drop or drag any component (Arduino Uno, LED, Push Button) at off-grid coordinates (e.g., `(247, 153)`) and inspect `style.left` / `style.top` | Circuit tab active | Component snaps cleanly to the `20px` canvas dot grid (`left % 20 === 0`, `top % 20 === 0`, `left >= 40`, `top >= 40`) so all pins align with `10px` half-grid wires and have top/left wiring clearance. |
| GUI-TC-148 | End-to-End Wire Creation, Connection & Lifecycle | 1. Verify clicking a pin in Select mode starts no wire.<br>2. Enter Wire mode (`w` or Connector → Wire) and verify `crosshair` cursor.<br>3. Click within `20px` of source pin (`D13`); verify pin snaps, green/orange hints appear, and dashed 0°/90° preview snaps to `10px` half-grid.<br>4. Click canvas waypoint (verify immediate solid black `#000000` `<polyline>` segment) and attempt a 180° backward click (rejected).<br>5. Click within `20px` of target pin (`A` on LED); verify wire commits orthogonally in `सम्बन्धाः[]`.<br>6. Draw a 3rd wire clicking onto the existing wire; verify `<circle class="सोल्डर-बिन्दुः" fill="#000000">` T-junction renders, and a 4th wire at that same junction is rejected.<br>7. Start another wire, click 1 waypoint, press `Escape`; verify preview is removed, clicked segment stays permanent, and mode returns to Select.<br>8. Move/rotate the LED and verify connected wire updates orthogonally.<br>9. Select & drag wire in Select mode, then delete it (`d`/`Delete` or Delete mode scissors) and verify removal. | Arduino Uno and LED placed on canvas | All wire creation, orthogonal routing, snapping, T-junction solder dot (max 3 wires), `Escape` exit, dynamic move/rotate update, and wire selection/move/delete checks pass end-to-end. |
| GUI-TC-149 | Auto-Exit Wire Mode on Connection Complete | In Wire mode (`w`), start a wire from a source pin and connect its other end to either a target pin or an existing wire | Wire mode active, 2+ components or an existing wire on canvas | Wire commits as a solid black orthogonal `<polyline>`, preview clears, and Wire mode automatically exits back to Select mode (`#circuit-canvas` loses `.तार-सक्रिय`, status bar shows `Mode: Select`). |
| GUI-TC-150 | All Component Pins Align to Canvas Dots or Half-Dots (`10px` Grid) | Place Arduino Uno, LED, and Push Button on canvas and inspect every `.पिन` absolute `(x, y)` coordinate relative to `#circuit-canvas` | Arduino Uno, LED, and Push Button on canvas | Every pin center on every component satisfies `Math.round(x) % 10 === 0` and `Math.round(y) % 10 === 0` (landing directly on a `20px` canvas dot or `10px` half-dot) for clean orthogonal wiring. |
| GUI-TC-151 | Connect Wire Between Adjacent Analog Pins (`A2` → `A3`) | Enter Wire mode (`w`), click pin `A2` on Arduino Uno, optionally route down `20px`, then click pin `A3` on the same Arduino Uno | Arduino Uno on canvas | Solid black (`#000000`) orthogonal `<polyline>` connects `A2` center to `A3` center, preview clears, and Wire mode automatically exits to `Mode: Select`. |
| GUI-TC-152 | Connect `D5~`, `D6~`, `D7`, and `D8` Together & Verify Solder Dots | Wire `D5~` → `D8` via a horizontal bus `20px` above the top header, then wire `D6~` up `20px` onto the bus and `D7` up `20px` onto the bus | Arduino Uno on canvas | All 4 pins (`D5~`, `D6~`, `D7`, `D8`) connect cleanly on the shared bus, and solid black T-junction solder dots (`<circle class="सोल्डर-बिन्दुः" fill="#000000">`) render at both `D6~` and `D7` bus junctions. |
| GUI-TC-153 | Originate Wire from Existing Wire with Solder Dot (Max 3 Wires) | 1. In Wire mode (`w`), click a free point on an existing wire (no other wire attached at that point) and connect to `D4`.<br>2. In Wire mode (`w`), attempt to originate a wire from an existing 3-wire solder dot junction. | Existing wire & 3-wire junction on canvas | 1. Wire originates cleanly from the existing wire, connects to `D4`, renders a solid black solder dot (`<circle class="सोल्डर-बिन्दुः">`) at the origin point, and exits Wire mode.<br>2. Originating a 4th wire at an existing 3-wire junction is rejected (no preview started). |
| GUI-TC-154 | Dynamic Canvas & Wire Area Auto-Expansion | In Wire mode (`w`), start a wire and route waypoints beyond the initial `2400×1600` canvas bounds (e.g., `x = 2500`, `y = 1700`) | Arduino Uno on canvas | `#circuit-canvas` automatically expands `minWidth > 2500px` and `minHeight > 1700px` (snapped to `20px` dot grid) so the wire and `#wire-layer` are never clipped. |
| GUI-TC-155 | No Component Overlap & `>= 50px` Clearance | 1. Drop a new component directly on top of (or within `50px` of) an existing component.<br>2. Verify every pair of placed components on canvas maintains `>= 50px` clearance (zero overlap). | 2+ components on canvas | Dropped component auto-places at the nearest `20px`-aligned slot with `>= 50px` clearance from all existing components; dragging into a `50px` exclusion zone is blocked. |
| GUI-TC-156 | Solder Dot at Corner-on-Bus / Overlapping Collinear T-Junction | Connect a horizontal bus across `D5~`–`D8` and attach another wire whose L-corner vertex meets the top of `D8` (overlapping collinearly with the bus) | Arduino Uno with `D5~`–`D8` bus on canvas | A solid black solder dot (`<circle class="सोल्डर-बिन्दुः" fill="#000000">`) renders at `D8`'s top T-junction (3 distinct outgoing directions: left, right, down). |
| GUI-TC-157 | No Spurious Solder Dot on Single Wire or L-Corner | Inspect every rendered `.सोल्डर-बिन्दुः` on `#wire-layer` across all committed wires | Multiple wires and junctions on canvas | Every solder dot sits at a true 3-direction T-junction (`dirs.size === 3`); zero solder dots render on straight single wires or 2-direction L-corners. |
| GUI-TC-158 | `20px` Orthogonal Pin Lead-Out & No Junction/Solder Dot Within `20px` of Object | 1. Inspect every committed wire connected to a pin: verify first/last orthogonal segment is `>= 20px` before any bend.<br>2. Verify zero `.सोल्डर-बिन्दुः` render strictly inside `< 20px` of any component.<br>3. Attempt to originate a wire-to-wire junction `10px` from a component edge. | Arduino Uno with wires and junctions on canvas | Every pin has at least a `20px` orthogonal lead-out segment before bending/branching; no solder dot sits within `< 20px` of any object; wire-to-wire origin inside `< 20px` of an object is rejected. |
| GUI-TC-159 | Post-Move & Post-Rotate Full Rule Compliance | After drawing wires, move and rotate a connected component (`LED`) and re-verify all placement, wiring, lead-out, and solder-dot rules across the entire canvas | Circuit with placed components, wires, and T-junctions | After move and rotate: all components remain snapped to `20px` dots with `>= 50px` clearance, all wires remain solid black strict 0°/90° orthogonal `<polyline>`s with `>= 20px` pin lead-outs, and every solder dot remains at a true 3-direction T-junction outside `< 20px` of every object. |
| GUI-TC-160 | Wire-Over-Object Selection Priority & Exclusive Object Selection | 1. With a wire crossing over an object (`Arduino Uno`), click the wire at a point inside the object's bounding box.<br>2. Click anywhere else on the object's body (not on a wire). | Wire crossing over Arduino Uno in Select mode | 1. Clicking the wire selects **only that wire** (`.चयनित-तार`) and does **not** select the underlying object (`.चयनित`).<br>2. Clicking anywhere else on the object selects **only that object** (`.चयनित`) and clears wire selection. |
| GUI-TC-161 | Rotate & Auto-Nudge on Overlap / `< 50px` Vicinity | Select a rectangular component (`Arduino Uno` at `(40, 40)`) whose `90°` rotated bounding box would violate `< 40px` canvas edge or `< 50px` clearance from another object, and click **Rotate CW** | Multiple components on canvas | Component rotates to `90°`, automatically nudges to the nearest `20px`-aligned grid slot where its rotated bounding box maintains `>= 40px` canvas margin and `>= 50px` clearance from every other object, and reroutes connected wires. |
| GUI-TC-162 | Sources Sidebar: Round Voltage Source & GND Symbol | 1. Inspect **Sources** sidebar collection for round Voltage Source (`wokwi-vcc`) and Ground (`wokwi-gnd`).<br>2. Drop both onto canvas; verify `20px` dot-grid pin alignment (`+` at `(20, 0)`, `−` at `(20, 60)` on Voltage Source; `GND` at `(20, 0)` on Ground). | Circuit tab active | Both power symbols render under **Sources**; Voltage Source renders as a circle with `+` and `−` markings and two `20px`-aligned terminals, and GND renders with a `20px`-aligned top pin. |
| GUI-TC-163 | Resizable Sidebar (`68px`–`100px`) | Drag `#sidebar-resizer` right by `+80px` (beyond max) and then left by `-80px` (below min) | Circuit tab active | Sidebar width clamps cleanly at `100px` max and `68px` min (`col-resize` cursor on handle). |
| GUI-TC-164 | Voltage Source Round Symbol & Polarity Terminals | Place a Voltage Source (`wokwi-vcc`) on canvas and inspect its SVG elements | Circuit tab active | SVG contains a `<circle>` body, visible `+` and `−` polarity markings, and two connectable `.पिन` terminals (`data-pin="+"` at top, `data-pin="-"` at bottom) aligned to the `20px` dot grid. |
| GUI-TC-165 | Non-Editable On-Canvas Voltage Label & No Topbar Input | Place and select a Voltage Source (`wokwi-vcc`) on canvas; inspect `#canvas-toolbar` and the source SVG | Voltage Source placed and selected | Voltage value (default `5V`) displays as a non-editable `<text class="विभव-पाठः">` beside the symbol; `#canvas-toolbar` contains **no** voltage input control. |
| GUI-TC-166 | Press `Q` on Selected Voltage Source Opens Properties Dialog | Select a Voltage Source (`wokwi-vcc`) and press `q` (or `Q`) | Voltage Source selected | Modal dialog (`#property-dialog`, title `"Voltage Source Properties"`) opens, pre-filled with the source's current voltage value (`5`). |
| GUI-TC-167 | Update Voltage via `Q` Dialog (Apply) | Open `#property-dialog` via `Q`, change `#prop-voltage-input` to `3.3`, and click **Apply** (`#prop-apply-btn`) | Dialog open for Voltage Source | Dialog closes, `dataset.voltage` updates to `"3.3"`, and the non-editable on-canvas label updates to `"3.3V"`. |
| GUI-TC-168 | Cancel / Escape in Properties Dialog Preserves Value | Open `#property-dialog` via `Q`, type `12`, then click **Cancel** (or press `Escape`) | Dialog open for Voltage Source (`3.3V`) | Dialog closes without modifying the source; `dataset.voltage` remains `"3.3"` and on-canvas label stays `"3.3V"`. |
| GUI-TC-169 | Press `Q` with No Voltage Source Selected Does Nothing | Deselect all components (or select an LED/Arduino Uno) and press `q` | No Voltage Source selected | `#property-dialog` remains hidden/closed. |
| GUI-TC-170 | Right-Click Context Menu on Voltage Source | Right-click (`contextmenu`) on a placed Voltage Source | Voltage Source on canvas | Browser default menu is suppressed; custom context menu (`#context-menu`) opens at the click coordinates displaying a **Details** menu item. |
| GUI-TC-171 | Right-Click → Details Opens Same Properties Dialog & Updates Voltage | Right-click a Voltage Source, click **Details** in `#context-menu`, set voltage to `9`, and click **Apply** | Voltage Source on canvas | Context menu closes, `#property-dialog` opens pre-filled with current voltage, and clicking **Apply** updates `dataset.voltage` to `"9"` and on-canvas label to `"9V"`. |
| GUI-TC-172 | Dismiss Context Menu on Outside Click / Escape | Right-click a Voltage Source to open `#context-menu`, then click empty canvas (or press `Escape`) | Context menu visible | `#context-menu` closes cleanly without opening `#property-dialog`. |
| GUI-TC-173 | Independent Voltages for Multiple Voltage Sources & Wiring (`+` / `−`) | Place two Voltage Sources on canvas, set Source 1 to `5V` and Source 2 to `3.3V`, and wire Source 1 `+` to Arduino `VIN` and `−` to `GND` | Circuit tab active | Each Voltage Source retains its own independent voltage label (`5V` vs `3.3V`), and both `+` and `−` terminals wire cleanly with `>= 20px` orthogonal lead-outs. |
| GUI-TC-174 | Full Visibility of Decimal Voltage Labels (`5.1V`, `12.5V`) | Set a placed Voltage Source's voltage to `5.1` (`5.1V`) and inspect `.विभव-पाठः` bounding box vs the parent SVG box and `overflow` style | Voltage Source on canvas | `.विभव-पाठः` text (`"5.1V"`) fits completely inside the `80×60` SVG (`labelRect.right <= svgRect.right`) and `.कैनवास-घटकम्` has `overflow: visible` so decimal/multi-digit labels are never clipped. |
| GUI-TC-175 | Top Toolbar `Create` Menu Contains `Label (L)` | Click **Create** (`#create-menu-btn`) in the top `<toolbar>` | App loaded | Dropdown menu `#create-menu` opens and displays **Label (L)** (`#create-label-btn`). |
| GUI-TC-176 | `Create → Label` Opens Wire Label Dialog | Click **Create** → **Label (L)** in the top toolbar | App loaded | Modal dialog `#label-dialog` (*"Create Wire Label"*) opens with `#label-name-input` focused. |
| GUI-TC-177 | `l` Shortcut Opens Same Wire Label Dialog | Close dialog, focus canvas, and press `l` (or `L`) | Circuit tab active | The exact same `#label-dialog` opens with `#label-name-input` ready for entry. |
| GUI-TC-178 | Confirming Label Name Enters Label Mode with `A` Symbol | Enter `"CLK"` in `#label-name-input` and click **OK** (`#label-apply-btn` or press `Enter`) | `#label-dialog` open | Dialog closes, canvas enters Label mode (`#circuit-canvas.नामपट्टिका-सक्रिय`, status bar `Mode: Label`), and a floating **`A` symbol** (`.नामपट्टिका-पूर्वावलोकन` displaying `A` + `CLK`) follows the cursor. |
| GUI-TC-179 | Attach Wire Label by Clicking Any Wire | In Label mode (`"CLK"`), click directly on (or within `12px` of) a committed wire | Label mode active, wire on canvas | Permanent wire label `<g class="तार-नामपट्टिका">` showing `"CLK"` attaches to the clicked wire, floating `A` symbol disappears, and mode returns to `Mode: Select`. |
| GUI-TC-180 | Clicking Empty Canvas Does Not Attach Label | In Label mode (`"NET1"`), click empty canvas far from any wire | Label mode active | No label is created on empty canvas; Label mode and floating `A` symbol remain active until attached to a wire or cancelled. |
| GUI-TC-181 | `Escape` Cancels Label Mode & Dialog Cancel | 1. Open `#label-dialog` and click **Cancel** (or press `Escape`).<br>2. Enter `"TMP"` to enter Label mode, then press `Escape`. | Circuit tab active | 1. Dialog closes without entering Label mode.<br>2. Floating `A` symbol clears, no label is attached, and mode returns to `Mode: Select`. |
| GUI-TC-182 | Attached Label Moves & Deletes with Its Wire | Drag a labeled wire (or delete it via `Delete`) | Wire with attached `"CLK"` label | Dragging the wire shifts its attached label by the same `(dx, dy)`; deleting the wire also removes its attached label. |
| GUI-TC-183 | Canvas Toolbar Order (`View ▾` → `Create ▾` → `Select`) & View Menu | Inspect `#canvas-toolbar` visual order of `#view-menu-btn`, `#create-menu-btn`, `#select-btn` and click **View → Reset Zoom (100%)** after zooming | Circuit tab active | `#view-menu-btn` appears before `#create-menu-btn`, which appears before `#select-btn` in `#canvas-toolbar`; View menu opens and resets zoom to `100%`. |
| GUI-TC-184 | View Menu `Toolbar` Checkbox Hides/Shows Side Toolbar | Open **View ▾**, verify `#view-toolbar-chk` is default checked, uncheck it, inspect computed `display` and bounding width of `#component-sidebar` and `#sidebar-resizer`, then re-check it | Circuit tab active | Default checked with `#component-sidebar` rendered (`width >= 68px`); unchecking sets `display: none` and `width === 0` on both `#component-sidebar` and `#sidebar-resizer`; re-checking restores both (`width >= 68px`). |
| GUI-TC-185 | View Menu `Highlight connectivity` Checkbox | Open **View ▾**, verify `#view-connectivity-chk` is default unchecked, check it, then uncheck it | Circuit tab active | Default unchecked; checking adds `.सम्पर्क-प्रकाशनम्` to `#circuit-canvas` and renders dashed flightlines (`.सम्पर्क-रेखा`) between same-label wires; unchecking removes both. |
| GUI-TC-186 | Hover-Only Case-Sensitive Connectivity Flightlines & Highlight | Attach `"NET_A"` to two wires and `"net_a"` to a third wire; check **View → Highlight connectivity** (`#view-connectivity-chk`); verify before hover; hover mouse within `12px` of one `"NET_A"` wire; then move mouse away to empty canvas | 3 committed wires on canvas | Before hovering, zero `.सम्पर्क-रेखा` flightlines are shown. Hovering near one `"NET_A"` wire highlights (`.सम्पर्क-सक्रिय`) both `"NET_A"` wires (not `"net_a"`) and renders a dashed `<line class="सम्पर्क-रेखा">` between them. Moving the mouse away immediately clears all flightlines and highlights. |
| GUI-TC-187 | Connectivity Flightlines Reflect Label Rename, Wire Move & Delete | With **Highlight connectivity** checked, drag a `"NET_A"` wire, then hover near `"NET_A"` again | Highlight connectivity checked with 2 `"NET_A"` wires | Hovering after moving a labeled wire renders the flightline at the updated wire/label coordinates; unchecking **Highlight connectivity** disables hover flightlines completely. |
| GUI-TC-188 | Double-Click Attached Wire Label to Edit | Double-click an attached `<g class="तार-नामपट्टिका">` (`"NET_A"`), change the text in `#label-name-input` to `"NET_Z"`, and click **OK** | Labeled wire on canvas | `#label-dialog` opens pre-filled with `"NET_A"`; clicking **OK** updates `dataset.label` and `<text>` to `"NET_Z"` in place without entering Label placement mode, and refreshes connectivity flightlines. |
| GUI-TC-189 | Create Wire Anywhere on Empty Canvas (Subject to Object Conditions) | In Wire mode (`w`), click an empty canvas point (`(900, 120)`) outside `< 20px` of any component, click a second point `(1020, 120)`, and press `Escape` | Circuit tab active | Wire starts on empty canvas (`10px` half-grid snapped), commits a permanent solid black orthogonal `<polyline>` segment in `सम्बन्धाः[]`, and exits Wire mode cleanly (while clicks strictly within `< 20px` of an object remain blocked). |
| GUI-TC-190 | Toolbar Save Button Opens `.ped` Save Dialog | Click **💾 Save** (`#save-ped-btn`) in top `<toolbar>`, verify `#save-ped-dialog` prompts for Name, Author, Description, then click **Cancel** | Circuit tab active | Dialog opens with `#ped-name-input`, `#ped-author-input`, `#ped-desc-input`, and green **Save** button; clicking **Cancel** closes without saving. |
| GUI-TC-191 | Save Circuit as `.ped` Format with Unique IDs & Coordinates | Open `#save-ped-dialog`, enter Name `"demo_mcu"`, Author `"Tester"`, Description `"LED test"`, and click **Save** | Components, wires, labels, and solder dots on canvas | Generates valid `.ped` JSON (`format: "ped"`, `version: "1.0"`) containing metadata, canvas bounds, unique IDs and exact `(x, y)` coordinates for all objects, wires, labels, and solder dots; updates toolbar title to `"demo_mcu.ped"`. |
| GUI-TC-192 | Toolbar Import Button Filters `.ped` Files | Inspect `#import-ped-btn` and `#ped-file-input` in `<toolbar>` | App loaded | **📂 Import** button is visible in `<toolbar>` and `#ped-file-input` has `accept=".ped"`. |
| GUI-TC-193 | `.ped` Export → Import → Re-Export Round-Trip Identity | Export current canvas to `ped1`, import `ped1` via `_ped_आयातम्(ped1)`, then re-export `ped2` and compare | Circuit with objects, wires, labels, voltage source, and solder dots | `ped2.objects`, `ped2.wires` (IDs, `from`/`to`, `points`, `labels`), `ped2.solderDots`, and `ped2.canvas` are 100% identical to `ped1`. |
| GUI-TC-194 | `Ctrl+A` Selects All Workspace Elements | Press `Ctrl+A` in the Circuit workspace | Multiple components and wires on canvas | Every `.कैनवास-घटकम्` receives `.चयनित` and every committed wire receives `.चयनित-तार` (`Mode: Select`). |
| GUI-TC-195 | Icon-Only Check & Save, Save, and Import Buttons with Tooltips | Inspect `#check-save-btn`, `#save-ped-btn`, `#import-ped-btn` in `#canvas-toolbar` and click `#check-save-btn` | Circuit with objects and wires on canvas | All 3 buttons render icon-only (`<svg>` with no text), carry English `title` and `data-tooltip` attributes, appear before **View ▾**, and clicking **Check and Save** runs `_परिपथ_परीक्षणम्()`, shows `#erc-toast`, and opens `#save-ped-dialog`. |
