# Frontend GUI Architecture

## 1. Overview

This document defines the **Frontend GUI** architecture based on [top_level_architecture.md](../top_architecture/top_level_architecture.md).

- **Role**: Presentation-only English UI layer. Zero simulation logic runs in the browser.
- **Identifiers**: All internal classes, functions, and variables use Sanskrit Devanagari script; all user-facing labels, tooltips, and controls are in **English**.
- **Reference**: Modeled after Wokwi's open-source **wokwi-elements** (MIT, lit-element Web Components) which provide presentation only — simulation logic is the backend's job.
- **UI Reference**: **Cadence Virtuoso Schematic Editor** (schematic editing ergonomics, modal tools, orthogonal 0°/90° wiring, T-junction solder dots, scissors delete mode, live `(X, Y)` coordinate & mode status bar) combined with **Wokwi** visual Arduino components.

---

## 1.1 Wokwi-Style User Workflow (Usage Guide)

The GUI is designed so anyone familiar with **Wokwi** can build, wire, and simulate an Arduino circuit immediately:

1. **Build the Circuit**: Drag **one or more Arduino Uno boards**, **LEDs**, and **Push Buttons** from the left `<component-sidebar>` onto the dot-grid `<circuit-canvas>` (or load a saved `परिपथवर्णनम्.json`). Each placed board gets a unique ID (`uno1`, `uno2`, …) with independent pins and firmware.
2. **Position & Edit**: Click any part to select it, drag to reposition, rotate with `r` / `Shift+r` (or toolbar buttons), zoom with `Ctrl +` / `Ctrl −`, and delete with `d` / `Del`.
3. **Wire Pins (Wire Mode)**: Press `w` (or click **Wire** under **Connector** in the sidebar) to enter Wire mode (`crosshair` cursor). Click on or within `20px` of any gold pin to anchor the wire; valid target pins pulse green and already-connected pins glow orange. Click on the canvas to commit permanent solid black (`#000000`) 0°/90° orthogonal segments snapped to the `10px` half-grid, then click a destination pin (or an existing wire to form a T-junction solder dot, max 3 wires) to complete. Press `Esc` to discard only the uncommitted preview and return to Select mode. Moving or rotating a part automatically updates its connected wires.
4. **Upload Firmware**: Click **Upload .hex** in the top toolbar to load a compiled Arduino `.hex` file.
5. **Run & Interact**: Click **▶ Start** (or **↷ Step** / **↺ Reset**). Press and hold the **Push Button** on the canvas (or its keyboard shortcut) and observe the external **LED** and on-board **L / RX / TX / PWR** LEDs update in real time.
6. **Monitor & Inspect**: Hover over any pin or wire to see its live state (`HIGH` / `LOW` / `Floating`) and net name. View UART output and send input in the collapsible **Serial Monitor** below the canvas.

---

## 2. Page Layout (Wokwi Reference)

The page follows Wokwi's **two-panel split layout**:

```
┌──────────────────────────────────────────────────────────────────────────┐
│  [Logo]  [Save] [⌄] [Share]   Project Title / Author   [Docs] [☾] [Sign In] │  ← Top Bar
├──────────────────────────────────┬───────────────────────────────────────┤
│  [sketch.ino] [diagram.json]    │  Simulation    Description           │  ← Tab bars
│  [Library Manager] [▼]          │  [▶ Start] [＋ Add Part] [⋮ Menu]    │
├──────────────────────────────────┤                                       │
│                                  │                                       │
│                                  │     ┌──────────────────┐              │
│   Code Editor                    │     │   Arduino Uno    │              │
│   (Monaco / CodeMirror)          │     │   ┌──┐  ⬤ LED    │              │
│                                  │     │   │IC│           │              │
│                                  │     │   └──┘  [BTN]    │              │
│                                  │     └──────────────────┘              │
│                                  │          │ wires │                    │
│                                  │          ▼       ▼                    │
│                                  │     ⬤ LED (ext)  [Push Button]       │
│                                  │                                       │
│                                  ├───────────────────────────────────────┤
│                                  │  Serial Monitor (auto-show on output)│
│                                  │  [Type here...           ] [Send]    │
│                                  │  Newline: [LF ▼]  Baud: 9600        │
├──────────────────────────────────┴───────────────────────────────────────┤
│  Status: Running  │  Time: 1.500 000 s  │  16 MHz  │  Connected        │  ← Status Bar
└──────────────────────────────────────────────────────────────────────────┘
```

### 2.1 Layout Regions

| Region | Wokwi Equivalent | Our Implementation | Notes |
|--------|------------------|--------------------|-------|
| **Top Bar** | Logo + Save + Share + project title + Docs + dark mode + Sign In | `<toolbar>`: Logo, project name, Upload .hex, Help, About | No auth/save/share in MVP (local-only) |
| **Left Panel / Workspace Tabs** | Code editor with tabs (`sketch.ino`, `diagram.json`) | `<workspace-tabs>`: Switchable tabs for **Circuit** (Canvas), **Firmware** (Code / `.hex` editor), and **Debug** (CPU registers, GPIO pins, breakpoints, call/event log) | Keeps Circuit, Firmware editing, and Debugging organized in one clean Wokwi-like interface |
| **Right Panel** | Simulation canvas + controls | `<sim-panel>`: simulation controls + circuit canvas | Primary panel; in MVP this is full-width (no left editor panel) |
| **Sim Controls** | Green ▶ play circle, Blue ＋ add part, ⋮ three-dot menu | `<sim-controls>`: Start/Stop/Step/Reset buttons, Speed dropdown, Upload .hex | Interactive controls matching Wokwi's play/stop flow |
| **Component Sidebar** | Modal parts picker ("Add a new part") | `<component-sidebar>`: Persistent left icon-only palette (Board, Input, Output, Connector) | Always-visible drag-and-drop palette for faster circuit building |
| **Circuit Canvas** | Light gray dot-grid background, SVG components, click-to-wire, pan/zoom | `<circuit-canvas>`: Interactive SVG canvas + `<canvas-toolbar>` (Rotate, Zoom, Delete) | Supports both drag-and-drop editing and loading `परिपथवर्णनम्.json` |
| **Serial Monitor** | Below canvas, auto-shows on serial output, resizable | `<serial-monitor>`: below canvas, same auto-show behavior | Matches Wokwi's serial monitor |
| **Status Bar** | (Wokwi shows simulation time in the control area) | `<status-bar>`: sim state, virtual time, clock speed, connection status | We add more info than Wokwi shows |

### 2.2 Panel Behavior

- **MVP: Single-panel mode** — Since we load `.hex` files (no code editor), the simulation panel occupies the **full viewport width** below the toolbar.
- **Future: Two-panel split** — If a diagram.json viewer or code editor is added, the left panel appears with a **draggable vertical divider** (Wokwi uses CSS `resize` or a drag handle).
- **Serial Monitor** slides up from the bottom of the simulation panel. It is **collapsible** (drag handle or toggle button) and starts hidden when `प्रदर्शनम् = "auto"`.

### 2.3 Wokwi Parts Picker (Future Reference)

Wokwi's "Add a new part" button opens a **dark overlay modal** with:
- Search field at top
- Categorized list: Basic (LED, Pushbutton, Pushbutton 6mm, Resistor), Display (RGB LED, SSD1306, LCD 16x2, etc.), Input, Communication, etc.
- Each item shows an avatar image + name
- Clicking adds the part to the canvas at a default position

**MVP**: Not implemented — circuit is loaded from `परिपथवर्णनम्.json`. Parts picker is a future feature for circuit editing mode.

### 2.4 Color Theme

