# Top-Level System Flows

This document describes end-to-end data flows through the system. Each flow traces a user action or system event from origin to final effect, naming every module and message involved.

---

## 1. Application Startup & Circuit Load Flow

```
1. User opens the application in browser
   │
   ▼
2. <app-shell> initializes → mounts <sim-controls>, <circuit-canvas>, <serial-monitor>
   │
   ▼
3. संवादः (WebSocket Client) establishes connection to Backend
   │
   ▼
4. Backend यन्त्रम् accepts connection → sends यन्त्र_स्थितिः ("stopped", no firmware)
   │
   ▼
5. Frontend loads परिपथवर्णनम्.json (from embedded default or user upload)
   │
   ▼
6. परिपथ_चित्रकः parses भागाः[] and सम्बन्धाः[]
   │
   ├── Instantiates <arduino-board> at {वामः, उपरि}
   ├── Instantiates <led-element> with गुणाः (वर्णः, गामा, etc.)
   ├── Instantiates <pushbutton-element> with गुणाः (वर्णः, कुञ्चिका, etc.)
   └── Draws <wire-layer> SVG paths using routing hints
   │
   ▼
7. Frontend sends परिपथवर्णनम् to Backend (or Backend loads its own copy)
   │
   ▼
8. Backend यन्त्रम् validates and instantiates:
   ├── अर्डुइनो_फलकम् (pin mapping, on-board LEDs)
   ├── दीपः (anode/cathode pin registration in पिनजालम्)
   ├── बटनम् (4-pin contact registration in पिनजालम्)
   ├── पिनजालम् wires all सम्बन्धाः into nets
   └── कालचक्रम् initialized (आभासीकालः = 0)
   │
   ▼
9. Backend sends initial स्थिति_अद्यतनम् snapshot (all pins in default state)
   │
   ▼
10. Frontend दशाकोषः stores snapshot → all elements render initial state (LED off, button released)
```

---

## 2. Firmware Upload Flow

```
1. User clicks "Upload Firmware" in <sim-controls> → selects .hex file
   │
   ▼
2. <sim-controls> reads file as ArrayBuffer → base64 encodes
   │
   ▼
3. संवादः sends JSON-RPC request:
   {
     "jsonrpc": "2.0",
     "id": 1,
     "method": "यन्त्रप्रोग्रामः_स्थापनम्",
     "params": { "सञ्चिका": "blink.hex", "आँकडाः": "<base64>" }
   }
   │
   ▼
4. Backend यन्त्रप्रोग्रामः receives and parses Intel HEX:
   ├── Validates checksum for each record
   ├── Extracts data records (type 00) → byte array
   ├── Checks total size ≤ 32 KB
   └── On error → returns JSON-RPC error response
   │
   ▼
5. Writes bytes into अङ्कगणकः.कार्यक्रमस्मृतिः (flash memory)
   │
   ▼
6. Resets अङ्कगणकः:
   ├── कार्यक्रमगणकः (PC) = 0x0000
   ├── चितिसूचकः (SP) = 0x08FF (top of SRAM)
   ├── All registers R0–R31 = 0x00
   ├── SREG = 0x00
   └── All I/O registers = default values
   │
   ▼
7. Backend sends JSON-RPC success response:
   { "jsonrpc": "2.0", "id": 1, "result": { "सफलम्": true, "आकारः": 2048 } }
   │
   ▼
8. Backend sends यन्त्र_स्थितिः ("stopped", firmware loaded)
   │
   ▼
9. Frontend <sim-controls> enables "Start" button
```

---

## 3. Simulation Start & Main Loop Flow

```
1. User clicks "Start" in <sim-controls>
   │
   ▼
2. संवादः sends: { "method": "यन्त्र_नियन्त्रणम्", "params": { "क्रिया": "आरम्भः" } }
   │
   ▼
3. यन्त्रम् sets चालितम् = true → enters main simulation loop
   │
   ▼
4. MAIN LOOP (repeats until चालितम् == false):
   │
   ├── 4a. अङ्कगणकः.एकपदम्()
   │   ├── Fetch opcode from कार्यक्रमस्मृतिः[कार्यक्रमगणकः]
   │   ├── Decode instruction
   │   ├── Execute (ALU operation, memory access, branch, etc.)
   │   ├── Advance कार्यक्रमगणकः
   │   ├── Advance कालचक्रम्.आभासीकालः by (cycles × 62.5 ns)
   │   └── If GPIO register (PORTx/DDRx) written:
   │       └── Notify पिनजालम् of pin state change
   │
   ├── 4b. कालचक्रम्.घटनाः_प्रक्रिया()
   │   ├── Pop all events from घटनापङ्क्तिः where timestamp ≤ आभासीकालः
   │   ├── Execute each event's callback (timer overflow, bounce transition, etc.)
   │   └── If callback changes pin state → notify पिनजालम्
   │
   ├── 4c. पिनजालम् propagation (if any pin changed):
   │   ├── Recalculate affected nets (drive strength resolution)
   │   ├── Fire पिन_परिवर्तनम् callbacks on changed pins
   │   ├── Notify घटकाः (दीपः recalculates प्रज्वलितम्, etc.)
   │   └── Notify अङ्कगणकः if external interrupt pin changed (INT0/INT1)
   │
   ├── 4d. Snapshot check:
   │   └── If (any state changed) AND (≥ 12.5 ms since last snapshot):
   │       └── Emit स्थिति_अद्यतनम् over WebSocket
   │
   └── 4e. Check incoming frontend events (non-blocking):
       ├── Button press/release → update बटनम् → update पिनजालम्
       ├── Serial input → write to USART RX buffer
       └── Control commands → pause/resume/reset/step
   │
   ▼
5. Loop exits when चालितम् = false
   │
   ▼
6. Backend sends यन्त्र_स्थितिः ("stopped") + final स्थिति_अद्यतनम्
```

