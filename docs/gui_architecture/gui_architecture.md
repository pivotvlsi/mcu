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
3. **Wire Pins (Click-to-Wire)**: Click any gold pin on a component to start a wire; valid target pins pulse green. Click a destination pin to complete the wire (or press `Esc` / click empty canvas to cancel). Moving or rotating a part automatically updates its connected wires.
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
| Wire default | `#4CAF50` (green) | Same |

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
├── <canvas-toolbar>             (Canvas editing toolbar — above canvas, below sim-controls)
│   ├── [↻ Rotate CW]    Rotate selected component 90° clockwise (r)
│   ├── [↺ Rotate CCW]   Rotate selected component 90° counter-clockwise (R / Shift+r)
│   ├── [🔍+ Zoom In]    Zoom canvas in (Ctrl +)
│   ├── [🔍− Zoom Out]   Zoom canvas out (Ctrl -)
│   └── [🗑 Delete]      Delete selected component/wire (d)
│
├── <content-area>              (Horizontal split: sidebar + canvas)
│   │
│   ├── <component-sidebar>         (Left sidebar — SVG-only component palette)
│   │   ├── Organized into collapsible collections:
│   │   │   ├── 📋 **Board**      — Arduino Uno
│   │   │   ├── 📥 **Input**      — Push Button
│   │   │   ├── 📤 **Output**     — LED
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
│       └── <wire-layer>            (NOT SVG components — `<line>` elements for सम्बन्धाः)
│           └── Per wire: `<line>` between pin centers, blue #1E88E5, click-to-create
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

## 5. Rendering & Update Pipeline

### 5.1 State Update Cycle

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

### 5.2 Rendering Technologies

| Element | Rendering Approach | Why |
|---------|-------------------|-----|
| `<arduino-board>` | Inline SVG | Crisp at any zoom; pin positions are precise coordinates |
| `<led-element>` | SVG circle + radial gradient filter | Smooth glow effect; color-parameterized |
| `<pushbutton-element>` | SVG rectangle + circle cap | Simple shape; CSS transition for press animation |
| `<wire-layer>` | SVG `<path>` elements | Orthogonal routing; color styling; hover highlight |
| `<serial-monitor>` | HTML `<pre>` / `<textarea>` | Monospace text; scrollable; standard form input |
| `<sim-controls>` | HTML `<button>` / `<input>` | Standard form elements; no SVG needed |

### 5.3 LED Glow Effect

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

## 6. Serial Monitor Detail

### 6.1 Layout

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

### 6.2 Configuration

Driven by `क्रमदर्शकम्` section of `परिपथवर्णनम्.json`:

| Config Key | Devanagari | Values | Default | Behavior |
|-----------|-----------|--------|---------|----------|
| display | `प्रदर्शनम्` | `"auto"`, `"always"`, `"never"`, `"plotter"`, `"terminal"` | `"auto"` | When to show the serial monitor panel |
| newline | `नवपङ्क्तिः` | `"lf"`, `"cr"`, `"crlf"`, `"none"` | `"lf"` | Appended to user input on Send |
| collapse | `संक्षिप्तम्` | `true`, `false` | `false` | Start the panel collapsed |
| convertEol | `पङ्क्तिअन्तपरिवर्तनम्` | `true`, `false` | `false` | Convert EOL characters (terminal mode only) |

### 6.3 Display Modes
- **auto**: Shows when serial output is received
- **always**: Always visible
- **never**: Hidden (serial still functions, just not displayed)
- **plotter**: Serial Plotter mode — parses comma-separated numbers and renders a live line chart (future)
- **terminal**: Full terminal emulation (future, would use xterm.js or similar)

---

## 7. Loading, Empty & Error States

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

## 8. Accessibility & Internationalization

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

## 9. Pin Tooltip & Hover Behavior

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

## 10. Wire Routing Algorithm

Wires use **orthogonal (Manhattan) routing** with routing hints from `सम्बन्धाः[].मार्गसूचनाः`.

### 10.1 Routing Hint Format (Wokwi-compatible)

Each connection in `सम्बन्धाः` is `[source, target, color, hints[]]`:

| Hint | Meaning | Example |
|------|---------|---------|
| `"v<px>"` | Vertical segment of `<px>` pixels | `"v50"` → go down 50px |
| `"h<px>"` | Horizontal segment of `<px>` pixels | `"h-100"` → go left 100px |
| `"*"` | Separator between source-side and target-side hints | Hints before `*` route from source; after `*` route from target backwards |

### 10.2 Routing Algorithm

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

### 10.3 Wire Visual Properties

| Property | Value |
|----------|-------|
| Stroke width | 2px |
| Stroke color | From `सम्बन्धाः[2]`, default `#4CAF50` (green) |
| Hover | Stroke width → 4px, opacity → 1.0, highlight all wires on same net |
| Default opacity | 0.8 |
| Line cap | `round` |
| Corner radius | 0 (sharp corners for orthogonal look) |

---

## 10.1 Circuit Editing — Sidebar Drag-and-Drop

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
| **Connector** | Wire (`w`), Resistor (future) | Wire tool (click or press `w`) and passive connectors |

### Sidebar Display

- Only SVG components (boards, inputs, outputs, passive parts) appear in sidebar — wire is NOT a sidebar item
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
| Wire | `wire-tool` | Connector | **Wire** — Click or press `w` to enter wire mode and connect pins |
| Resistor | `wokwi-resistor` | Connector | **Resistor** — Resistor (future) |