| Element | Light Theme | Dark Theme (Wokwi default) |
|---------|------------|---------------------------|
| Top bar background | `#2196F3` (blue) | `#1565C0` (dark blue) |
| Editor background | `#FFFFFF` | `#1E1E1E` |
| Canvas background | `#E8E8E8` (light gray) | `#2D2D2D` (dark gray) |
| Parts picker bg | — | `#333333` |
| Serial monitor bg | `#FFFFFF` | `#1E1E1E` |
| Status bar bg | `#F5F5F5` | `#252525` |
| Text (primary) | `#212121` | `#E0E0E0` |
| Accent color | `#4CAF50` (green, play button) | Same |
| Add part button | `#2196F3` (blue) | Same |
| Wire default | `#000000` (solid black orthogonal `<polyline>`) | `#E0E0E0` (future dark mode) |

**MVP**: Start with **light theme only** (matches most educational contexts). Dark mode is a future enhancement. Use CSS custom properties (`--canvas-bg`, `--text-primary`, etc.) from the start so theming is a property swap.

---

## 3. Component Hierarchy

```text
<app-shell> (English UI Frame — top-level layout, full viewport)
│
├── <toolbar>                   (Top bar: Logo, Upload Firmware, Help, About)
│
├── <sim-controls>              (Wokwi-style circular control buttons)
│   ├── [▶ Start] green circle button (Wokwi style)
│   ├── [⏹ Stop] / [⏸ Pause] red circle button (visible only when running)
│   ├── [↷ Step] single-instruction step (visible when paused)
│   ├── [↺ Reset] reset simulation
│   ├── Speed: [1x ▼]  dropdown (1x, 2x, 4x, 0.5x)
│   └── [Upload Firmware] file picker (.hex)
│
├── <workspace-tabs>            (Tab bar: [Circuit] [Firmware] [Debug])
│   ├── Tab 1: Circuit          (<canvas-toolbar> + <component-sidebar> + <circuit-canvas>)
│   ├── Tab 2: Firmware         (<firmware-editor>: Embedded C code editor + Converted Intel .hex viewer + Load/Upload .hex)
│   └── Tab 3: Debug            (<debug-panel>: CPU registers R0–R31, PC/SP/SREG, GPIO states, breakpoints, event log)
│
├── <canvas-toolbar>             (Sticky canvas editing toolbar — above canvas, below sim-controls)
│   ├── [📂]             Import (.ped) — icon-only with tooltip
│   ├── [💾]             Save (.ped) — icon-only with tooltip
│   ├── [✓💾]           Check and Save (.ped) — icon-only with tooltip, runs ERC rule check & opens Save dialog
│   ├── [View ▾]         Dropdown menu (Toolbar ☑, Highlight connectivity ☐, Zoom In, Zoom Out, Reset Zoom 100%)
│   ├── [Create ▾]       Dropdown menu (Label (L), Wire (W))
│   ├── [↖ Select]       Exit Wire/Label/Delete mode into Select mode (Esc)
│   ├── [↻ Rotate CW]    Rotate selected component 90° clockwise (r)
│   ├── [↺ Rotate CCW]   Rotate selected component 90° counter-clockwise (R / Shift+r)
│   ├── [🔍+ Zoom In]    Zoom canvas in (Ctrl +)
│   ├── [🔍− Zoom Out]   Zoom canvas out (Ctrl -)
│   └── [🗑 Delete]      Delete selected component/wire or enter Delete mode (d)
│
├── <content-area>              (Horizontal split: sidebar + canvas)
│   │
│   ├── <component-sidebar>         (Left sidebar — SVG-only component palette)
│   │   ├── Organized into collapsible collections:
│   │   │   ├── 📋 **Board**      — Arduino Uno
│   │   │   ├── 📥 **Input**      — Push Button
│   │   │   ├── 📤 **Output**     — LED
│   │   │   ├── ⚡ **Sources**    — Voltage Source (`wokwi-vcc`, configurable voltage), Ground (`wokwi-gnd`)
│   │   │   └── 🔗 **Connector**  — Wire (`w` shortcut), Resistor (future)
│   │   ├── Each item shows **only the SVG icon** (no text in card)
│   │   ├── On hover: tooltip shows component name + short description
│   │   └── All component items are draggable SVG components (HTML5 drag-and-drop); Wire enters wire mode on click or `w` shortcut
│   │
│   └── <circuit-canvas>            (SVG rendering area — drop target, dot grid background)
│       ├── <arduino-board>         (Arduino Uno R3 SVG — realistic pinout)
│       │   ├── Top-left header:    RX/D0, TX/D1, D2, D3~, D4, D5~, D6~, D7 (8 digital pins)
│       │   ├── Top-right header:   D8, D9~, D10~, D11~, D12, D13, GND, AREF, SDA, SCL (10 pins)
│       │   ├── Bottom-left header: IOREF, RESET, 3.3V, 5V, GND, GND, VIN (7 power pins)
│       │   ├── Bottom-right header: A0, A1, A2, A3, A4, A5 (6 analog pins)
│       │   ├── Board features:     USB-B, DC barrel jack, ATmega328P IC, 16MHz crystal,
│       │   │                       RESET button, ICSP header (2×3), 4 mounting holes
│       │   └── On-board LEDs:      PWR (green), L/D13 (yellow), TX (green), RX (green)
│       │
│       ├── <led-element>           (External LED: color, glow, brightness)
│       │   ├── 2 pins: Anode (A), Cathode (K) — bottom, equidistant
│       │   ├── Flat edge on cathode side
│       │   └── Glow effect (CSS/SVG filter, color from गुणाः.वर्णः)
│       │
│       ├── <pushbutton-element>    (Tactile button: press/release, keyboard shortcut)
│       │   ├── 2 pins: pin 1 (top), pin 2 (bottom) — equidistant from center
│       │   ├── Button cap (concentric circles, color from गुणाः.वर्णः)
│       │   └── Label overlay (from गुणाः.अभिलेखः)
│       │
│       └── <wire-layer>            (SVG `<polyline>` elements for सम्बन्धाः + `<circle class="सोल्डर-बिन्दुः">` T-junction solder dots)
│           └── Per wire: solid black (`#000000`) 0°/90° orthogonal `<polyline>`, `10px` half-grid snapped, drawn in Wire mode (`w`)
│
├── <serial-monitor>            (UART TX/RX terminal)
│   ├── Output area (scrollable, monospace text)
│   ├── Input field + Send button
│   ├── Baud rate display (auto-detected)
│   └── Settings: Newline mode (LF/CR/CRLF/None), Auto-scroll, Clear
│
└── <status-bar>                (Bottom bar)
    ├── Simulation state: "Stopped" / "Running" / "Paused"
    ├── Virtual time: कालः formatted as "0.000 000 s"
    ├── Clock speed: "16 MHz"
    ├── Connection status: "Connected" / "Disconnected"
    └── Firmware info: "blink.hex (2048 bytes)"
```

---

## 4. Rendering & Update Pipeline

### 4.1 State Update Cycle

```
Backend emits स्थिति_अद्यतनम् (throttled ~80 fps, ~12.5 ms)
  │
  ▼
संवादः.onMessage() parses JSON-RPC
  │
  ▼
दशाकोषः.अद्यतनम्(params)
  ├── Diffs पिनाः against cached pin states
  ├── Diffs घटकाः against cached component states
  ├── Diffs सूचकदीपाः against cached LED states
  └── For each changed key → notify subscribed elements
      │
      ▼
      Element.स्थिति_परिवर्तनम्(newState)
        ├── <led-element>: update fill color / glow filter opacity
        ├── <arduino-board>: update L/RX/TX LED indicator SVGs
        └── <pushbutton-element>: update pressed/released visual
      │
      ▼
      requestAnimationFrame batches DOM/SVG mutations
        └── Browser composites and paints