---

## 4. Button Press → LED Toggle Flow (Typical Firmware)

This traces a complete user interaction through all layers, assuming firmware:
```c
void setup() {
  pinMode(2, INPUT_PULLUP);  // Button on D2
  pinMode(13, OUTPUT);        // LED on D13
}
void loop() {
  if (digitalRead(2) == LOW) {
    digitalWrite(13, HIGH);
  } else {
    digitalWrite(13, LOW);
  }
}
```

```
1. User clicks <pushbutton-element> (mouse down)
   │
   ▼
2. निवेश_प्रबन्धकः captures mousedown event
   │
   ▼
3. संवादः sends:
   { "method": "बटन_निपीडनम्", "params": { "भागनाम": "बटनम्1", "क्रिया": "निपीडनम्" } }
   │
   ▼
4. यन्त्रम् routes event to बटनम्1.निपीडनम्()
   │
   ▼
5. If प्रत्यावर्तनम् == "1" (bounce enabled):
   ├── बटनम्1 schedules ~50 alternating bridge/isolate events in कालचक्रम्
   │   spanning ~1 ms of virtual time
   ├── Each event updates पिनजालम्: D2 net toggles between उच्चः and निम्नः
   ├── पिन_परिवर्तनम् callbacks fire for each transition
   ├── If INT0 enabled: multiple ISR invocations (firmware bug if no debounce)
   └── After ~1 ms, contacts settle to bridged (D2 = निम्नः)
   │
   If प्रत्यावर्तनम् == "0" (bounce disabled):
   ├── बटनम्1 immediately bridges contacts
   ├── पिनजालम्: D2 net = निम्नः (GND wins over INPUT_PULLUP)
   └── Single पिन_परिवर्तनम् callback fires
   │
   ▼
6. अङ्कगणकः continues executing firmware instructions
   │
   ▼
7. Firmware executes `digitalRead(2)`:
   ├── Reads PIND register, bit 2
   ├── पिनजालम् returns current D2 net state = निम्नः
   └── Returns LOW
   │
   ▼
8. Firmware executes `digitalWrite(13, HIGH)`:
   ├── Writes PORTB bit 5 = 1
   └── अङ्कगणकः notifies पिनजालम्: D13 output = उच्चः
   │
   ▼
9. पिनजालम् recalculates D13 net:
   ├── D13 (OUTPUT HIGH) → net = उच्चः
   ├── Fires पिन_परिवर्तनम् callback on D13
   └── Notifies दीपः1 (anode pin changed)
   │
   ▼
10. दीपः1 evaluates:
    ├── धनाग्रम् (Anode, D13) = उच्चः
    ├── ऋणाग्रम् (Cathode, GND) = निम्नः
    └── प्रज्वलितम् = true
    │
    ▼
11. अर्डुइनो_फलकम् evaluates:
    └── On-board LED L (D13) = उच्चः → L lit
    │
    ▼
12. यन्त्रम् emits स्थिति_अद्यतनम् (at next throttle window):
    {
      "method": "स्थिति_अद्यतनम्",
      "params": {
        "कालः": 1500000,
        "पिनाः": { "uno1:13": {"स्थितिः": "उच्चः"}, "uno1:2": {"स्थितिः": "निम्नः"} },
        "घटकाः": { "दीपः1": {"प्रज्वलितम्": true}, "बटनम्1": {"निपीडितम्": true} },
        "सूचकदीपाः": { "L": true, "ON": true }
      }
    }
    │
    ▼
13. Frontend संवादः receives → updates दशाकोषः
    │
    ▼
14. दशाकोषः notifies subscribed elements:
    ├── <led-element> → renders glowing LED
    ├── <arduino-board> → lights up L LED
    └── <pushbutton-element> → shows pressed state
```

---

## 5. Button Release Flow

```
1. User releases <pushbutton-element> (mouse up)
   │
   ▼
2. संवादः sends: { "method": "बटन_निपीडनम्", "params": { "भागनाम": "बटनम्1", "क्रिया": "मुक्तिः" } }
   │
   ▼
3. बटनम्1.मुक्तिः() → isolates contacts (with or without bounce)
   │
   ▼
4. पिनजालम्: D2 net loses GND drive → INPUT_PULLUP takes over → D2 = उच्चः
   │
   ▼
5. Firmware: digitalRead(2) returns HIGH → digitalWrite(13, LOW)
   │
   ▼
6. पिनजालम्: D13 = निम्नः → दीपः1.प्रज्वलितम् = false → L LED off
   │
   ▼
7. स्थिति_अद्यतनम् emitted → frontend renders LED off, button released
```