> **Wire is not a component.** Wires are `<line>` elements created by clicking pins directly on the canvas. They are not in the sidebar, not SVG components, and not draggable. See [Wire Design](#wire-design-click-to-wire) below.

### Canvas Toolbar

A toolbar above the canvas provides editing actions for the selected component:

| Button | Icon | Action | Shortcut |
|--------|------|--------|----------|
| Rotate CW | ↻ | Rotate selected component 90° clockwise | `r` |
| Rotate CCW | ↺ | Rotate selected component 90° counter-clockwise | `R` (Shift+r) |
| Zoom In | 🔍+ | Zoom canvas in (scale × 1.25, up to 3.0×) | `Ctrl +` |
| Zoom Out | 🔍− | Zoom canvas out (scale × 0.8, down to 0.4×) | `Ctrl -` |
| Delete | 🗑 | Delete selected component/wire | `d` |

### Pin Design Requirements

All component pins (Arduino Uno, LED, Push Button, and future parts) follow these strict rules:

1. **Equidistant spacing (ALL board pins)**:
   - Every pin on the Arduino Uno board (Top header: all 18 pins `RX/D0`–`SCL`; Bottom header: all 13 pins `IOREF`–`A5`) MUST use a generous, uniform, equidistant pitch (`22px` center-to-center) with zero irregular gaps.
   - Multi-pin components (LED `A`/`K`, Push Button `1`/`2`) MUST place their pins symmetrically and equidistantly from the component center, aligned to the canvas grid so wires snap cleanly.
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
6. **Wire is NOT a component**: Wires are drawn as SVG `<line>` elements directly on the canvas, not as draggable SVG components. They connect two pins and auto-update when components move or rotate.

### Wire Design (Click-to-Wire)

Wires are drawn as SVG `<line>` elements. **No separate wire mode** — clicking any pin immediately starts creating a wire:

1. **Click any pin to start**: Clicking any pin on any component begins wire creation. No mode toggle needed. The cursor changes to crosshair, a dashed preview line appears anchored to the clicked pin, and the line follows the mouse.
2. **Connection hints on start**: When a source pin is clicked, all other unconnected pins on other components glow green (pulsing) to show valid connection targets. Already-connected pins glow orange. The source pin itself glows bright green.
3. **Mouse follow**: A dashed blue preview line (`#1E88E5`, stroke-dasharray `6 4`) follows the mouse from the source pin center.
4. **Click target pin to complete**: Clicking another pin on a different component creates the wire — a solid blue `<line>` (`#1E88E5`, stroke-width 2.5px, rounded caps) between the two pin centers. Hints clear and cursor returns to default.
5. **Escape to cancel**: Pressing Escape during wire drawing cancels — removes the preview line, clears hints, returns cursor to default.
6. **Click empty canvas to cancel**: Clicking anywhere that is not a pin also cancels wire creation.
7. **Rendering**: Each wire is an SVG `<line>` in a dedicated wire layer (`<svg>` overlay, `pointer-events: none` except on lines). Wire color is `#1E88E5` (blue).
8. **Rotation-aware endpoints**: Wire endpoints are computed from the pin's local position transformed by the component's current rotation:
   ```
   absX = compX + (pinX - originX) * cos(θ) - (pinY - originY) * sin(θ) + originX
   absY = compY + (pinX - originX) * sin(θ) + (pinY - originY) * cos(θ) + originY
   ```
9. **Auto-update on move/rotate**: Whenever a component is dragged or rotated, all wires connected to its pins recalculate their endpoints and redraw.
10. **Wire data model**: Each wire stored in `सम्बन्धाः[]` as `{ स्रोतघटकम्, स्रोतपिन्, लक्ष्यघटकम्, लक्ष्यपिन्, रेखा }`.
11. **Wire selection & removal**: Click a wire to select it (thickens + turns red). Delete key removes it. Deleting a component cascades — removes all its connected wires.

### On-Canvas Interaction (after drop)

- **Click** a placed component body to select it (blue outline)
- **Click** a pin on any component → starts wire creation (preview line follows mouse)
- **Drag** a placed component to reposition it — connected wires follow automatically
- **Rotate** a component — connected wires recalculate pin positions and redraw
- **Delete** key removes selected component/wire and all connected wires

### Wiring Flow

```
1. User clicks on any pin → pin glows green, dashed preview line appears, cursor becomes crosshair
2. All unconnected target pins on other components pulse green, connected pins glow orange
3. User moves mouse → dashed preview line follows cursor from source pin
4. Hovering over a valid target pin → pin enlarges and glows bright green
5. User clicks on a target pin → wire created as solid <line> in सम्बन्धाः[]
6. Wire renders as blue line between the two pin centers
7. Hints clear, cursor returns to default — ready for next wire or other interaction
8. Press Escape or click empty canvas to cancel mid-drawing
```

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `r` | Rotate selected component 90° clockwise |
| `R` (Shift+r) | Rotate selected component 90° counter-clockwise |
| `d` / `Delete` | Delete selected component/wire (and connected wires) |
| `w` | Toggle Wire mode (also available in **Connector** sidebar collection) |
| `Escape` | Cancel wire drawing / exit wire mode / deselect component |
| `Ctrl +` | Zoom canvas in |
| `Ctrl -` | Zoom canvas out |

---

## 11. Architecture Decisions (GUI)

### GUI-ADR-001: Presentation-Only Web Components
- **Decision**: Build UI elements as **vanilla JS Custom Elements** (`class extends HTMLElement`) with no framework or build toolchain. Use native ES modules (`<script type="module">`) for file organization.
- **Rationale**: Zero build step — open `index.html` in any browser. No bundler, no transpiler, no npm dependencies for the frontend. Custom Elements v1 is natively supported in all modern browsers. Devanagari identifiers are valid JS Unicode identifiers. Keeps the GUI decoupled from simulation timing.

### GUI-ADR-002: SVG-Based Circuit Canvas (Components Only)
- **Decision**: Render the Arduino board, LED, Push Button, and other components as SVG elements inside `<circuit-canvas>`. **Wires are NOT SVG components** — they are `<line>` elements in a separate wire overlay layer, created by clicking pins.
- **Rationale**: SVG gives crisp scaling, easy hit-testing, and clean styling for components. Wires as simple `<line>` elements are lighter than full SVG components and auto-update endpoints when components move or rotate.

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

### GUI-ADR-008: Sidebar + Canvas Two-Column Layout
- **Decision**: The main content area is a horizontal split: fixed-width sidebar (200px) on the left, flexible canvas on the right.
- **Rationale**: Sidebar is always accessible for adding components. Canvas gets the remaining width. Sidebar can be collapsed if needed.

### GUI-ADR-009: Sidebar Collections with SVG-Only Cards
- **Decision**: Sidebar components are grouped into collapsible collections (Board, Input, Output, Connector). Cards show only the SVG icon — no text. Component name and description appear on hover as a tooltip.
- **Rationale**: SVG-only cards keep the sidebar narrow (~60px), maximizing canvas space. Collections provide organization as the component library grows. Tooltips give details on demand without cluttering the UI.

### GUI-ADR-010: Sticky Canvas Editing Toolbar & Uniform Canvas Background
- **Decision**: A sticky toolbar (`position: sticky; top: 0; left: 0; z-index: 20`) above the canvas provides Rotate CW, Rotate CCW, Zoom In, Zoom Out, and Delete buttons with SVG icons so it **never scrolls out of view** when panning/scrolling the canvas. The full canvas scroll container (`.कैनवास-आवरणम्`) uses the same `--canvas-bg` color and dot-grid background as `#circuit-canvas` so zooming in or out never reveals white patches. Keyboard shortcuts: `r` (CW), `R`/Shift+r (CCW), `Ctrl+`/`Ctrl-` (zoom), `d` (delete), `w` (wire mode).
- **Rationale**: Keeps zoom and editing controls always accessible during scrolling and ensures a clean, uniform canvas appearance at every zoom level.

### GUI-ADR-011: Wire Tool in Connector Collection (`w` Shortcut) with Orthogonal Permanent Segments
- **Decision**: Place the **Wire** tool in the **Connector** sidebar collection with keyboard shortcut `w` to toggle wire mode. **Wires can only be drawn while Wire mode is active** (normal mode does not start wires). While in Wire mode:
  1. The canvas cursor switches to **`crosshair`** (`#circuit-canvas.तार-सक्रिय`).
  2. Clicking a **source pin** connects the wire start to that pin and a live dashed preview segment follows the mouse cursor, **strictly snapped to 0° (horizontal) or 90° (vertical)** — diagonal/arbitrary angles are disallowed.
  3. **Every click on the canvas** immediately makes that segment **permanent as a solid black line (`#000000`)** at the snapped 0°/90° waypoint, and the dashed preview continues following the mouse from that waypoint.
  4. Clicking a **target pin** commits the final solid black segment (`<polyline>`, `#000000`), inserting an automatic 90° elbow if needed so every segment is strictly 0° or 90°. Moving or rotating a component updates the wire orthogonally.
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

### GUI-ADR-015: Multi-Board Canvas & Continuous Zoom
- **Decision**: Allow placing **one or more MCU boards** (`uno1`, `uno2`, …) on `<circuit-canvas>` with independent pin namespaces (`uno1:13`, `uno2:13`), board-scoped wiring, and a target board selector in the Firmware & Debug tabs. Provide **Zoom In** (`× 1.25`, `Ctrl +`) and **Zoom Out** (`× 0.8`, `Ctrl -`) on `<canvas-toolbar>` so multi-board circuits remain easy to navigate and wire.
- **Rationale**: Bridges Wokwi's single-board prototyping with Renode's multi-node/multi-board simulation capability.

### GUI-ADR-016: Embedded C Code Editor & Converted Intel HEX Viewer
- **Decision**: Split the **Firmware** tab (`यन्त्रप्रोग्राम_सम्पादकः`) into two side-by-side panes: an **Embedded C Code Editor** (for writing/editing AVR C / Arduino firmware) and a **Converted Intel HEX Viewer** (`षोडशाङ्क_दर्शकः`) that displays the generated `.hex` records (address, record type, data bytes, checksum) after conversion/compilation, with a **Load into Simulator** action.
- **Rationale**: Lets users write Embedded C directly in the GUI, inspect the resulting Intel HEX machine code side-by-side, and load it into the selected Arduino board without switching tools.

### GUI-ADR-017: Wire Junction Solder Dot & Max-3-Wire Rule
- **Decision**: When drawing a wire in Wire mode and **clicking on an existing wire** (or when 3 wire segments meet at a point, forming a T-junction), automatically snap/connect the wire to that point and render a solid black **solder dot** (`<circle class="सोल्डर-बिन्दुः" r="4" fill="#000000">`) at the junction. **No more than 3 wires** may intersect at a single point — attempting to attach a 4th wire at an existing 3-wire junction is rejected (no 4-way `+` junctions).
- **Rationale**: Standard schematic engineering convention: clicking another wire creates a clear T-junction with a solder dot, while forbidding 4-way junctions eliminates ambiguity between connected junctions and non-connected wire crossings.

### GUI-ADR-018: Delete Mode with Scissors Cursor
- **Decision**: The **Delete** button (`#delete-btn`) in the top `<canvas-toolbar>` toggles **Delete mode** (`#circuit-canvas.हटाओ-सक्रिय`). In Delete mode, the canvas cursor changes to **scissors** (inline SVG cursor), and clicking any component or wire immediately deletes it (cascading connected wires when deleting a component). If an item is already selected when Delete is pressed, it is deleted immediately. Pressing **`Escape`** or clicking Delete again exits Delete mode back to normal mode.
- **Rationale**: Matches schematic editors (KiCad/Fritzing/Wokwi), making bulk cleanup fast and unmistakable with the scissors cursor.

### GUI-ADR-019: Multi-Select & Group Move (Components & Wires)
- **Decision**: Users can select multiple items (components and/or wires) on `#circuit-canvas` (via `Shift+Click`). Dragging any selected item moves **all currently selected items together** by the same `(dx, dy)` delta, updating all connected wires and solder dots orthogonally in real time. Individual wires can also be clicked and dragged in Select/Normal mode to reposition them while maintaining strict 0°/90° orthogonality.
- **Rationale**: Matches Cadence Virtuoso schematic editing, allowing users to reposition both components and wires cleanly without redrawing connections.

### GUI-ADR-020: Cadence Virtuoso Schematic Editor Ergonomics & Visual Language
- **Decision**: Model the GUI's schematic editing experience after **Cadence Virtuoso Schematic Editor**:
  - **Modal Tool Ergonomics**: `w` enters Wire mode (`crosshair`), Delete button enters Delete mode (`scissors`), `Escape` always returns to Select/Normal mode.
  - **Orthogonal Schematic Wiring**: Strict 0°/90° solid black wires, permanent segment commit on each click, T-junction solder dots (max 3 wires per junction), and `Escape` deleting only the uncommitted preview segment.
  - **Virtuoso-Style Status Bar**: Displays active tool mode (`Mode: Select | Wire | Delete`), live canvas `(X, Y)` cursor coordinates, zoom level, simulation state, virtual time, and firmware info.
  - **Compact, High-Density Toolbars**: Sticky top toolbars that never scroll out of view, uniform dot-grid canvas background at all zoom levels, and clear, large pin markings on equidistant board headers.
- **Rationale**: Gives VLSI and embedded hardware engineers a familiar, precision Cadence Virtuoso schematic workflow while preserving Wokwi's visual Arduino/LED/Push Button interactivity.

---

## 12. File Structure (Frontend)

No build step. Plain HTML + vanilla JS + ES modules. Serve with any static file server or open directly.

```
scripts/gui/
├── index.html                     ← Entry point, loads <app-shell> via ES module
├── elements/
│   ├── mcu_gui.js                 ← <app-shell> top-level layout
│   ├── sim-controls.js            ← <sim-controls> start/stop/upload
│   ├── circuit-canvas.js          ← <circuit-canvas> SVG container
│   ├── arduino-board.js           ← <arduino-board> SVG
│   ├── led-element.js             ← <led-element> with glow
│   ├── pushbutton-element.js      ← <pushbutton-element> with press/release
│   ├── wire-layer.js              ← <wire-layer> SVG paths
│   ├── component-sidebar.js        ← <component-sidebar> draggable parts palette
│   ├── serial-monitor.js          ← <serial-monitor> terminal
│   ├── status-bar.js              ← <status-bar> info display
│   └── pin-tooltip.js             ← Shared pin/wire tooltip element
├── modules/
│   ├── संवादः.js                   ← Transport client & JSON-RPC
│   ├── वाहकः.js                   ← Abstract transport interface (class)
│   ├── तन्तुवाहकः.js               ← WebSocket transport (MVP)
│   ├── दशाकोषः.js                 ← Reactive state store
│   ├── परिपथ_चित्रकः.js            ← Canvas renderer / layout engine
│   ├── तार_मार्गः.js               ← Wire routing algorithm
│   └── निवेश_प्रबन्धकः.js          ← Input event handler
├── data/
│   └── परिपथवर्णनम्.json           ← Default circuit descriptor (blink example)
├── assets/
│   └── arduino-uno.svg            ← Base SVG for Arduino board (or generated)
└── styles/
    └── theme.css                  ← CSS custom properties, colors, fonts
```