```

### 4.2 Rendering Technologies

| Element | Rendering Approach | Why |
|---------|-------------------|-----|
| `<arduino-board>` | Inline SVG | Crisp at any zoom; pin positions are precise coordinates |
| `<led-element>` | SVG circle + radial gradient filter | Smooth glow effect; color-parameterized |
| `<pushbutton-element>` | SVG rectangle + circle cap | Simple shape; CSS transition for press animation |
| `<wire-layer>` | SVG `<polyline>` + `<circle class="सोल्डर-बिन्दुः">` | Solid black (`#000000`) 0°/90° orthogonal routing + T-junction solder dots |
| `<serial-monitor>` | HTML `<pre>` / `<textarea>` | Monospace text; scrollable; standard form input |
| `<sim-controls>` | HTML `<button>` / `<input>` | Standard form elements; no SVG needed |

### 4.3 LED Glow Effect

```svg
<filter id="glow">
  <feGaussianBlur stdDeviation="4" result="blur" />
  <feMerge>
    <feMergeNode in="blur" />
    <feMergeNode in="SourceGraphic" />
  </feMerge>
</filter>

<circle cx="10" cy="10" r="8"
  fill="var(--led-color)"
  filter="url(#glow)"
  opacity="var(--led-brightness)" />
```

- `--led-color`: Set from `गुणाः.वर्णः` (or `प्रकाशवर्णः` for glow override)
- `--led-brightness`: 0 (off) or 1 (on); future: 0.0–1.0 for PWM

---

## 5. Serial Monitor Detail

### 5.1 Layout

```
┌─────────────────────────────────────────────────┐
│ Serial Monitor                    [Clear] [⚙]  │
├─────────────────────────────────────────────────┤
│                                                 │
│ Hello World                                     │
│ Button pressed!                                 │
│ LED ON                                          │
│                                          (auto↓)│
├─────────────────────────────────────────────────┤
│ [Type here...                    ] [Send]       │
│ Newline: [LF ▼]  Baud: 9600 (auto-detected)    │
└─────────────────────────────────────────────────┘
```

### 5.2 Configuration

Driven by `क्रमदर्शकम्` section of `परिपथवर्णनम्.json`:

| Config Key | Devanagari | Values | Default | Behavior |
|-----------|-----------|--------|---------|----------|
| display | `प्रदर्शनम्` | `"auto"`, `"always"`, `"never"`, `"plotter"`, `"terminal"` | `"auto"` | When to show the serial monitor panel |
| newline | `नवपङ्क्तिः` | `"lf"`, `"cr"`, `"crlf"`, `"none"` | `"lf"` | Appended to user input on Send |
| collapse | `संक्षिप्तम्` | `true`, `false` | `false` | Start the panel collapsed |
| convertEol | `पङ्क्तिअन्तपरिवर्तनम्` | `true`, `false` | `false` | Convert EOL characters (terminal mode only) |

### 5.3 Display Modes
- **auto**: Shows when serial output is received
- **always**: Always visible
- **never**: Hidden (serial still functions, just not displayed)
- **plotter**: Serial Plotter mode — parses comma-separated numbers and renders a live line chart (future)
- **terminal**: Full terminal emulation (future, would use xterm.js or similar)

---

## 6. Loading, Empty & Error States

### 6.1 Application States

| State | Canvas Shows | Controls | Status Bar |
|-------|-------------|----------|------------|
| **Initial (no circuit)** | Empty gray canvas with "Load a circuit to begin" placeholder text | All disabled except Upload | "No circuit loaded" |
| **Circuit loaded, no firmware** | Components and wires rendered | Upload enabled, Start/Step disabled (tooltip: "Load firmware first") | "Stopped — No firmware" |
| **Circuit loaded, firmware loaded** | Components and wires rendered | Start/Step enabled | "Stopped — blink.hex (2048 bytes)" |
| **Running** | Components animate (LED glow, etc.) | Stop enabled, Start disabled | "Running — 1.500 000 s" |
| **Paused** | Frozen at current state | Start/Step/Reset enabled, Stop disabled | "Paused — 1.500 000 s" |
| **Disconnected** | Frozen at last known state, dimmed overlay | All disabled except Reset | "Disconnected — Reconnecting..." |

### 6.2 Error Display

Errors appear as **inline toast notifications** that slide in from the top-right of the simulation panel, auto-dismiss after 5 seconds, with a close button:

| Error Source | Display |
|-------------|---------|
| Firmware parse error | Red toast: "Firmware error: Bad checksum at line 42" |
| Invalid file type | Red toast: "Only .hex files are supported" |
| WebSocket disconnect | Yellow toast: "Connection lost — reconnecting..." (persists until reconnected) |
| Backend error (JSON-RPC) | Red toast: shows error message from backend |

### 6.3 Compilation Notice

Unlike Wokwi, our simulator does **not compile code** — it loads pre-compiled `.hex` firmware. The "Upload Firmware" flow replaces Wokwi's compile-and-run flow. There is no compilation progress bar or build queue.

---

## 7. Accessibility & Internationalization

- All UI text in **English** (per AGENTS.md governance)
- Semantic HTML: buttons use `<button>`, not `<div>` with click handlers
- ARIA labels on interactive SVG elements:
  - `<pushbutton-element>`: `aria-label="Push Button (press Space to activate)"`
  - `<led-element>`: `aria-label="LED (red, off)"` / `"LED (red, on)"`
  - `<sim-controls>` buttons: `aria-label="Start Simulation"`, etc.
- Keyboard navigation: Tab through controls, Space/Enter to activate buttons
- Color contrast: LED colors chosen with sufficient contrast against canvas background
- Screen reader: Status bar announces state changes via `aria-live="polite"`

---

## 8. Pin Tooltip & Hover Behavior

When the user hovers over a **pin** on any component, a tooltip appears showing pin state:

```
┌──────────────────────────┐
│  D13 (OUTPUT)            │
│  State: HIGH             │
│  Net: दीपः1:anode        │
└──────────────────────────┘
```

| Element | Hover Behavior |
|---------|---------------|
| **Arduino pin header** | Tooltip: pin name (e.g., "D13"), direction (INPUT/OUTPUT/INPUT_PULLUP), current state (HIGH/LOW/Floating) |
| **LED anode/cathode** | Tooltip: "Anode (+)" or "Cathode (-)", connected net, state |
| **Push button pin** | Tooltip: pin name (1.l, 1.r, 2.l, 2.r), state |
| **Wire** | Highlight all wires on the same net; tooltip: net name, state |

Implementation: each component's `पिनस्थानानि()` already returns pin positions. The tooltip reads from `दशाकोषः.पिनाः` for live state. Tooltip element is a single shared `<div>` positioned absolutely at the mouse cursor.

---

## 9. Wire Routing Algorithm (Saved JSON Format)

> **Note**: Interactive canvas wiring uses **Wire mode (`w`)** with solid black (`#000000`) 0°/90° orthogonal `<polyline>` segments snapped to the `10px` half-grid and T-junction solder dots (see Section 9.1 & `GUI-ADR-011`). The hint format below applies when importing Wokwi-compatible `परिपथवर्णनम्.json` circuits.

### 9.1 Routing Hint Format (Wokwi-compatible)

Each connection in `सम्बन्धाः` is `[source, target, color, hints[]]`:

| Hint | Meaning | Example |
|------|---------|---------|
| `"v<px>"` | Vertical segment of `<px>` pixels | `"v50"` → go down 50px |
| `"h<px>"` | Horizontal segment of `<px>` pixels | `"h-100"` → go left 100px |
| `"*"` | Separator between source-side and target-side hints | Hints before `*` route from source; after `*` route from target backwards |

### 9.2 Routing Algorithm