---

## 6. Serial Output Flow

```
1. Firmware: Serial.begin(9600)
   │
   ▼
2. अङ्कगणकः writes UBRR0 = 103 (9600 baud at 16 MHz), enables TX in UCSR0B
   │
   ▼
3. Firmware: Serial.println("Hello")
   │
   ▼
4. अङ्कगणकः writes 'H' to UDR0 register
   │
   ▼
5. क्रमसञ्चारः detects UDR0 write:
   ├── Buffers byte
   ├── Schedules TX complete event in कालचक्रम् (10 bits × 1/9600 ≈ 1.04 ms)
   └── Sets UCSR0A.UDRE (data register empty) for next byte
   │
   ▼
6. Firmware writes remaining bytes ('e', 'l', 'l', 'o', '\r', '\n') sequentially
   │
   ▼
7. क्रमसञ्चारः accumulates bytes → emits to यन्त्रम् when line complete or buffer full
   │
   ▼
8. यन्त्रम् sends:
   { "method": "क्रम_निर्गमः", "params": { "आँकडाः": "Hello\r\n" } }
   │
   ▼
9. Frontend संवादः → <serial-monitor> displays "Hello"
   │
   ▼
10. अर्डुइनो_फलकम्: TX LED flashes during transmission
```

---

## 7. Serial Input Flow

```
1. User types "abc" in <serial-monitor> and presses Enter
   │
   ▼
2. <serial-monitor> appends configured newline (नवपङ्क्तिः, e.g., "\n")
   │
   ▼
3. संवादः sends:
   { "method": "क्रम_निवेशः", "params": { "आँकडाः": "abc\n" } }
   │
   ▼
4. यन्त्रम् routes bytes to क्रमसञ्चारः RX buffer
   │
   ▼
5. क्रमसञ्चारः feeds bytes into USART RX:
   ├── Places first byte in UDR0 (RX side)
   ├── Sets UCSR0A.RXC (receive complete) flag
   ├── If RXCIE enabled → fires USART_RX interrupt
   └── Schedules next byte delivery based on baud timing
   │
   ▼
6. Firmware: Serial.available() returns > 0
   │
   ▼
7. Firmware: Serial.read() returns 'a'
   ├── Reads UDR0 → clears RXC flag
   └── Next byte loaded into UDR0 by क्रमसञ्चारः
   │
   ▼
8. अर्डुइनो_फलकम्: RX LED flashes during reception
```

---

## 8. Simulation Speed Control Flow

```
1. User adjusts speed slider in <sim-controls> (e.g., 2x)
   │
   ▼
2. संवादः sends:
   { "method": "यन्त्र_नियन्त्रणम्", "params": { "क्रिया": "गतिः", "गतिगुणकः": 2.0 } }
   │
   ▼
3. यन्त्रम् adjusts main loop:
   ├── Executes more instructions per wall-clock interval
   ├── कालचक्रम् still advances correctly per instruction cycles
   └── Virtual time runs faster relative to real time
   │
   ▼
4. GUI update throttle remains at ~12.5 ms real time
   ├── State snapshots may show larger time jumps between updates
   └── User sees faster LED blinking, faster serial output
```

---

## 9. Single-Step Debug Flow

```
1. User clicks "Step" in <sim-controls> (simulation paused)
   │
   ▼
2. संवादः sends: { "method": "यन्त्र_नियन्त्रणम्", "params": { "क्रिया": "एकपदम्" } }
   │
   ▼
3. यन्त्रम् executes exactly one cycle of the main loop:
   ├── अङ्कगणकः.एकपदम्() — one instruction
   ├── कालचक्रम्.घटनाः_प्रक्रिया() — any events at this time
   └── Immediate स्थिति_अद्यतनम् (no throttle in step mode)
   │
   ▼
4. Backend sends state snapshot with:
   ├── Updated कालः (virtual time)
   ├── Current कार्यक्रमगणकः (PC) value
   ├── Changed pin/component states (if any)
   └── Instruction that was executed (for debug display)
   │
   ▼
5. Frontend updates all elements + shows PC / instruction in status bar
```

---

## 10. Error & Disconnect Recovery Flow

```
1. WebSocket connection drops (network issue, browser tab suspend)
   │
   ▼
2. Backend detects disconnection:
   ├── Pauses simulation (चालितम् = false)
   └── Preserves full state (CPU, netlist, components, virtual time)
   │
   ▼
3. Frontend संवादः detects close event:
   ├── Shows "Disconnected" status
   └── Begins reconnection attempts (exponential backoff)
   │
   ▼
4. Connection re-established
   │
   ▼
5. Backend sends:
   ├── यन्त्र_स्थितिः ("stopped", firmware loaded)
   └── Full स्थिति_अद्यतनम् snapshot (current state of everything)
   │
   ▼
6. Frontend दशाकोषः replaces state → all elements re-render to current state
   │
   ▼
7. User can resume simulation from where it paused
```