```
तार_मार्गः(स्रोतपिन, लक्ष्यपिन, सूचनाः[]):
  1. Start at स्रोतपिन coordinates (from component's पिनस्थानानि())
  2. If सूचनाः is empty:
     a. Simple L-route: horizontal to target x, then vertical to target y
  3. If सूचनाः has hints:
     a. Split at "*" into स्रोतसूचनाः and लक्ष्यसूचनाः
     b. From स्रोतपिन, follow स्रोतसूचनाः segments (v/h)
     c. From लक्ष्यपिन, follow लक्ष्यसूचनाः segments backwards (v/h)
     d. Connect the two endpoints with an L-route
  4. Generate SVG <path> with M (move) and L (line) commands
  5. Apply stroke color from connection[2], default green
```

### 9.3 Wire Visual Properties

| Property | Value |
|----------|-------|
| Stroke width | 2.5px |
| Stroke color | Solid black (`#000000`) for interactive schematic wires (or `सम्बन्धाः[2]` when importing JSON) |
| Hover / Selected | Thickens / turns red when selected (`.चयनित-तार`) |
| Line cap / join | `round` |
| T-junction | Solid black solder dot (`<circle class="सोल्डर-बिन्दुः" r="4" fill="#000000">`), max 3 wires per junction |

---

## 10. Circuit Editing — Sidebar Drag-and-Drop, Placement & Wiring

The left **component sidebar** provides a palette of draggable parts. Users build circuits by dragging components from the sidebar onto the canvas.

### Drag-and-Drop Flow

```
1. User drags a component card from <component-sidebar>
   │  HTML5 Drag API: dragstart sets dataTransfer with component type
   │
   ▼
2. Canvas shows drop zone highlight (dashed border, light blue overlay)
   │  dragover: preventDefault() to allow drop
   │
   ▼
3. User drops on canvas
   │  drop event: read component type from dataTransfer
   │
   ▼
4. परिपथ_चित्रकः.भागयोजनम्(type, {x, y}):
   ├── Create new entry in परिपथवर्णनम्.भागाः[]
   ├── Auto-assign part ID (e.g., "दीपः1", "दीपः2")
   ├── Set position from drop coordinates (वामः, उपरि)
   ├── Apply default गुणाः for the component type
   └── Instantiate and render the custom element on canvas
```

### Sidebar Collections

Components are organized into collapsible collections. Each collection has a header label that toggles expand/collapse.

| Collection | Components | Rationale |
|------------|-----------|-----------|
| **Board** | Arduino Uno | Microcontroller boards |
| **Input** | Push Button | User input components (sensors, switches) |
| **Output** | LED | Output components (LEDs, displays, motors) |
| **Sources** | Voltage Source (`wokwi-vcc`), Ground (`wokwi-gnd`) | Round 2-terminal DC voltage source (`+`/`−`, default `5V`, editable via `Q` or right-click → **Details**) and `0V` reference GND symbol |
| **Connector** | Wire (`w`), Resistor (future) | Wire tool (click or press `w`) and passive connectors |

### Sidebar Display

- Sidebar holds SVG components (boards, inputs, outputs, passive parts) plus the **Wire** tool (`w`) under **Connector**
- Each component shows **only its SVG icon** — no text in the card
- **Tooltip on hover**: shows component name (bold) + short description
- Sidebar is narrower (icon-only width ~60px) to maximize canvas space
- SVG icons are sized consistently (40×40px) within cards
- Cards have subtle border, hover highlights blue

### Component Cards (tooltip content)

| Card | Type | Collection | Tooltip |
|------|------|------------|---------|
| Arduino Uno | `wokwi-arduino-uno` | Board | **Arduino Uno** — ATmega328P board, 31 pins |
| LED | `wokwi-led` | Output | **LED** — Light-emitting diode, 2 pins (A, K) |
| Push Button | `wokwi-pushbutton` | Input | **Push Button** — Tactile switch, 2 pins |
| Voltage Source (VCC) | `wokwi-vcc` | Sources | **Voltage Source** — Round DC source with `+` (top `(20, 0)`) and `−` (bottom `(20, 60)`) terminals, non-editable on-canvas voltage label (default `5V`); edit via `Q` or right-click → **Details** |
| Ground (GND) | `wokwi-gnd` | Sources | **Ground (GND)** — `0V` reference ground symbol (pin `GND` at `(20, 0)` on `20px` dot grid) |
| Wire | `wire-tool` | Connector | **Wire** — Click or press `w` to enter wire mode and connect pins |
| Resistor | `wokwi-resistor` | Connector | **Resistor** — Resistor (future) |

> **Wire Tool (`w`):** Available in the **Connector** sidebar collection or via the `w` shortcut. Wires are drawn as solid black (`#000000`) orthogonal `<polyline>` elements with T-junction solder dots. See [Wire Design](#wire-design-wire-mode--orthogonal-routing) below.

### Canvas Toolbar

A sticky toolbar above the canvas provides editing actions for the selected component or active mode:

| Button | Icon | Action | Shortcut |
|--------|------|--------|----------|
| Select | ↖ | Exit Wire/Delete mode and switch to Select mode | `Escape` |
| Rotate CW | ↻ | Rotate selected component 90° clockwise | `r` |
| Rotate CCW | ↺ | Rotate selected component 90° counter-clockwise | `R` (Shift+r) |
| Zoom In | 🔍+ | Zoom canvas in (scale × 1.25, up to 3.0×) | `Ctrl +` |
| Zoom Out | 🔍− | Zoom canvas out (scale × 0.8, down to 0.4×) | `Ctrl -` |
| Delete | 🗑 | Delete selected component/wire or toggle Delete mode (scissors cursor) | `d` / `Delete` |

### Pin Design Requirements

All component pins (Arduino Uno, LED, Push Button, and future parts) follow these strict rules:

1. **Equidistant spacing (ALL board & component pins — `>= 40px`)**:
   - Because pin proximity snap uses a `20px` radius, adjacent pins MUST be spaced **at least `40px` apart** (`40px` center-to-center pitch) so snap zones never overlap.
   - Every pin on the Arduino Uno board (Top header: all 18 pins `RX/D0`–`SCL`; Bottom header: all 13 pins `IOREF`–`A5`) MUST use a uniform, equidistant **`40px`** pitch with zero irregular gaps.
   - Multi-pin components (LED `A`/`K`, Push Button `1`/`2`) MUST place their pins symmetrically and aligned to the **`10px` half-dot / `20px` dot canvas grid** (`absX % 10 === 0` and `absY % 10 === 0` after `20px` component placement) so every pin on Arduino Uno, LED, and Push Button lands directly on a canvas dot or half-dot for effortless orthogonal wiring.
2. **Clear pin name marking on every pin**:
   - **Every single pin on the board and on every component MUST have its name clearly marked** right beside its pin circle (`RX/D0`, `TX/D1`, `D2`–`D13`, `GND`, `AREF`, `SDA`, `SCL`, `IOREF`, `RESET`, `3.3V`, `5V`, `VIN`, `A0`–`A5`, `A+`/`K-` on LED, `1`/`2` on Push Button) for immediate identification.
   - Labels use crisp, large monospace typography (`>= 11px` bold on board pins, `12px` bold on LED/Button at 1x zoom, rotated vertically on board headers so labels are large and never overlap adjacent pins).
   - PWM-capable pins are clearly denoted with a `~` suffix (e.g., `D3~`, `D5~`, `D6~`, `D9~`, `D10~`, `D11~`).
   - Hovering over any pin enlarges it and displays a high-contrast tooltip with the full pin name, mode (`INPUT`/`OUTPUT`/`INPUT_PULLUP`), and live logic state.
3. **High contrast visibility**: Pins are rendered as dark yellow circles (`#C8A415`) with dark brown outlines (`#7A6300`, stroke-width 1.2px). Dark yellow mimics real gold-plated header pins and provides strong contrast against both the green PCB and the grey canvas background. Pins must be clearly visible at all zoom levels.
4. **Actual GPIO mapping**: Arduino Uno pins match the real ATmega328P R3 pinout:
   - **Top-left** (8 pins): RX/D0, TX/D1, D2, D3~, D4, D5~, D6~, D7
   - **Top-right** (10 pins): D8, D9~, D10~, D11~, D12, D13, GND, AREF, SDA, SCL
   - **Bottom-left** (7 power pins): IOREF, RESET, 3.3V, 5V, GND, GND, VIN
   - **Bottom-right** (6 analog pins): A0, A1, A2, A3, A4, A5
5. **Connectable**: Every pin has CSS class `पिन` and a `data-pin` attribute with its name. On hover, pins enlarge and glow blue to indicate they accept wire connections.
6. **Wire Rendering**: Wires are drawn as solid black (`#000000`) orthogonal `<polyline>` elements in `#wire-layer` (with `<circle class="सोल्डर-बिन्दुः">` solder dots at 3-wire T-junctions) and auto-update orthogonally when components move or rotate.

### Wire Design (Wire Mode & Orthogonal Routing)

Wires are drawn as solid black (`#000000`) orthogonal `<polyline>` elements **only while Wire mode is active** (entered via **Connector → Wire** or `w`, cursor switches to `crosshair`):

1. **Start anywhere on canvas (pin, existing wire, or empty canvas — subject to object conditions)**: Clicking on or within `20px` of any pin anchors the wire start to that exact pin center and automatically enforces a **`20px` orthogonal lead-out segment** straight out of the pin before any bend or solder dot. A wire can also be started **anywhere on empty canvas or on an existing wire** at any `10px`-snapped point outside the `< 20px` vicinity of any component where `< 3` wires currently meet (rendering a solid black solder dot when branching from an existing wire).
2. **Connection hints on start**: Valid unconnected pins pulse green; already-connected pins glow orange.
3. **Orthogonal `10px` half-grid mouse follow**: A dashed preview segment follows the mouse, strictly snapped to **0° (horizontal) or 90° (vertical)** on the **`10px` half-grid** (overlapping the `20px` canvas dots or at exact `1/2` dot distance). 180° backward reversal along the previous segment is disallowed.
4. **Permanent segment on every click**: Each click on the canvas immediately makes that segment permanent as a solid black (`#000000`) `<polyline>` and continues the dashed preview from that waypoint.
5. **Click near target pin to complete (auto-exits Wire mode)**: Clicking on or within `20px` of any different pin (on another component or on the same board) snaps the second end cleanly to the target pin center, commits the wire with an automatic 90° elbow if needed, and automatically exits Wire mode back to Select mode.
6. **T-junction solder dot (max 3 wires, auto-exits Wire mode)**: Clicking an existing wire (or meeting 3 wire segments at a point) commits the wire, renders a solid black solder dot (`<circle class="सोल्डर-बिन्दुः" r="4" fill="#000000">`), and automatically exits Wire mode back to Select mode. No more than 3 wires may intersect at a single point.
7. **Escape to exit**: Pressing `Escape` deletes only the uncommitted preview segment (keeping any previously clicked solid black segments permanent) and exits Wire mode back to Select/Normal mode.
8. **Rotation-aware endpoints**: Wire endpoints are computed from the pin's local position transformed by the component's current rotation:
   ```
   absX = compX + (pinX - originX) * cos(θ) - (pinY - originY) * sin(θ) + originX
   absY = compY + (pinX - originX) * sin(θ) + (pinY - originY) * cos(θ) + originY
   ```
9. **Auto-update on move/rotate (full post-movement rule compliance)**: Whenever a component is dragged or rotated, all wires connected to its pins recalculate orthogonally with **`>= 20px` pin lead-out stubs** and recompute solder dots (`_सोल्डर_अद्यतन`), preserving every schematic rule (`20px` dot-grid alignment, `>= 50px` component clearance, strict 0°/90° solid black wires, `>= 20px` pin lead-outs, and valid 3-direction solder dots outside `< 20px` of objects).
10. **Wire data model**: Each wire stored in `सम्बन्धाः[]` as `{ स्रोतघटकम्, स्रोतपिन्, लक्ष्यघटकम्, लक्ष्यपिन्, रेखा }`.
11. **Wire selection, priority over objects & removal**: Wires render in `#wire-layer` (`z-index: 10`, `pointer-events: stroke`) above components. When a wire passes across/inside an object, clicking the wire selects **only that wire** (thickens + turns red, clearing object selection and not selecting the underlying object). Clicking anywhere else on an object body selects **only that object** (clearing wire selection unless `Shift+Click` multi-select is used). Delete key removes the selected wire/object; deleting a component cascades to all its connected wires.

### On-Canvas Interaction (after drop)

- **Click** a placed component body (or wire) in Select mode to select it (`Shift+Click` to multi-select)
- **Wire Mode (`w` or Connector → Wire)**: Click on or within `20px` of any pin → starts wire creation (`crosshair` cursor, dashed 0°/90° preview snapped to `10px` half-grid)
- **Drag** a placed component (or selected wire/group) to reposition it — connected wires follow orthogonally
- **Rotate** a component (`r` / `Shift+r`) — connected wires recalculate pin positions and redraw orthogonally
- **Delete** key (`d` / `Delete`) or **Delete mode** (scissors cursor) removes selected/clicked components or wires (deleting a component cascades to all connected wires)

### Wiring Flow

```
1. User enters Wire mode (`w` or Connector → Wire) → cursor becomes crosshair
2. User clicks on or within 20px of any source pin → wire anchors to pin center; unconnected pins pulse green, connected pins glow orange
3. User moves mouse → dashed 0°/90° orthogonal preview follows cursor snapped to 10px half-grid (180° backward reversal disallowed)
4. User clicks empty canvas (optional) → segment commits immediately as a permanent solid black (#000000) <polyline> waypoint and preview continues
5. User clicks on or within 20px of a target pin (or clicks an existing wire for a T-junction solder dot, max 3 wires) → wire commits orthogonally in सम्बन्धाः[]
6. Press Escape at any time → discards only the uncommitted preview (keeping committed solid segments) and returns to Select mode
```

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `r` | Rotate selected component 90° clockwise |
| `R` (Shift+r) | Rotate selected component 90° counter-clockwise |
| `d` / `Delete` | Delete selected component/wire (and connected wires) |
| `w` | Toggle Wire mode (also available in **Connector** sidebar collection) |
| `q` / `Q` | Open **Details / Properties** dialog for the selected Voltage Source (Cadence Virtuoso convention) |
| `l` / `L` | Open **Create Wire Label** dialog (also available via **Create → Label** in top toolbar) |
| `Escape` | Cancel wire/label placement / exit wire, label, or delete mode / close context menu or dialogs / deselect component |
| `Ctrl + A` | Select all elements in the workspace (all placed components and all committed wires) |
| `Ctrl +` | Zoom canvas in |
| `Ctrl -` | Zoom canvas out |

---

## 11. Architecture Decisions (GUI)

### GUI-ADR-001: Presentation-Only Web Components
- **Decision**: Build UI elements as **vanilla JS Custom Elements** (`class extends HTMLElement`) with no framework or build toolchain. Use native ES modules (`<script type="module">`) for file organization.
- **Rationale**: Zero build step — open `index.html` in any browser. No bundler, no transpiler, no npm dependencies for the frontend. Custom Elements v1 is natively supported in all modern browsers. Devanagari identifiers are valid JS Unicode identifiers. Keeps the GUI decoupled from simulation timing.

### GUI-ADR-002: SVG-Based Circuit Canvas (Components Only)
- **Decision**: Render the Arduino board, LED, Push Button, and other components as SVG elements inside `<circuit-canvas>`. **Wires are NOT SVG components** — they are solid black (`#000000`) orthogonal `<polyline>` elements (with `<circle class="सोल्डर-बिन्दुः">` T-junction solder dots) in `#wire-layer`, drawn in Wire mode (`w`).
- **Rationale**: SVG gives crisp scaling, easy hit-testing, and clean styling for components. Wires as orthogonal `<polyline>` elements in `#wire-layer` are lightweight and auto-update endpoints when components move or rotate.

### GUI-ADR-003: Reactive State Store with Pub/Sub
- **Decision**: Use a lightweight reactive state store (`दशाकोषः`) with pub/sub notifications. Pure vanilla JS — no framework.
- **Rationale**: Custom Elements manage their own lifecycle. A simple pub/sub pattern in plain JS keeps the update path transparent with zero dependencies.

### GUI-ADR-004: requestAnimationFrame for DOM Batching
- **Decision**: Batch all DOM/SVG mutations through `requestAnimationFrame`.
- **Rationale**: Backend may send up to 80 state updates per second. Coalescing mutations into animation frames prevents layout thrashing and keeps the UI smooth.

### GUI-ADR-005: Auto-Release on Mouse Leave
- **Decision**: If the mouse leaves the `<pushbutton-element>` while pressed, automatically send a `मुक्तिः` (release) event.
- **Rationale**: Prevents stuck buttons when users move the mouse off the button while holding. Matches expected physical button behavior.

---

### GUI-ADR-006: Abstract Transport Interface (वाहकः)
- **Decision**: `संवादः` communicates through an abstract `वाहकः` interface. MVP implements `तन्तुवाहकः` (WebSocket). Web Worker transport (`कार्यकर्तृवाहकः`) can be added later.
- **Rationale**: Decouples the GUI from the transport mechanism. If the backend is compiled to WASM, switching to `postMessage` requires only a new `वाहकः` implementation, no changes to `संवादः` or any UI code.

### GUI-ADR-007: Component Sidebar with Drag-and-Drop
- **Decision**: A persistent left sidebar provides draggable component cards. Users drag parts onto the canvas to build circuits. HTML5 Drag-and-Drop API for drag; on-canvas click-drag for repositioning.
- **Rationale**: Always-visible palette is more discoverable than a modal picker. HTML5 DnD is native, no library needed. Sidebar + canvas is a standard layout for visual editors (Wokwi, Figma, draw.io).

### GUI-ADR-008: Sidebar + Canvas Two-Column Layout (Resizable up to `100px`)
- **Decision**: The main content area is a horizontal split: left component sidebar (`#component-sidebar`, default `68px`, resizable via `#sidebar-resizer` between `68px` and **`100px` max**) on the left, flexible canvas on the right.
- **Rationale**: Keeps the icon-only sidebar compact while letting users widen it up to `100px` for comfortable browsing without sacrificing canvas space.

### GUI-ADR-009: Sidebar Collections with SVG-Only Cards
- **Decision**: Sidebar components are grouped into collapsible collections (Board, Input, Output, Connector). Cards show only the SVG icon — no text. Component name and description appear on hover as a tooltip.
- **Rationale**: SVG-only cards keep the sidebar narrow (~60px), maximizing canvas space. Collections provide organization as the component library grows. Tooltips give details on demand without cluttering the UI.

### GUI-ADR-010: Sticky Canvas Editing Toolbar & Uniform Canvas Background
- **Decision**: A sticky toolbar (`position: sticky; top: 0; left: 0; z-index: 20`) above the canvas provides **Select** (`#select-btn`), Rotate CW, Rotate CCW, Zoom In, Zoom Out, and Delete buttons with SVG icons so it **never scrolls out of view** when panning/scrolling the canvas. Clicking **Select** exits Wire/Delete mode and switches the tool into **Select mode** (`Mode: Select`). The full canvas scroll container (`.कैनवास-आवरणम्`) uses the same `--canvas-bg` color and dot-grid background as `#circuit-canvas` so zooming in or out never reveals white patches. Keyboard shortcuts: `r` (CW), `R`/Shift+r (CCW), `Ctrl+`/`Ctrl-` (zoom), `d` (delete), `w` (wire mode), `Escape` (Select mode).
- **Rationale**: Keeps mode switching, zoom, and editing controls always accessible during scrolling and ensures a clean, uniform canvas appearance at every zoom level.

### GUI-ADR-011: Wire Tool in Connector Collection (`w` Shortcut) with Orthogonal Permanent Segments
- **Decision**: Place the **Wire** tool in the **Connector** sidebar collection with keyboard shortcut `w` to toggle wire mode. **Wires can only be drawn while Wire mode is active** (normal mode does not start wires). While in Wire mode:
  1. The canvas cursor switches to **`crosshair`** (`#circuit-canvas.तार-सक्रिय`).
  2. Clicking a **source pin** (or within `20px` snap radius of a pin) snaps the wire start to that pin with a `20px` orthogonal lead-out; clicking **anywhere else on the canvas** (empty canvas or an existing wire) outside `< 20px` of any component and with `< 3` wires at that point starts a `10px`-snapped wire right at that point. A live dashed preview segment follows the mouse cursor, **strictly snapped to 0° (horizontal) or 90° (vertical)** — diagonal/arbitrary angles are disallowed.
  3. **Every click on the canvas** (outside a pin's `20px` snap radius) immediately makes that segment **permanent as a solid black line (`#000000`)** at the snapped 0°/90° waypoint, and the dashed preview continues following the mouse from that waypoint. **Horizontal and vertical wire coordinates snap strictly to the `10px` half-grid** (overlapping the `20px` canvas dots or at exact `1/2` distance between dots). **Wires cannot go backward (180° reversal along the previous segment is disallowed)** — only forward continuation or 90° turns are allowed.
  4. Clicking a **target pin** (or within `20px` of any different target pin — on another component **or** a different pin on the same board; only connecting a pin to itself is disallowed) or connecting to **another existing wire** snaps the second end cleanly, commits the final solid black segment (`<polyline>`, `#000000`, inserting an automatic 90° elbow if needed), and **automatically exits Wire mode back to Select/Normal mode** (`Mode: Select`). Moving or rotating a component updates the wire orthogonally.
  5. Pressing **`Escape`** deletes **only the uncommitted preview part** of the wire (keeping all previously clicked segments permanent as solid black lines), exits Wire mode back to **normal mode**, and restores the normal cursor.
- **Rationale**: Matches Wokwi and standard schematic editors, preventing accidental wiring during normal component selection/dragging while giving clear visual feedback (`crosshair` cursor) in Wire mode.

### GUI-ADR-012: Connection Hints
- **Decision**: In wire mode, unconnected pins glow green to guide the user. After selecting a source pin, all valid target pins pulse green. Already-connected pins show orange.
- **Rationale**: Visual hints reduce trial-and-error when building circuits. Users immediately see which pins are available without memorizing pin names. Color-coded states (green = available, orange = occupied) are intuitive.

### GUI-ADR-013: Light Theme First, CSS Custom Properties for Future Theming
- **Decision**: Ship with light theme only. All colors defined as CSS custom properties.
- **Rationale**: Most educational and embedded contexts use light themes. CSS custom properties make dark mode a future property swap, not a redesign.

### GUI-ADR-014: Tabbed Workspace for Circuit, Firmware Editor & Debug Window
- **Decision**: Provide a `<workspace-tabs>` bar with three tabs: **Circuit** (interactive canvas & sidebar), **Firmware** (code/hex editor with load/save), and **Debug** (live ATmega328P registers `R0`–`R31`, `PC`/`SP`/`SREG`, GPIO pin table, breakpoints, and step/event trace).
- **Rationale**: Combines Wokwi's visual circuit canvas with Renode-style firmware inspection and debugging without cluttering a single view. All tab labels and debug readouts remain in English while internal identifiers use Sanskrit Devanagari (`कार्यक्षेत्र_पटलम्`, `यन्त्रप्रोग्राम_सम्पादकः`, `दोषनिवारण_पटलम्`).

### GUI-ADR-015: Multi-Board Canvas, Grid-Aligned Placement, Auto-Expanding Wire Area & Continuous Zoom
- **Decision**: Allow placing **one or more MCU boards** (`uno1`, `uno2`, …) on `<circuit-canvas>` with independent pin namespaces (`uno1:13`, `uno2:13`), board-scoped wiring, and a target board selector in the Firmware & Debug tabs. **Snap all dropped and dragged board/component `(left, top)` coordinates to the `20px` canvas dot grid** (with `>= 40px` top/left clearance so top-header pins always have routing space above them), guaranteeing every pin aligns cleanly with the `10px` half-grid wire routing. **Enforce `>= 50px` component clearance / no overlap using rotation-aware bounding boxes** (`_घटक_सीमा`, `_अतिव्यापन_परीक्षणम्`, `_सुरक्षित_स्थानम्`): no component may overlap or sit within `50px` of any existing component on drop (auto-nudged to the nearest valid `20px` grid slot), drag (blocked from entering a `50px` exclusion zone), or **rotation (rotate & auto-nudge to the nearest `20px`-aligned slot with `>= 50px` clearance and `>= 40px` canvas margin, rerouting connected wires)**. **Auto-expand the canvas and `#wire-layer` area** (`_कैनवास_विस्तारः`) whenever a wire approaches or exceeds the current canvas bounds (`2400×1600` initial minimum), growing `minWidth`/`minHeight` in `20px`-aligned increments so wires never get clipped. Provide **Zoom In** (`× 1.25`, `Ctrl +`) and **Zoom Out** (`× 0.8`, `Ctrl -`) on `<canvas-toolbar>`.
- **Rationale**: Bridges Wokwi's single-board prototyping with Renode's multi-node/multi-board simulation capability while ensuring pixel-accurate Virtuoso-style grid alignment between board pins and orthogonal wires.

### GUI-ADR-016: Embedded C Code Editor & Converted Intel HEX Viewer
- **Decision**: Split the **Firmware** tab (`यन्त्रप्रोग्राम_सम्पादकः`) into two side-by-side panes: an **Embedded C Code Editor** (for writing/editing AVR C / Arduino firmware) and a **Converted Intel HEX Viewer** (`षोडशाङ्क_दर्शकः`) that displays the generated `.hex` records (address, record type, data bytes, checksum) after conversion/compilation, with a **Load into Simulator** action.
- **Rationale**: Lets users write Embedded C directly in the GUI, inspect the resulting Intel HEX machine code side-by-side, and load it into the selected Arduino board without switching tools.

### GUI-ADR-017: Wire Junction Solder Dot & Max-3-Wire Rule
- **Decision**: When drawing a wire in Wire mode and **clicking on an existing wire** — either to **originate** a new wire from a free point on an existing wire (`degree < 3`) or to **terminate** a wire onto an existing wire — automatically snap/connect the wire to that point and render a solid black **solder dot** (`<circle class="सोल्डर-बिन्दुः" r="4" fill="#000000">`) strictly when 3 distinct orthogonal directions meet (`दिशाः.size === 3`). **No wire-to-wire junction or solder dot is allowed within `< 20px` of any component** (`_घटक_समीप_परीक्षणम्`), and **every pin connection MUST have at least a `20px` orthogonal lead-out segment** (`_पिन_बाह्य_बिन्दुः`) before bending or branching. **No more than 3 wires** may intersect at a single point — attempting to originate or attach a 4th wire at an existing 3-wire junction is rejected (no 4-way `+` junctions).
- **Rationale**: Standard schematic engineering convention: clicking another wire creates a clear T-junction with a solder dot, while forbidding 4-way junctions eliminates ambiguity between connected junctions and non-connected wire crossings.

### GUI-ADR-018: Delete Mode with Scissors Cursor
- **Decision**: The **Delete** button (`#delete-btn`) in the top `<canvas-toolbar>` toggles **Delete mode** (`#circuit-canvas.हटाओ-सक्रिय`). In Delete mode, the canvas cursor changes to **scissors** (inline SVG cursor), and clicking any component or wire immediately deletes it (cascading connected wires when deleting a component). If an item is already selected when Delete is pressed, it is deleted immediately. Pressing **`Escape`** or clicking Delete again exits Delete mode back to normal mode.
- **Rationale**: Matches schematic editors (KiCad/Fritzing/Wokwi), making bulk cleanup fast and unmistakable with the scissors cursor.

### GUI-ADR-019: Multi-Select & Group Move (Components & Wires)
- **Decision**: Users can select multiple items (components and/or wires) on `#circuit-canvas` (via `Shift+Click` or **`Ctrl+A`** to select all components and wires in the workspace). Dragging any selected component or selected wire moves **all currently selected items (components and wires) together** by the same `(dx, dy)` delta, updating all connected wires and solder dots orthogonally in real time. Individual wires can also be clicked and dragged in Select mode while maintaining strict 0°/90° orthogonality.
- **Rationale**: Matches Cadence Virtuoso schematic editing, allowing users to reposition both components and groups of wires cleanly without redrawing connections.

### GUI-ADR-020: Cadence Virtuoso Schematic Editor Ergonomics & Visual Language
- **Decision**: Model the GUI's schematic editing experience after **Cadence Virtuoso Schematic Editor**:
  - **Modal Tool Ergonomics**: `w` enters Wire mode (`crosshair`), Delete button enters Delete mode (`scissors`), `Escape` always returns to Select/Normal mode.
  - **Orthogonal Schematic Wiring**: Strict 0°/90° solid black wires, permanent segment commit on each click, T-junction solder dots (max 3 wires per junction), and `Escape` deleting only the uncommitted preview segment.
  - **Virtuoso-Style Status Bar**: Displays active tool mode (`Mode: Select | Wire | Delete`), live canvas `(X, Y)` cursor coordinates, zoom level, simulation state, virtual time, and firmware info.
  - **Compact, High-Density Toolbars**: Sticky top toolbars that never scroll out of view, uniform dot-grid canvas background at all zoom levels, and clear, large pin markings on equidistant board headers.
- **Rationale**: Gives VLSI and embedded hardware engineers a familiar, precision Cadence Virtuoso schematic workflow while preserving Wokwi's visual Arduino/LED/Push Button interactivity.

### GUI-ADR-021: Round 2-Terminal Voltage Source, On-Canvas Label, `Q` Properties Dialog & Right-Click Context Menu
- **Decision**:
  1. **Round 2-Terminal Voltage Source Symbol (`wokwi-vcc`, `80×60` with `overflow: visible`)**: Render the Voltage Source as a standard circular schematic DC source with a **`+`** polarity marking near the top positive terminal (`data-pin="+"` at `(20, 0)`, `20px` dot-grid aligned) and a **`−`** polarity marking near the bottom negative terminal (`data-pin="-"` at `(20, 60)`, `20px` dot-grid aligned), with generous width (`80px`) and `overflow: visible` so decimal/multi-digit voltage labels (e.g., `5.1V`, `12.5V`) are never clipped.
  2. **Non-Editable On-Canvas Voltage Display (No Topbar Control)**: Display the voltage value (e.g., `5V`, default `5`) as a **non-editable SVG `<text class="विभव-पाठः">`** right beside the circular symbol on the canvas. Do **not** place a voltage input in `#canvas-toolbar`.
  3. **`Q` Shortcut Properties Dialog (`#property-dialog`, Cadence Virtuoso Convention)**: When a Voltage Source is selected and the user presses **`q` / `Q`**, open an English modal dialog (**"Voltage Source Properties"**) with an editable numeric voltage input (`#prop-voltage-input`), **Apply** (`#prop-apply-btn`), and **Cancel** (`#prop-cancel-btn`). Pressing `Enter` or clicking **Apply** updates `dataset.voltage` and the on-canvas label; pressing `Escape` or clicking **Cancel** closes without changes. Pressing `q`/`Q` when no Voltage Source is selected does nothing.
  4. **Right-Click Context Menu (`#context-menu`)**: Right-clicking (`contextmenu`) a Voltage Source suppresses the browser default menu and opens a compact schematic context menu at the cursor with **Details (Q)** (plus **Rotate CW**, **Delete**). Clicking **Details** opens the **exact same Properties dialog** (`#property-dialog`) to edit the voltage value. Clicking outside or pressing `Escape` closes the context menu.
- **Rationale**: Matches Cadence Virtuoso Schematic Editor (`q` for Edit Object Properties + right-click context menu), keeps the top canvas toolbar uncluttered, and provides an accurate two-terminal (`+`/`−`) DC voltage source symbol for realistic circuit wiring.

### GUI-ADR-022: Top Toolbar `Create` Menu & Wire Labels (`l` Shortcut + `A` Placement Symbol)
- **Decision**:
  1. **Canvas Toolbar `View ▾` & `Create ▾` Menus (`#view-menu-btn`, `#create-menu-btn`)**: Place **View ▾** (containing **Toolbar** checkbox — default checked, unchecking hides `#component-sidebar` and `#sidebar-resizer`; **Highlight connectivity** checkbox — default unchecked, toggles `.सम्पर्क-प्रकाशनम्` on `#circuit-canvas`; plus Zoom In, Zoom Out, Reset Zoom 100%) before **Create ▾** (Label (`L`), Wire (`W`)), and **Create ▾** immediately before **Select** (`#select-btn`) in the sticky `#canvas-toolbar`. Clicking **Create → Label** opens `#label-dialog`.
  2. **`l` / `L` Shortcut**: Pressing `l` or `L` in the Circuit tab (outside text inputs) opens the exact same **Create Wire Label** modal dialog (`#label-dialog`, title *"Create Wire Label"*, text input `#label-name-input`, **OK** / `Enter`, **Cancel** / `Escape`).
  3. **Floating `A` Placement Symbol (Label Mode)**: After confirming a non-empty label name, the editor enters **Label mode** (`#circuit-canvas.नामपट्टिका-सक्रिय`, status bar `Mode: Label`) and displays a floating **`A` symbol** (`.नामपट्टिका-पूर्वावलोकन`, showing the `A` icon + label name) following the cursor over `#circuit-canvas`.
  4. **Attach & Edit Wire Labels**: Clicking on (or within `12px` of) any committed wire commits a permanent `<g class="तार-नामपट्टिका">` label attached to that wire at the clicked position (stored on the connection in `सम्बन्धाः[]`), hides the floating `A` preview, and exits Label mode back to `Mode: Select`. **Double-clicking** any attached wire label opens `#label-dialog` (*"Edit Wire Label"*, pre-filled with the current label name) so the user can rename it in place and immediately refresh connectivity flightlines. Clicking empty canvas away from a wire does not attach the label. Pressing `Escape` cancels Label mode without attaching. Moving or deleting the wire moves or deletes its attached label.
  5. **Highlight Connectivity Flightlines & Hover Highlight (`#view-connectivity-chk`, `.सम्पर्क-रेखा`, `.सम्पर्क-सक्रिय`)**: When **View → Highlight connectivity** is checked, connectivity is shown **only while hovering the mouse near a wire** (within `12px`): hovering highlights the **whole hovered wire**, **all other wires sharing the exact same case-sensitive label** (`CLK` ≠ `clk`), and renders dashed non-interactive **imaginary connectivity lines (flightlines)** (`<line class="सम्पर्क-रेखा" stroke-dasharray="5 5" pointer-events="none">`) connecting only those matching same-label wires. When the mouse moves away from the wire (or when **Highlight connectivity** is unchecked), all flightlines and highlights clear immediately.
- **Rationale**: Mirrors Cadence Virtuoso's **Create → Wire Name (`l`)** workflow, letting engineers name nets (e.g., `CLK`, `VCC_5V`, `TX`) cleanly on any wire.

### GUI-ADR-023: `.ped` (PivotVLSI Electronic Design) Schematic Format & Save Dialog
- **Decision**:
  1. **Unique IDs for All Schematic Entities (`_नवीन_परिचयः`)**: Every placed component (`uno1`, `led1`, `btn1`, `vcc1`, `gnd1`), wire (`w1`, `w2`, …), and wire label (`lbl1`, `lbl2`, …) receives a unique persistent `dataset.id`.
  2. **Icon-Only File Buttons with Tooltips (`#import-ped-btn`, `#save-ped-btn`, `#check-save-btn`)**: Placed in `#canvas-toolbar` in order (**Import** → **Save** → **Check and Save**) before **View ▾** as compact icon-only SVG buttons with hover tooltips (`Import (.ped)`, `Save (.ped)`, `Check and Save (.ped)`). **Check and Save** runs `_परिपथ_परीक्षणम्()` (checking clearance and wire orthogonality), displays a status toast (`#erc-toast`), and opens `#save-ped-dialog` prompting for **Name**, **Author**, and **Description** with **Cancel** and green **Save** (`#ped-save-confirm-btn`).
  3. **`.ped` JSON File Schema (`_ped_निर्माणम्`)**: Serializes `format: "ped"`, `version: "1.0"`, `metadata` (`name`, `author`, `description`, `savedAt`), `canvas` (`width`, `height`, `zoom`), `objects[]` (`id`, `type`, `x`, `y`, `width`, `height`, `rotation`, `properties`), `wires[]` (`id`, `from`, `to`, `points`, `labels[]`), and `solderDots[]`, then downloads `<name>.ped` and updates the toolbar title.
  4. **Import `.ped` (`#import-ped-btn`, `#ped-file-input` with `accept=".ped"`, `_ped_आयातम्`)**: Clicking **📂 Import** opens a `.ped`-filtered file picker, parses the `.ped` JSON, clears the canvas, and reconstructs every object (exact `id`, `x`, `y`, `rotation`, `properties`), wire (exact `id`, `from`/`to`, `points`, `labels[]`), and T-junction solder dot losslessly so exporting → importing → re-exporting produces identical schematic data.
- **Rationale**: Provides a portable, human-readable, self-contained schematic file format capturing exact canvas coordinates, unique IDs, properties, wires, labels, and junctions.

---

## 12. File Structure (Frontend & Verification)

No build step. Plain HTML + vanilla JS + ES modules. Serve with any static file server or run the Perl + Selenium test harness.

```
mcu/
├── scripts/
│   └── gui/
│       ├── mcu_gui.html               ← Entry point, mounts <app-shell>
│       ├── mcu_gui.js                 ← <app-shell> custom element (Virtuoso/Wokwi canvas, wiring, tabs, C→HEX, debug, status bar)
│       └── mcu_gui.css                ← CSS custom properties, light theme, layout tokens
├── docs/
│   └── gui_architecture/
│       ├── gui_architecture.md        ← This document
│       ├── gui_test_cases.md          ← GUI verification matrix (Perl + Selenium)
│       └── user_prompts.md            ← Chronological log of all user prompts & outcomes
├── tests/
│   └── gui/
│       └── gui_verify.pl              ← Self-contained Perl Test::More + Selenium suite (starts HTTP server & ChromeDriver)
├── top_architecture/                  ← Top-level architecture, drawio diagram, flows, understandings, test cases
└── AGENTS.md                          ← Repository governance rules
```
