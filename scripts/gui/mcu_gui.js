/**
 * <app-shell> — top-level layout element.
 * Renders toolbar, sim-controls, sidebar + canvas, serial-monitor, status-bar.
 */
class अनुप्रयोगकवचम् extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="अनुप्रयोग-आवरणम्">
        <header class="उपकरणपट्टी">
          <div class="शीर्षक-समूहः">
            <span class="लोगो">⚡ PivotVLSI</span>
            <span class="योजना-नाम">Arduino Simulator</span>
          </div>
          <div class="उपकरण-क्रियाः">
            <button class="उपकरण-बटन् hex-upload-btn" title="Upload Firmware (.hex)">
              📁 Upload .hex
            </button>
            <input type="file" class="hex-file-input" accept=".hex" hidden />
            <button class="उपकरण-बटन्" title="Help">❓ Help</button>
          </div>
        </header>

        <div class="नियन्त्रण-पट्टी">
          <button class="नियन्त्रण-बटन् आरम्भ-बटन्" title="Start Simulation" disabled>
            ▶ Start
          </button>
          <button class="नियन्त्रण-बटन् विराम-बटन्" title="Stop Simulation" disabled hidden>
            ⏹ Stop
          </button>
          <button class="नियन्त्रण-बटन् एकपद-बटन्" title="Single Step" disabled>
            ↷ Step
          </button>
          <button class="नियन्त्रण-बटन् पुनःस्थापन-बटन्" title="Reset Simulation">
            ↺ Reset
          </button>
          <div class="गति-नियन्त्रणम्">
            <label for="speed-select">Speed:</label>
            <select id="speed-select" class="गति-चयनम्">
              <option value="0.5">0.5x</option>
              <option value="1" selected>1x</option>
              <option value="2">2x</option>
              <option value="4">4x</option>
            </select>
          </div>
        </div>

        <div class="कार्यक्षेत्र-पटलम्" role="tablist" aria-label="Workspace tabs">
          <button class="पटल-बटन् सक्रिय-पटलम्" role="tab" aria-selected="true" data-tab="circuit">Circuit</button>
          <button class="पटल-बटन्" role="tab" aria-selected="false" data-tab="firmware">Firmware</button>
          <button class="पटल-बटन्" role="tab" aria-selected="false" data-tab="debug">Debug</button>
        </div>

        <main class="मुख्य-क्षेत्रम्" id="circuit-tab-panel">
          <aside class="घटक-पार्श्वपट्टी" id="component-sidebar">
            <div class="संग्रह-समूहः">
              <div class="संग्रह-शीर्षम्" data-collection="board">
                <svg viewBox="0 0 16 16" width="12" height="12"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Board
              </div>
              <div class="संग्रह-सूचि" data-collection="board">
                <div class="घटक-कार्ड" draggable="true" data-type="wokwi-arduino-uno" data-tooltip="Arduino Uno — ATmega328P board, 31 pins">
                  <svg viewBox="0 0 52 36" width="44" height="30" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="4" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="8" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="12" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="16" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="20" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="28" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="32" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="36" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="40" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="44" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="48" cy="2" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/>
                    <rect x="1" y="5" width="50" height="26" rx="2" fill="#2E7D32" stroke="#1B5E20" stroke-width="1"/>
                    <rect x="3" y="10" width="8" height="6" rx="1" fill="#B0BEC5"/>
                    <rect x="30" y="12" width="12" height="10" rx="1" fill="#1a1a1a" stroke="#333" stroke-width="0.5"/>
                    <circle cx="18" cy="13" r="1.5" fill="#4CAF50"/><circle cx="22" cy="13" r="1.5" fill="#FFC107"/>
                    <text x="16" y="24" font-size="4" fill="#A5D6A7" font-family="sans-serif" font-weight="bold">UNO</text>
                    <circle cx="8" cy="34" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="12" cy="34" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="16" cy="34" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="20" cy="34" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="36" cy="34" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="40" cy="34" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/><circle cx="44" cy="34" r="1.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.5"/>
                  </svg>
                </div>
              </div>

              <div class="संग्रह-शीर्षम्" data-collection="input">
                <svg viewBox="0 0 16 16" width="12" height="12"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Input
              </div>
              <div class="संग्रह-सूचि" data-collection="input">
                <div class="घटक-कार्ड" draggable="true" data-type="wokwi-pushbutton" data-tooltip="Push Button — Tactile switch, 2 pins">
                  <svg viewBox="0 0 36 48" width="30" height="40" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="18" cy="4" r="2" fill="#C8A415" stroke="#7A6300" stroke-width="0.8"/>
                    <rect x="4" y="8" width="28" height="32" rx="3" fill="#37474F" stroke="#263238" stroke-width="1"/>
                    <circle cx="18" cy="24" r="10" fill="#546E7A" stroke="#455A64" stroke-width="1"/>
                    <circle cx="18" cy="24" r="6" fill="#78909C"/>
                    <circle cx="18" cy="24" r="3" fill="#B0BEC5"/>
                    <circle cx="18" cy="44" r="2" fill="#C8A415" stroke="#7A6300" stroke-width="0.8"/>
                  </svg>
                </div>
              </div>

              <div class="संग्रह-शीर्षम्" data-collection="output">
                <svg viewBox="0 0 16 16" width="12" height="12"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Output
              </div>
              <div class="संग्रह-सूचि" data-collection="output">
                <div class="घटक-कार्ड" draggable="true" data-type="wokwi-led" data-tooltip="LED — Light-emitting diode, 2 pins (A, K)">
                  <svg viewBox="0 0 36 48" width="30" height="40" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="18" cy="14" rx="11" ry="13" fill="#EF5350" opacity="0.85"/>
                    <ellipse cx="18" cy="14" rx="7" ry="9" fill="#FF8A80" opacity="0.5"/>
                    <ellipse cx="18" cy="14" rx="3" ry="4" fill="#FFCDD2" opacity="0.7"/>
                    <line x1="26" y1="4" x2="26" y2="24" stroke="#C62828" stroke-width="1"/>
                    <rect x="13" y="26" width="2" height="16" rx="0.5" fill="#9E9E9E"/>
                    <rect x="21" y="26" width="2" height="16" rx="0.5" fill="#9E9E9E"/>
                    <circle cx="14" cy="44" r="2" fill="#C8A415" stroke="#7A6300" stroke-width="0.8"/>
                    <circle cx="22" cy="44" r="2" fill="#C8A415" stroke="#7A6300" stroke-width="0.8"/>
                  </svg>
                </div>
              </div>

              <div class="संग्रह-शीर्षम्" data-collection="connector">
                <svg viewBox="0 0 16 16" width="12" height="12"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Connector
              </div>
              <div class="संग्रह-सूचि" data-collection="connector">
                <div class="घटक-कार्ड तार-बटन्" data-tooltip="Wire — Click or press w to enter wire mode">
                  <svg viewBox="0 0 48 48" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="8" cy="24" r="4" fill="#1E88E5" stroke="#1565C0" stroke-width="1"/>
                    <circle cx="40" cy="24" r="4" fill="#1E88E5" stroke="#1565C0" stroke-width="1"/>
                    <path d="M12 24 C20 14, 28 34, 36 24" stroke="#1E88E5" stroke-width="3" fill="none" stroke-linecap="round"/>
                    <circle cx="8" cy="24" r="1.5" fill="white"/>
                    <circle cx="40" cy="24" r="1.5" fill="white"/>
                  </svg>
                </div>
              </div>
            </div>
          </aside>

          <div class="कैनवास-आवरणम्">
            <div class="कैनवास-उपकरणपट्टी" id="canvas-toolbar">
              <button class="कैनवास-बटन्" id="rotate-btn" title="Rotate CW (R)">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
              </button>
              <button class="कैनवास-बटन्" id="rotate-ccw-btn" title="Rotate CCW (Shift+R)">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 1 0 2.12-9.36L1 10"/></svg>
              </button>
              <button class="कैनवास-बटन्" id="zoom-in-btn" title="Zoom In (Ctrl +)">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              </button>
              <button class="कैनवास-बटन्" id="zoom-out-btn" title="Zoom Out (Ctrl -)">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              </button>
              <button class="कैनवास-बटन्" id="delete-btn" title="Delete (Del)">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </div>
            <div class="कैनवास-स्थानम्" id="circuit-canvas">
              <svg class="तार-परत" id="wire-layer" xmlns="http://www.w3.org/2000/svg"></svg>
              <p class="स्थानधारक-सन्देशः">Drag components here to build a circuit</p>
            </div>
          </div>
        </main>

        <section class="यन्त्रप्रोग्राम-सम्पादकः" id="firmware-tab-panel" hidden>
          <div class="सम्पादक-शीर्षम्">
            <span>Firmware — Embedded C Editor &amp; Intel HEX Viewer</span>
            <div class="सम्पादक-क्रियाः">
              <label for="firmware-board-select">Board:
                <select id="firmware-board-select" class="नवपङ्क्ति-चयनम्">
                  <option value="uno1">uno1</option>
                </select>
              </label>
              <button class="छोटा-बटन्" id="convert-hex-btn" type="button">Convert to HEX</button>
              <button class="छोटा-बटन्" id="firmware-apply-btn" type="button">Load into Simulator</button>
            </div>
          </div>
          <div class="सम्पादक-विभाजनम्">
            <div class="सम्पादक-पट्टिका">
              <label for="c-code-editor">Embedded C Code (main.c)</label>
              <textarea id="c-code-editor" class="सम्पादक-क्षेत्रम्" spellcheck="false" placeholder="#include &lt;avr/io.h&gt;&#10;&#10;int main(void) {&#10;  DDRB |= (1 &lt;&lt; PB5);&#10;  while (1) {&#10;    PORTB ^= (1 &lt;&lt; PB5);&#10;  }&#10;}"></textarea>
            </div>
            <div class="सम्पादक-पट्टिका">
              <label for="hex-viewer-output">Converted Intel HEX Viewer (.hex)</label>
              <textarea id="hex-viewer-output" class="सम्पादक-क्षेत्रम् षोडशाङ्क-दर्शकः" readonly spellcheck="false" placeholder=":10000000... (Click 'Convert to HEX' or upload a .hex file)"></textarea>
            </div>
          </div>
        </section>

        <section class="दोषनिवारण-पटलम्" id="debug-tab-panel" hidden>
          <div class="सम्पादक-शीर्षम्">
            <span>Debug Window</span>
            <label for="debug-board-select">Board:
              <select id="debug-board-select" class="नवपङ्क्ति-चयनम्">
                <option value="uno1">uno1</option>
              </select>
            </label>
          </div>
          <div class="दोषनिवारण-खण्डः">
            <h3>CPU Registers (ATmega328P)</h3>
            <pre id="debug-registers" class="दोषनिवारण-पाठः">PC: 0x0000  SP: 0x08FF  SREG: 0x00 (I:0 T:0 H:0 S:0 V:0 N:0 Z:0 C:0)</pre>
          </div>
          <div class="दोषनिवारण-खण्डः">
            <h3>GPIO Pin States</h3>
            <pre id="debug-gpio" class="दोषनिवारण-पाठः">D13: LOW (INPUT) | D2: HIGH (INPUT_PULLUP)</pre>
          </div>
          <div class="दोषनिवारण-खण्डः">
            <h3>Execution &amp; Event Log</h3>
            <pre id="debug-log" class="दोषनिवारण-पाठः">Simulator ready. Load firmware and press Start or Step.</pre>
          </div>
        </section>

        <div class="क्रमदर्शक-क्षेत्रम्" id="serial-area" style="display:none">
          <div class="क्रमदर्शक-शीर्षम्">
            <span>Serial Monitor</span>
            <div class="क्रमदर्शक-क्रियाः">
              <button class="छोटा-बटन्" title="Clear">Clear</button>
              <button class="छोटा-बटन् क्रमदर्शक-संक्षिप्त" title="Collapse">▼</button>
            </div>
          </div>
          <pre class="क्रम-निर्गमः" id="serial-output"></pre>
          <div class="क्रम-निवेश-पट्टी">
            <input type="text" class="क्रम-निवेश-क्षेत्रम्" id="serial-input"
              placeholder="Type here..." />
            <button class="छोटा-बटन्">Send</button>
            <label>Newline:
              <select class="नवपङ्क्ति-चयनम्" id="newline-select">
                <option value="lf" selected>LF</option>
                <option value="cr">CR</option>
                <option value="crlf">CRLF</option>
                <option value="none">None</option>
              </select>
            </label>
          </div>
        </div>

        <footer class="स्थितिपट्टी">
          <span class="स्थिति-खण्डः" id="status-mode">Mode: Select</span>
          <span class="स्थिति-विभाजकः">│</span>
          <span class="स्थिति-खण्डः" id="status-coords">X: 0, Y: 0</span>
          <span class="स्थिति-विभाजकः">│</span>
          <span class="स्थिति-खण्डः" id="status-zoom">Zoom: 100%</span>
          <span class="स्थिति-विभाजकः">│</span>
          <span class="स्थिति-खण्डः" id="sim-state">Stopped</span>
          <span class="स्थिति-विभाजकः">│</span>
          <span class="स्थिति-खण्डः" id="sim-time">0.000 000 s</span>
          <span class="स्थिति-विभाजकः">│</span>
          <span class="स्थिति-खण्डः">16 MHz</span>
          <span class="स्थिति-विभाजकः">│</span>
          <span class="स्थिति-खण्डः" id="connection-status">Disconnected</span>
          <span class="स्थिति-विभाजकः">│</span>
          <span class="स्थिति-खण्डः" id="firmware-info">No firmware</span>
        </footer>
      </div>
    `;

    this._setupStyles();
    this._bindEvents();
  }

  _setupStyles() {
    const शैली = document.createElement('style');
    शैली.textContent = `
      .अनुप्रयोग-आवरणम् {
        display: flex;
        flex-direction: column;
        height: 100vh;
        width: 100vw;
      }

      /* Toolbar */
      .उपकरणपट्टी {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: var(--toolbar-height);
        background: var(--toolbar-bg);
        color: var(--toolbar-text);
        padding: 0 16px;
        flex-shrink: 0;
      }
      .शीर्षक-समूहः {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .लोगो {
        font-size: 18px;
        font-weight: 700;
      }
      .योजना-नाम {
        font-size: 14px;
        opacity: 0.9;
      }
      .उपकरण-क्रियाः {
        display: flex;
        gap: 8px;
      }
      .उपकरण-बटन् {
        background: rgba(255,255,255,0.15);
        color: var(--toolbar-text);
        border: 1px solid rgba(255,255,255,0.3);
        border-radius: 4px;
        padding: 6px 12px;
        cursor: pointer;
        font-size: 13px;
      }
      .उपकरण-बटन्:hover {
        background: rgba(255,255,255,0.25);
      }

      /* Sim Controls */
      .नियन्त्रण-पट्टी {
        display: flex;
        align-items: center;
        gap: 8px;
        height: var(--controls-height);
        background: #FAFAFA;
        border-bottom: 1px solid var(--panel-border);
        padding: 0 16px;
        flex-shrink: 0;
      }
      .नियन्त्रण-बटन् {
        border: 1px solid var(--panel-border);
        border-radius: 4px;
        padding: 6px 14px;
        cursor: pointer;
        font-size: 13px;
        background: var(--btn-bg);
        color: var(--text-primary);
      }
      .नियन्त्रण-बटन्:hover:not(:disabled) {
        background: var(--btn-hover);
      }
      .नियन्त्रण-बटन्:disabled {
        background: var(--btn-disabled-bg);
        color: var(--btn-disabled-text);
        cursor: not-allowed;
      }
      .आरम्भ-बटन्:not(:disabled) {
        background: var(--accent-green);
        color: white;
        border-color: var(--accent-green);
      }
      .विराम-बटन्:not(:disabled) {
        background: var(--accent-red);
        color: white;
        border-color: var(--accent-red);
      }
      .गति-नियन्त्रणम् {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--text-secondary);
      }
      .गति-चयनम् {
        border: 1px solid var(--panel-border);
        border-radius: 4px;
        padding: 4px 8px;
        font-size: 13px;
      }

      /* Main area: sidebar + canvas */
      .मुख्य-क्षेत्रम् {
        flex: 1;
        display: flex;
        flex-direction: row;
        overflow: hidden;
      }

      /* Component Sidebar */
      .घटक-पार्श्वपट्टी {
        width: 68px;
        min-width: 68px;
        background: #FAFAFA;
        border-right: 1px solid var(--panel-border);
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        overflow-y: auto;
      }
      .संग्रह-शीर्षम् {
        padding: 8px 6px;
        font-size: 10px;
        font-weight: 700;
        color: var(--text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.3px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 4px;
        border-bottom: 1px solid var(--panel-border);
        user-select: none;
      }
      .संग्रह-शीर्षम्:hover { background: #F0F0F0; }
      .संग्रह-शीर्षम् svg { transition: transform 0.2s; }
      .संग्रह-शीर्षम्.संकुचित svg { transform: rotate(-90deg); }
      .संग्रह-सूचि {
        padding: 6px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .संग्रह-सूचि.संकुचित { display: none; }
      .घटक-कार्ड {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 6px;
        background: white;
        border: 1px solid var(--panel-border);
        border-radius: 6px;
        cursor: grab;
        transition: box-shadow 0.15s, border-color 0.15s;
        user-select: none;
        position: relative;
      }
      .घटक-कार्ड:hover {
        border-color: var(--accent-blue);
        box-shadow: 0 2px 8px rgba(33,150,243,0.15);
      }
      .घटक-कार्ड:active {
        cursor: grabbing;
        box-shadow: 0 4px 12px rgba(33,150,243,0.25);
      }
      .घटक-कार्ड[data-tooltip]:hover::after {
        content: attr(data-tooltip);
        position: absolute;
        left: calc(100% + 8px);
        top: 50%;
        transform: translateY(-50%);
        background: #333;
        color: white;
        padding: 6px 10px;
        border-radius: 4px;
        font-size: 12px;
        white-space: nowrap;
        z-index: 100;
        pointer-events: none;
      }

      /* Canvas toolbar (sticky so it never scrolls out of view) */
      .कैनवास-उपकरणपट्टी {
        position: sticky;
        top: 0;
        left: 0;
        z-index: 20;
        display: flex;
        gap: 4px;
        padding: 4px 8px;
        background: #F5F5F5;
        border-bottom: 1px solid var(--panel-border);
        flex-shrink: 0;
      }
      .कैनवास-बटन् {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        background: white;
        border: 1px solid var(--panel-border);
        border-radius: 4px;
        cursor: pointer;
        color: #555;
        transition: background 0.15s, border-color 0.15s;
      }
      .कैनवास-बटन्:hover {
        background: #E3F2FD;
        border-color: var(--accent-blue);
        color: var(--accent-blue);
      }
      .कैनवास-बटन्.सक्रिय-बटन् {
        background: #FFEBEE;
        border-color: #E53935;
        color: #E53935;
      }
      #circuit-canvas.तार-सक्रिय, #circuit-canvas.तार-सक्रिय * {
        cursor: crosshair !important;
      }
      #circuit-canvas.हटाओ-सक्रिय, #circuit-canvas.हटाओ-सक्रिय * {
        cursor: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'><text y='18' font-size='18'>%E2%9C%82</text></svg>") 8 8, crosshair !important;
      }

      /* Canvas area (same background as canvas so zoom never shows white) */
      .कैनवास-आवरणम् {
        flex: 1;
        overflow: auto;
        position: relative;
        background-color: var(--canvas-bg);
        background-image: radial-gradient(circle, #ccc 1px, transparent 1px);
        background-size: 20px 20px;
      }
      .कैनवास-स्थानम् {
        width: 100%;
        height: 100%;
        min-width: 2400px;
        min-height: 1600px;
        background-color: var(--canvas-bg);
        background-image: radial-gradient(circle, #ccc 1px, transparent 1px);
        background-size: 20px 20px;
        position: relative;
      }
      .कैनवास-स्थानम्.ड्रॉप-लक्ष्य {
        outline: 3px dashed var(--accent-blue);
        outline-offset: -3px;
        background: rgba(33,150,243,0.05);
      }
      .कैनवास-घटकम् {
        filter: drop-shadow(0 2px 4px rgba(0,0,0,0.15));
        transition: filter 0.1s;
      }
      .कैनवास-घटकम्:hover {
        filter: drop-shadow(0 3px 8px rgba(0,0,0,0.25));
      }
      .कैनवास-घटकम्.चयनित {
        outline: 2px solid var(--accent-blue);
        outline-offset: 3px;
        border-radius: 4px;
      }
      .कैनवास-स्थानम्.तार-सक्रिय {
        cursor: crosshair;
      }
      .तार-परत {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 10;
      }
      .तार-परत line, .तार-परत polyline {
        pointer-events: stroke;
        cursor: pointer;
      }
      .तार-परत line:hover, .तार-परत polyline:hover {
        stroke-width: 4;
        filter: drop-shadow(0 0 3px rgba(30,136,229,0.5));
      }
      .तार-परत line.चयनित-तार, .तार-परत polyline.चयनित-तार {
        stroke: #E53935;
        stroke-width: 4;
      }
      .तार-पूर्वावलोकन {
        stroke: #1E88E5;
        stroke-width: 2;
        stroke-dasharray: 6 4;
        pointer-events: none;
      }
      .पिन.संकेत-उपलब्ध {
        fill: #4CAF50 !important;
        filter: drop-shadow(0 0 6px rgba(76,175,80,0.7));
        animation: पिन-स्पन्दन 1s ease-in-out infinite;
      }
      .पिन.संकेत-व्यस्त {
        fill: #FF9800 !important;
        filter: drop-shadow(0 0 4px rgba(255,152,0,0.5));
      }
      @keyframes पिन-स्पन्दन {
        0%, 100% { r: 3.5; }
        50% { r: 5.5; }
      }
      .पिन {
        cursor: pointer;
        transition: r 0.1s, fill 0.1s;
      }
      .पिन:hover {
        r: 5;
        fill: var(--accent-blue);
        filter: drop-shadow(0 0 4px rgba(33,150,243,0.6));
      }
      .स्थानधारक-सन्देशः {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: var(--text-disabled);
        font-size: 18px;
        pointer-events: none;
      }

      /* Serial Monitor */
      .क्रमदर्शक-क्षेत्रम् {
        border-top: 1px solid var(--panel-border);
        background: var(--serial-bg);
        display: flex;
        flex-direction: column;
        max-height: 200px;
        flex-shrink: 0;
      }
      .क्रमदर्शक-शीर्षम् {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 4px 12px;
        background: #F5F5F5;
        border-bottom: 1px solid var(--panel-border);
        font-size: 13px;
        font-weight: 600;
      }
      .क्रमदर्शक-क्रियाः {
        display: flex;
        gap: 4px;
      }
      .छोटा-बटन् {
        border: 1px solid var(--panel-border);
        border-radius: 3px;
        padding: 2px 8px;
        background: var(--btn-bg);
        cursor: pointer;
        font-size: 12px;
      }
      .छोटा-बटन्:hover {
        background: var(--btn-hover);
      }
      .क्रम-निर्गमः {
        flex: 1;
        overflow-y: auto;
        padding: 8px 12px;
        font-family: var(--font-mono);
        font-size: 13px;
        min-height: 80px;
        color: var(--serial-text);
      }
      .क्रम-निवेश-पट्टी {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border-top: 1px solid var(--panel-border);
        font-size: 13px;
      }
      .क्रम-निवेश-क्षेत्रम् {
        flex: 1;
        border: 1px solid var(--panel-border);
        border-radius: 3px;
        padding: 4px 8px;
        font-family: var(--font-mono);
        font-size: 13px;
      }
      .नवपङ्क्ति-चयनम् {
        border: 1px solid var(--panel-border);
        border-radius: 3px;
        padding: 2px 4px;
        font-size: 12px;
      }

      /* Workspace Tabs */
      .कार्यक्षेत्र-पटलम् {
        display: flex;
        background: #F5F5F5;
        border-bottom: 1px solid var(--panel-border);
        padding: 0 16px;
        gap: 4px;
        flex-shrink: 0;
      }
      .पटल-बटन् {
        background: transparent;
        border: none;
        border-bottom: 2px solid transparent;
        padding: 8px 16px;
        cursor: pointer;
        font-size: 13px;
        color: var(--text-primary);
      }
      .पटल-बटन्.सक्रिय-पटलम् {
        border-bottom-color: var(--accent-blue);
        font-weight: 600;
        color: var(--accent-blue);
      }
      .यन्त्रप्रोग्राम-सम्पादकः, .दोषनिवारण-पटलम् {
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 12px 16px;
        gap: 10px;
        overflow-y: auto;
        background: #FFFFFF;
      }
      .यन्त्रप्रोग्राम-सम्पादकः[hidden], .दोषनिवारण-पटलम्[hidden], .मुख्य-क्षेत्रम्[hidden] {
        display: none;
      }
      .सम्पादक-शीर्षम् {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 13px;
        font-weight: 600;
      }
      .सम्पादक-क्रियाः {
        display: flex;
        gap: 8px;
      }
      .सम्पादक-विभाजनम् {
        flex: 1;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        min-height: 0;
      }
      .सम्पादक-पट्टिका {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-height: 0;
      }
      .सम्पादक-पट्टिका label {
        font-size: 12px;
        color: var(--text-secondary, #555);
        font-weight: 600;
      }
      .षोडशाङ्क-दर्शकः {
        background: #F8F9FA;
        color: #1A237E;
      }
      .सम्पादक-क्षेत्रम् {
        flex: 1;
        width: 100%;
        font-family: var(--font-mono);
        font-size: 13px;
        padding: 10px;
        border: 1px solid var(--panel-border);
        border-radius: 4px;
        resize: none;
      }
      .दोषनिवारण-खण्डः h3 {
        font-size: 13px;
        margin-bottom: 4px;
      }
      .दोषनिवारण-पाठः {
        background: #F5F5F5;
        border: 1px solid var(--panel-border);
        border-radius: 4px;
        padding: 8px;
        font-family: var(--font-mono);
        font-size: 12px;
        white-space: pre-wrap;
      }

      /* Status Bar */
      .स्थितिपट्टी {
        display: flex;
        align-items: center;
        height: var(--statusbar-height);
        background: var(--statusbar-bg);
        border-top: 1px solid var(--panel-border);
        padding: 0 16px;
        font-size: 12px;
        color: var(--statusbar-text);
        flex-shrink: 0;
      }
      .स्थिति-खण्डः {
        padding: 0 8px;
      }
      .स्थिति-विभाजकः {
        color: var(--panel-border);
      }
    `;
    this.prepend(शैली);
  }

  _bindEvents() {
    // Workspace tab switching (Circuit / Firmware / Debug)
    const पटल_बटनानि = this.querySelectorAll('.पटल-बटन्');
    const पटल_मानचित्रम् = {
      circuit: this.querySelector('#circuit-tab-panel'),
      firmware: this.querySelector('#firmware-tab-panel'),
      debug: this.querySelector('#debug-tab-panel')
    };
    पटल_बटनानि.forEach((बटन्) => {
      बटन्.addEventListener('click', () => {
        const लक्ष्य = बटन्.dataset.tab;
        पटल_बटनानि.forEach((ख) => {
          const सक्रिय = ख === बटन्;
          ख.classList.toggle('सक्रिय-पटलम्', सक्रिय);
          ख.setAttribute('aria-selected', String(सक्रिय));
        });
        for (const [नाम, पैनल] of Object.entries(पटल_मानचित्रम्)) {
          if (पैनल) पैनल.hidden = नाम !== लक्ष्य;
        }
      });
    });

    // Embedded C -> Intel HEX conversion & Load into Simulator
    const परिवर्तन_बटन् = this.querySelector('#convert-hex-btn');
    const स्थापन_बटन् = this.querySelector('#firmware-apply-btn');
    const संहिता_क्षेत्रम् = this.querySelector('#c-code-editor');
    const षोडशाङ्क_क्षेत्रम् = this.querySelector('#hex-viewer-output');
    if (परिवर्तन_बटन् && संहिता_क्षेत्रम् && षोडशाङ्क_क्षेत्रम्) {
      परिवर्तन_बटन्.addEventListener('click', () => {
        षोडशाङ्क_क्षेत्रम्.value = this._षोडशाङ्क_परिवर्तनम्(संहिता_क्षेत्रम्.value || '');
      });
    }
    if (स्थापन_बटन् && षोडशाङ्क_क्षेत्रम्) {
      स्थापन_बटन्.addEventListener('click', () => {
        const षोडशाङ्कः = षोडशाङ्क_क्षेत्रम्.value.trim();
        if (!षोडशाङ्कः) return;
        const सूचना = this.querySelector('#firmware-info');
        if (सूचना) सूचना.textContent = `main.hex (${षोडशाङ्कः.length} bytes)`;
        const आरम्भ = this.querySelector('.आरम्भ-बटन्');
        const एकपद = this.querySelector('.एकपद-बटन्');
        if (आरम्भ) आरम्भ.disabled = false;
        if (एकपद) एकपद.disabled = false;
        const अभिलेखः = this.querySelector('#debug-log');
        if (अभिलेखः) अभिलेखः.textContent += `\nLoaded main.hex (${षोडशाङ्कः.length} bytes) into simulator.`;
      });
    }

    // Upload firmware
    const uploadBtn = this.querySelector('.hex-upload-btn');
    const fileInput = this.querySelector('.hex-file-input');
    uploadBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (घटना) => {
      const सञ्चिका = घटना.target.files[0];
      if (!सञ्चिका) return;
      if (!सञ्चिका.name.endsWith('.hex')) {
        alert('Only .hex files are supported');
        return;
      }
      this.dispatchEvent(new CustomEvent('firmware-selected', {
        detail: { सञ्चिका },
        bubbles: true
      }));
    });

    // Pin style: dark yellow with dark outline for visibility on green PCB
    const पिनR = 4.5;
    const पिनFill = '#C8A415';
    const पिनStroke = '#7A6300';
    const पिनSW = 1.4;
    const पिन = (name, cx, cy) => `<circle class="पिन" data-pin="${name}" cx="${cx}" cy="${cy}" r="${पिनR}" fill="${पिनFill}" stroke="${पिनStroke}" stroke-width="${पिनSW}"/>`;
    const पिनS = 22; // generous equidistant spacing across all board pins

    // Arduino Uno R3 — spacious equidistant layout
    const unoW = 440, unoH = 240;

    // Top header: all 18 digital/I2C pins uniformly equidistant at 22px
    const topLeftNames = ['RX/D0','TX/D1','D2','D3~','D4','D5~','D6~','D7'];
    const topRightNames = ['D8','D9~','D10~','D11~','D12','D13','GND','AREF','SDA','SCL'];
    const topLeftPins = topLeftNames.map((n, i) => पिन(n, 24 + i * पिनS, 0)).join('');
    const topRightPins = topRightNames.map((n, i) => पिन(n, 24 + (8 + i) * पिनS, 0)).join('');

    // Bottom header: all 13 power + analog pins uniformly equidistant at 22px
    const botLeftNames = ['IOREF','RESET','3.3V','5V','GND','GND','VIN'];
    const botRightNames = ['A0','A1','A2','A3','A4','A5'];
    const botLeftPins = botLeftNames.map((n, i) => पिन(n, 24 + i * पिनS, unoH)).join('');
    const botRightPins = botRightNames.map((n, i) => पिन(n, 24 + (7 + i) * पिनS, unoH)).join('');

    // Pin labels (large 11px bold white, rotated vertically for zero overlap)
    const topLeftLabels = topLeftNames.map((n, i) => { const x = 24 + i * पिनS; return `<text x="${x}" y="14" font-size="11" font-weight="bold" fill="#FFFFFF" font-family="monospace" text-anchor="end" transform="rotate(-90 ${x} 14)">${n.split('/').pop()}</text>`; }).join('');
    const topRightLabels = topRightNames.map((n, i) => { const x = 24 + (8 + i) * पिनS; return `<text x="${x}" y="14" font-size="11" font-weight="bold" fill="#FFFFFF" font-family="monospace" text-anchor="end" transform="rotate(-90 ${x} 14)">${n.replace('~','')}</text>`; }).join('');
    const botLeftLabels = botLeftNames.map((n, i) => { const x = 24 + i * पिनS; const y = unoH - 14; return `<text x="${x}" y="${y}" font-size="11" font-weight="bold" fill="#FFFFFF" font-family="monospace" text-anchor="start" transform="rotate(-90 ${x} ${y})">${n}</text>`; }).join('');
    const botRightLabels = botRightNames.map((n, i) => { const x = 24 + (7 + i) * पिनS; const y = unoH - 14; return `<text x="${x}" y="${y}" font-size="11" font-weight="bold" fill="#FFFFFF" font-family="monospace" text-anchor="start" transform="rotate(-90 ${x} ${y})">${n}</text>`; }).join('');

    // LED: 2 pins (anode longer leg, cathode shorter)
    const ledW = 36, ledH = 70;

    // Push button: 2 pins
    const btnW = 44, btnH = 56;

    this._कैनवासSVG = {
      'wokwi-arduino-uno': { चौड़ाई: unoW, ऊँचाई: unoH, svg: `
        <!-- Pin headers (outside board edge) -->
        ${topLeftPins}${topRightPins}
        <!-- PCB board -->
        <rect x="0" y="8" width="${unoW}" height="${unoH - 16}" rx="6" fill="#2E7D32" stroke="#1B5E20" stroke-width="2.5"/>
        <!-- Mounting holes -->
        <circle cx="14" cy="20" r="4" fill="none" stroke="#1B5E20" stroke-width="1.5"/>
        <circle cx="${unoW-14}" cy="20" r="4" fill="none" stroke="#1B5E20" stroke-width="1.5"/>
        <circle cx="14" cy="${unoH-20}" r="4" fill="none" stroke="#1B5E20" stroke-width="1.5"/>
        <circle cx="${unoW-14}" cy="${unoH-20}" r="4" fill="none" stroke="#1B5E20" stroke-width="1.5"/>
        <!-- USB-B connector -->
        <rect x="2" y="30" width="36" height="28" rx="3" fill="#B0BEC5" stroke="#78909C" stroke-width="1.5"/>
        <rect x="8" y="36" width="24" height="16" rx="2" fill="#90A4AE"/>
        <text x="12" y="48" font-size="6" fill="#455A64" font-family="monospace">USB</text>
        <!-- DC barrel jack -->
        <rect x="2" y="120" width="30" height="22" rx="3" fill="#222" stroke="#444" stroke-width="1"/>
        <circle cx="17" cy="131" r="5" fill="#333" stroke="#555" stroke-width="1"/>
        <circle cx="17" cy="131" r="2" fill="#444"/>
        <!-- ATmega328P chip -->
        <rect x="130" y="55" width="60" height="60" rx="2" fill="#1a1a1a" stroke="#333" stroke-width="1.5"/>
        <circle cx="138" cy="63" r="2.5" fill="#333"/>
        <text x="140" y="88" font-size="6" fill="#666" font-family="monospace">ATmega</text>
        <text x="144" y="98" font-size="6" fill="#666" font-family="monospace">328P</text>
        <!-- Chip pins (decorative, left/right of chip) -->
        ${Array.from({length:7}, (_,i) => `<rect x="125" y="${59+i*7}" width="5" height="3" fill="#999"/><rect x="190" y="${59+i*7}" width="5" height="3" fill="#999"/>`).join('')}
        <!-- Crystal oscillator -->
        <rect x="108" y="70" width="8" height="16" rx="2" fill="#C0CA33" stroke="#9E9D24" stroke-width="0.8"/>
        <text x="105" y="67" font-size="4" fill="#A5D6A7" font-family="monospace">16MHz</text>
        <!-- Power LED -->
        <circle cx="58" cy="42" r="3.5" fill="#4CAF50" stroke="#388E3C" stroke-width="0.8"/>
        <text x="48" y="37" font-size="4" fill="#A5D6A7" font-family="monospace">PWR</text>
        <!-- Built-in LED (D13) -->
        <circle cx="76" cy="42" r="3.5" fill="#FFC107" stroke="#FFA000" stroke-width="0.8"/>
        <text x="72" y="37" font-size="4" fill="#A5D6A7" font-family="monospace">L</text>
        <!-- TX/RX LEDs -->
        <circle cx="58" cy="58" r="2.5" fill="#66BB6A"/><text x="48" y="57" font-size="3.5" fill="#A5D6A7" font-family="monospace">TX</text>
        <circle cx="58" cy="68" r="2.5" fill="#66BB6A"/><text x="48" y="67" font-size="3.5" fill="#A5D6A7" font-family="monospace">RX</text>
        <!-- Reset button -->
        <rect x="210" y="65" width="20" height="14" rx="2" fill="#455A64" stroke="#37474F" stroke-width="1"/>
        <rect x="214" y="68" width="12" height="8" rx="1" fill="#607D8B"/>
        <text x="210" y="60" font-size="4" fill="#A5D6A7" font-family="monospace">RESET</text>
        <!-- ICSP header (2x3) -->
        <rect x="250" y="65" width="18" height="14" rx="1" fill="#1B5E20" stroke="#0D3010" stroke-width="0.8"/>
        ${[0,7,14].map(dx => [0,7].map(dy => `<circle cx="${254+dx}" cy="${69+dy}" r="1.5" fill="${पिनFill}" stroke="${पिनStroke}" stroke-width="0.5"/>`).join('')).join('')}
        <text x="250" y="60" font-size="3.5" fill="#A5D6A7" font-family="monospace">ICSP</text>
        <!-- Pin labels -->
        ${topLeftLabels}${topRightLabels}
        <!-- Arduino text -->
        <text x="130" y="145" font-size="10" fill="#A5D6A7" font-family="sans-serif" font-weight="bold" letter-spacing="1">ARDUINO</text>
        <text x="150" y="158" font-size="7" fill="#81C784" font-family="sans-serif">UNO R3</text>
        <!-- Header labels -->
        <text x="30" y="27" font-size="4.5" fill="#81C784" font-family="monospace">DIGITAL (PWM~)</text>
        <text x="180" y="27" font-size="4.5" fill="#81C784" font-family="monospace">DIGITAL</text>
        <text x="10" y="${unoH - 26}" font-size="4.5" fill="#81C784" font-family="monospace">POWER</text>
        <text x="220" y="${unoH - 26}" font-size="4.5" fill="#81C784" font-family="monospace">ANALOG IN</text>
        <!-- Bottom pins -->
        ${botLeftLabels}${botRightLabels}
        ${botLeftPins}${botRightPins}
      `},
      'wokwi-led': { चौड़ाई: ledW, ऊँचाई: ledH, svg: `
        <!-- LED body -->
        <ellipse cx="18" cy="20" rx="14" ry="18" fill="#EF5350" opacity="0.85"/>
        <ellipse cx="18" cy="20" rx="10" ry="13" fill="#FF8A80" opacity="0.5"/>
        <ellipse cx="18" cy="20" rx="4" ry="6" fill="#FFCDD2" opacity="0.7"/>
        <!-- Flat edge (cathode side) -->
        <line x1="28" y1="10" x2="28" y2="30" stroke="#C62828" stroke-width="1.5"/>
        <!-- Legs -->
        <rect x="12" y="36" width="2" height="26" rx="0.5" fill="#9E9E9E"/>
        <rect x="22" y="36" width="2" height="30" rx="0.5" fill="#9E9E9E"/>
        <!-- Labels (high-contrast 12px bold) -->
        <text x="4" y="56" font-size="12" font-weight="bold" fill="#212121" font-family="monospace">A+</text>
        <text x="20" y="56" font-size="12" font-weight="bold" fill="#212121" font-family="monospace">K-</text>
        <!-- Pins -->
        ${पिन('A', 13, ledH)}
        ${पिन('K', 23, ledH)}
      `},
      'wokwi-pushbutton': { चौड़ाई: btnW, ऊँचाई: btnH, svg: `
        <!-- Top pin -->
        ${पिन('1', 22, 0)}
        <text x="28" y="11" font-size="12" font-weight="bold" fill="#212121" font-family="monospace">1</text>
        <!-- Button body -->
        <rect x="4" y="8" width="36" height="40" rx="4" fill="#37474F" stroke="#263238" stroke-width="1.5"/>
        <!-- Button cap -->
        <circle cx="22" cy="28" r="13" fill="#546E7A" stroke="#455A64" stroke-width="1.5"/>
        <circle cx="22" cy="28" r="9" fill="#78909C"/>
        <circle cx="22" cy="28" r="4" fill="#B0BEC5"/>
        <!-- Bottom pin -->
        <text x="28" y="${btnH - 2}" font-size="12" font-weight="bold" fill="#212121" font-family="monospace">2</text>
        ${पिन('2', 22, btnH)}
      `}
    };

    // Drag from sidebar — use SVG-only drag image
    const कार्डसूचि = this.querySelectorAll('.घटक-कार्ड[draggable="true"]');
    कार्डसूचि.forEach(कार्ड => {
      कार्ड.addEventListener('dragstart', (घटना) => {
        const प्रकारः = कार्ड.dataset.type;
        घटना.dataTransfer.setData('text/plain', प्रकारः);
        घटना.dataTransfer.effectAllowed = 'copy';

        const विवरणम् = this._कैनवासSVG[प्रकारः];
        if (विवरणम्) {
          const खाका = document.createElement('div');
          खाका.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${विवरणम्.चौड़ाई}" height="${विवरणम्.ऊँचाई}" viewBox="0 0 ${विवरणम्.चौड़ाई} ${विवरणम्.ऊँचाई}">${विवरणम्.svg}</svg>`;
          खाका.style.position = 'absolute';
          खाका.style.top = '-9999px';
          document.body.appendChild(खाका);
          घटना.dataTransfer.setDragImage(खाका, विवरणम्.चौड़ाई / 2, विवरणम्.ऊँचाई / 2);
          requestAnimationFrame(() => खाका.remove());
        }
      });
    });

    // Drop on canvas — place SVG
    const कैनवास = this.querySelector('#circuit-canvas');
    कैनवास.addEventListener('dragover', (घटना) => {
      घटना.preventDefault();
      घटना.dataTransfer.dropEffect = 'copy';
      कैनवास.classList.add('ड्रॉप-लक्ष्य');
    });
    कैनवास.addEventListener('dragleave', () => {
      कैनवास.classList.remove('ड्रॉप-लक्ष्य');
    });
    कैनवास.addEventListener('drop', (घटना) => {
      घटना.preventDefault();
      कैनवास.classList.remove('ड्रॉप-लक्ष्य');
      const प्रकारः = घटना.dataTransfer.getData('text/plain');
      const आयत = कैनवास.getBoundingClientRect();
      const वामः = (घटना.clientX - आयत.left) / (this._ज़ूमस्तर || 1);
      const उपरि = (घटना.clientY - आयत.top) / (this._ज़ूमस्तर || 1);

      const स्थानधारक = कैनवास.querySelector('.स्थानधारक-सन्देशः');
      if (स्थानधारक) स्थानधारक.remove();

      const विवरणम् = this._कैनवासSVG[प्रकारः];
      if (विवरणम्) {
        const घटकम् = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        घटकम्.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        घटकम्.setAttribute('width', विवरणम्.चौड़ाई);
        घटकम्.setAttribute('height', विवरणम्.ऊँचाई);
        घटकम्.setAttribute('viewBox', `0 0 ${विवरणम्.चौड़ाई} ${विवरणम्.ऊँचाई}`);
        घटकम्.innerHTML = विवरणम्.svg;
        घटकम्.style.position = 'absolute';
        घटकम्.style.left = `${Math.max(10, वामः - विवरणम्.चौड़ाई / 2)}px`;
        घटकम्.style.top = `${Math.max(10, उपरि - विवरणम्.ऊँचाई / 2)}px`;
        घटकम्.style.cursor = 'move';
        घटकम्.classList.add('कैनवास-घटकम्');
        घटकम्.dataset.type = प्रकारः;
        this._makeDraggableOnCanvas(घटकम्);
        कैनवास.appendChild(घटकम्);
      }

      this.dispatchEvent(new CustomEvent('component-dropped', {
        detail: { प्रकारः, वामः, उपरि },
        bubbles: true
      }));
    });

    // Wire state
    this._सम्बन्धाः = [];
    this._तारस्रोत = null;
    this._तारपूर्वावलोकन = null;
    const तारपरत = this.querySelector('#wire-layer');

    // W shortcut for wire mode
    document.addEventListener('keydown', (घटना) => {
      if (घटना.target.tagName === 'INPUT' || घटना.target.tagName === 'TEXTAREA' || घटना.target.tagName === 'SELECT') return;
      if (घटना.key === 'w' || घटना.key === 'W') {
        this._तारमोडटॉगल(कैनवास);
      }
      if (घटना.key === 'Escape') {
        this._तारमोडबन्द(कैनवास);
        this._हटाओमोडबन्द(कैनवास);
      }
      if (घटना.key === 'r' || घटना.key === 'R') {
        if (घटना.shiftKey) {
          this._घुमाओचयनित(-90);
        } else {
          this._घुमाओचयनित(90);
        }
      }
      if (घटना.key === 'Delete') {
        const चयनिततार = तारपरत.querySelector('.चयनित-तार');
        if (चयनिततार) {
          this._सम्बन्धाः = this._सम्बन्धाः.filter(त => त.रेखा !== चयनिततार);
          चयनिततार.remove();
          return;
        }
        const चयनित = कैनवास.querySelector('.चयनित');
        if (चयनित) this._हटाओघटक(चयनित);
      }
    });

    // Wire tool (GUI-ADR-011): wires ONLY drawn in wire mode; each click makes solid black segment permanent; max 3 wires per junction
    this._तारबिन्दवः = [];
    this._सक्रिय_रेखा = null;
    this._हटाओमोड = false;
    कैनवास.addEventListener('click', (घटना) => {
      if (this._हटाओमोड) {
        const घ = घटना.target.closest('.कैनवास-घटकम्');
        if (घ) { this._हटाओघटक(घ); this._सोल्डर_अद्यतन(तारपरत); }
        return;
      }
      if (!this._तारमोड) return;
      const पिन = घटना.target.closest('.पिन');
      if (!पिन) {
        if (this._तारस्रोत) {
          const आयत = कैनवास.getBoundingClientRect();
          const कच्चा = {
            x: (घटना.clientX - आयत.left) / (this._ज़ूमस्तर || 1),
            y: (घटना.clientY - आयत.top) / (this._ज़ूमस्तर || 1)
          };
          const पूर्व = this._तारबिन्दवः[this._तारबिन्दवः.length - 1];
          const बिन्दुः = this._लम्बवत्_बिन्दुः(पूर्व, कच्चा);
          if (this._जाल_सन्धि_गणना(बिन्दुः.x, बिन्दुः.y) >= 3) return;
          this._तारबिन्दवः.push(बिन्दुः);
          if (this._सक्रिय_रेखा) {
            this._सक्रिय_रेखा.setAttribute('points', this._तारबिन्दवः.map(ब => `${ब.x},${ब.y}`).join(' '));
          }
          this._तारपूर्वावलोकनअद्यतन(बिन्दुः.x, बिन्दुः.y);
          this._सोल्डर_अद्यतन(तारपरत);
        }
        return;
      }
      const घटकम् = पिन.closest('.कैनवास-घटकम्');
      if (!घटकम्) return;

      if (!this._तारस्रोत) {
        const स्रोतPos = this._पिनस्थानगणना(घटकम्, पिन);
        this._तारस्रोत = { घटकम्, पिन, नाम: पिन.dataset.pin };
        this._तारबिन्दवः = [स्रोतPos];
        const रेखा = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        रेखा.setAttribute('points', `${स्रोतPos.x},${स्रोतPos.y}`);
        रेखा.setAttribute('fill', 'none');
        रेखा.setAttribute('stroke', '#000000');
        रेखा.setAttribute('stroke-width', '2.5');
        रेखा.setAttribute('stroke-linecap', 'round');
        रेखा.setAttribute('stroke-linejoin', 'round');
        रेखा.addEventListener('mousedown', (मघटना) => {
          if (this._तारमोड || this._हटाओमोड) return;
          मघटना.stopPropagation();
          मघटना.preventDefault();
          const प्रारम्भX = मघटना.clientX, प्रारम्भY = मघटना.clientY;
          const मूल_बिन्दवः = (रेखा.getAttribute('points') || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(Number));
          const चलनम् = (चघटना) => {
            const गुणक = this._ज़ूमस्तर || 1;
            const dx = (चघटना.clientX - प्रारम्भX) / गुणक;
            const dy = (चघटना.clientY - प्रारम्भY) / गुणक;
            रेखा.setAttribute('points', मूल_बिन्दवः.map(([px, py]) => `${px + dx},${py + dy}`).join(' '));
            this._सोल्डर_अद्यतन(तारपरत);
          };
          const समाप्तिः = () => {
            document.removeEventListener('mousemove', चलनम्);
            document.removeEventListener('mouseup', समाप्तिः);
          };
          document.addEventListener('mousemove', चलनम्);
          document.addEventListener('mouseup', समाप्तिः);
        });
        रेखा.addEventListener('click', (तघटना) => {
          if (this._तारमोड) return; // allow canvas wire handler to tap into this wire (T-junction + solder dot)
          तघटना.stopPropagation();
          if (this._हटाओमोड) {
            this._सम्बन्धाः = this._सम्बन्धाः.filter(त => त.रेखा !== रेखा);
            रेखा.remove();
            this._सोल्डर_अद्यतन(तारपरत);
            return;
          }
          तारपरत.querySelectorAll('.चयनित-तार').forEach(l => l.classList.remove('चयनित-तार'));
          रेखा.classList.add('चयनित-तार');
        });
        तारपरत.appendChild(रेखा);
        this._सक्रिय_रेखा = रेखा;
        पिन.classList.add('संकेत-उपलब्ध');
        this._संकेतदिखाओ(कैनवास, घटकम्);
        this._तारपूर्वावलोकनबनाओ(तारपरत);
      } else {
        if (घटकम् === this._तारस्रोत.घटकम्) return;
        const लक्ष्यPos = this._पिनस्थानगणना(घटकम्, पिन);
        const मध्यबिन्दवः = this._तारबिन्दवः.slice(1);
        const अन्तिम = this._तारबिन्दवः[this._तारबिन्दवः.length - 1];
        if (Math.abs(अन्तिम.x - लक्ष्यPos.x) > 0.5 && Math.abs(अन्तिम.y - लक्ष्यPos.y) > 0.5) {
          मध्यबिन्दवः.push({ x: लक्ष्यPos.x, y: अन्तिम.y });
        }
        const सर्वेबिन्दवः = [this._तारबिन्दवः[0], ...मध्यबिन्दवः, लक्ष्यPos];
        const रेखा = this._सक्रिय_रेखा;
        रेखा.setAttribute('points', सर्वेबिन्दवः.map(ब => `${ब.x},${ब.y}`).join(' '));
        this._सम्बन्धाः.push({
          स्रोतघटकम्: this._तारस्रोत.घटकम्,
          स्रोतपिन्: this._तारस्रोत.नाम,
          लक्ष्यघटकम्: घटकम्,
          लक्ष्यपिन्: पिन.dataset.pin,
          मध्यबिन्दवः,
          रेखा
        });
        this._सक्रिय_रेखा = null;
        this._तारस्रोतरीसेट(कैनवास, तारपरत);
        this._सोल्डर_अद्यतन(तारपरत);
      }
    });

    // Wire preview & Virtuoso live (X, Y) coordinate readout
    कैनवास.addEventListener('mousemove', (घटना) => {
      const आयत = कैनवास.getBoundingClientRect();
      const x = (घटना.clientX - आयत.left) / (this._ज़ूमस्तर || 1);
      const y = (घटना.clientY - आयत.top) / (this._ज़ूमस्तर || 1);
      const निर्देश = this.querySelector('#status-coords');
      if (निर्देश) निर्देश.textContent = `X: ${Math.round(x)}, Y: ${Math.round(y)}`;
      if (!this._तारस्रोत || !this._तारपूर्वावलोकन) return;
      this._तारपूर्वावलोकनअद्यतन(x, y);
    });

    // Collection toggle
    this.querySelectorAll('.संग्रह-शीर्षम्').forEach(शीर्षम् => {
      शीर्षम्.addEventListener('click', () => {
        const नाम = शीर्षम्.dataset.collection;
        const सूचि = this.querySelector(`.संग्रह-सूचि[data-collection="${नाम}"]`);
        शीर्षम्.classList.toggle('संकुचित');
        सूचि.classList.toggle('संकुचित');
      });
    });

    // Wire button in sidebar
    // Wire button in Connector sidebar
    const तार_बटन् = this.querySelector('.तार-बटन्');
    if (तार_बटन्) तार_बटन्.addEventListener('click', () => this._तारमोडटॉगल(कैनवास));

    // Canvas toolbar
    this._ज़ूमस्तर = 1;
    this.querySelector('#rotate-btn').addEventListener('click', () => this._घुमाओचयनित(90));
    this.querySelector('#rotate-ccw-btn').addEventListener('click', () => this._घुमाओचयनित(-90));
    this.querySelector('#zoom-in-btn').addEventListener('click', () => this._ज़ूमकरो(1.25));
    this.querySelector('#zoom-out-btn').addEventListener('click', () => this._ज़ूमकरो(0.8));
    this.querySelector('#delete-btn').addEventListener('click', () => {
      const चयनिततार = तारपरत.querySelector('.चयनित-तार');
      if (चयनिततार) {
        this._सम्बन्धाः = this._सम्बन्धाः.filter(त => त.रेखा !== चयनिततार);
        चयनिततार.remove();
        this._सोल्डर_अद्यतन(तारपरत);
        return;
      }
      const चयनित = कैनवास.querySelectorAll('.चयनित');
      if (चयनित.length > 0) {
        चयनित.forEach(घ => this._हटाओघटक(घ));
        this._सोल्डर_अद्यतन(तारपरत);
        return;
      }
      this._हटाओमोडटॉगल(कैनवास);
    });
  }

  _स्थिति_विधि_अद्यतन() {
    const पट्टिका = this.querySelector('#status-mode');
    if (!पट्टिका) return;
    if (this._तारमोड) पट्टिका.textContent = 'Mode: Wire';
    else if (this._हटाओमोड) पट्टिका.textContent = 'Mode: Delete';
    else पट्टिका.textContent = 'Mode: Select';
  }

  _हटाओमोडटॉगल(कैनवास) {
    if (this._तारमोड) this._तारमोडबन्द(कैनवास);
    this._हटाओमोड = !this._हटाओमोड;
    कैनवास.classList.toggle('हटाओ-सक्रिय', this._हटाओमोड);
    const बटन् = this.querySelector('#delete-btn');
    if (बटन्) बटन्.classList.toggle('सक्रिय-बटन्', this._हटाओमोड);
    this._स्थिति_विधि_अद्यतन();
  }

  _हटाओमोडबन्द(कैनवास) {
    this._हटाओमोड = false;
    कैनवास.classList.remove('हटाओ-सक्रिय');
    const बटन् = this.querySelector('#delete-btn');
    if (बटन्) बटन्.classList.remove('सक्रिय-बटन्');
    this._स्थिति_विधि_अद्यतन();
  }

  _जाल_सन्धि_गणना(x, y) {
    let गणना = 0;
    const सहनम् = 6;
    for (const त of this._सम्बन्धाः) {
      const बिन्दवः = (त.रेखा.getAttribute('points') || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(Number));
      for (let i = 0; i < बिन्दवः.length; i++) {
        if (Math.hypot(बिन्दवः[i][0] - x, बिन्दवः[i][1] - y) <= सहनम्) {
          गणना += (i === 0 || i === बिन्दवः.length - 1) ? 1 : 2;
        }
      }
    }
    return गणना;
  }

  _सोल्डर_अद्यतन(तारपरत) {
    तारपरत.querySelectorAll('.सोल्डर-बिन्दुः').forEach(ब => ब.remove());
    const मानचित्रम् = new Map();
    const तार_सूचि = this._सम्बन्धाः.map(त =>
      (त.रेखा.getAttribute('points') || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(Number))
    );
    if (this._सक्रिय_रेखा && this._तारबिन्दवः.length >= 2) {
      तार_सूचि.push(this._तारबिन्दवः.map(ब => [ब.x, ब.y]));
    }
    const सहनम् = 6;
    const बिन्दु_योगः = (x, y, मात्रा) => {
      const कुञ्चिका = `${Math.round(x / 4) * 4},${Math.round(y / 4) * 4}`;
      const पूर्व = मानचित्रम्.get(कुञ्चिका) || { x, y, गणना: 0 };
      पूर्व.गणना += मात्रा;
      मानचित्रम्.set(कुञ्चिका, पूर्व);
    };
    for (let a = 0; a < तार_सूचि.length; a++) {
      const बिन्दवः = तार_सूचि[a];
      for (let i = 0; i < बिन्दवः.length; i++) {
        const मात्रा = (i === 0 || i === बिन्दवः.length - 1) ? 1 : 2;
        बिन्दु_योगः(बिन्दवः[i][0], बिन्दवः[i][1], मात्रा);
        // Check if this endpoint lands on the interior of another wire segment (T-junction)
        if (i === 0 || i === बिन्दवः.length - 1) {
          const [px, py] = बिन्दवः[i];
          for (let b = 0; b < तार_सूचि.length; b++) {
            if (b === a) continue;
            const अन्य = तार_सूचि[b];
            for (let j = 1; j < अन्य.length; j++) {
              const [x1, y1] = अन्य[j - 1], [x2, y2] = अन्य[j];
              const क्षैतिज = Math.abs(y1 - y2) <= सहनम् && Math.abs(py - y1) <= सहनम् && px > Math.min(x1, x2) + सहनम् && px < Math.max(x1, x2) - सहनम्;
              const ऊर्ध्व = Math.abs(x1 - x2) <= सहनम् && Math.abs(px - x1) <= सहनम् && py > Math.min(y1, y2) + सहनम् && py < Math.max(y1, y2) - सहनम्;
              if (क्षैतिज || ऊर्ध्व) बिन्दु_योगः(px, py, 2);
            }
          }
        }
      }
    }
    for (const { x, y, गणना } of मानचित्रम्.values()) {
      if (गणना === 3) {
        const बिन्दुः = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        बिन्दुः.setAttribute('class', 'सोल्डर-बिन्दुः');
        बिन्दुः.setAttribute('cx', x);
        बिन्दुः.setAttribute('cy', y);
        बिन्दुः.setAttribute('r', '4');
        बिन्दुः.setAttribute('fill', '#000000');
        तारपरत.appendChild(बिन्दुः);
      }
    }
  }

  _तारमोडटॉगल(कैनवास) {
    this._तारमोड = !this._तारमोड;
    कैनवास.classList.toggle('तार-सक्रिय', this._तारमोड);
    if (this._तारमोड) {
      कैनवास.querySelectorAll('.पिन').forEach(प => {
        const जुड़ा = this._सम्बन्धाः.some(त =>
          (त.स्रोतपिन् === प.dataset.pin && त.स्रोतघटकम्.contains(प)) ||
          (त.लक्ष्यपिन् === प.dataset.pin && त.लक्ष्यघटकम्.contains(प))
        );
        प.classList.add(जुड़ा ? 'संकेत-व्यस्त' : 'संकेत-उपलब्ध');
      });
    } else {
      this._संकेतहटाओ(कैनवास);
    }
    this.dispatchEvent(new CustomEvent('wire-mode-changed', {
      detail: { active: this._तारमोड }, bubbles: true
    }));
    this._स्थिति_विधि_अद्यतन();
  }

  _तारमोडबन्द(कैनवास) {
    if (this._सक्रिय_रेखा) {
      if (this._तारबिन्दवः.length >= 2) {
        this._सम्बन्धाः.push({
          स्रोतघटकम्: this._तारस्रोत.घटकम्,
          स्रोतपिन्: this._तारस्रोत.नाम,
          लक्ष्यघटकम्: null,
          लक्ष्यपिन्: null,
          मध्यबिन्दवः: this._तारबिन्दवः.slice(1),
          रेखा: this._सक्रिय_रेखा
        });
      } else {
        this._सक्रिय_रेखा.remove();
      }
      this._सक्रिय_रेखा = null;
    }
    this._तारमोड = false;
    this._तारस्रोत = null;
    this._तारबिन्दवः = [];
    कैनवास.classList.remove('तार-सक्रिय');
    this._संकेतहटाओ(कैनवास);
    const पू = this.querySelector('.तार-पूर्वावलोकन');
    if (पू) पू.remove();
    this._तारपूर्वावलोकन = null;
    this._स्थिति_विधि_अद्यतन();
  }

  _तारस्रोतरीसेट(कैनवास, तारपरत) {
    this._तारस्रोत = null;
    this._तारबिन्दवः = [];
    const पू = तारपरत.querySelector('.तार-पूर्वावलोकन');
    if (पू) पू.remove();
    this._तारपूर्वावलोकन = null;
    this._संकेतहटाओ(कैनवास);
  }

  _संकेतदिखाओ(कैनवास, स्रोतघटक) {
    कैनवास.querySelectorAll('.पिन').forEach(प => {
      प.classList.remove('संकेत-उपलब्ध', 'संकेत-व्यस्त');
      const घ = प.closest('.कैनवास-घटकम्');
      if (घ === स्रोतघटक) return;
      const जुड़ा = this._सम्बन्धाः.some(त =>
        (त.स्रोतपिन् === प.dataset.pin && त.स्रोतघटकम्.contains(प)) ||
        (त.लक्ष्यपिन् === प.dataset.pin && त.लक्ष्यघटकम्.contains(प))
      );
      प.classList.add(जुड़ा ? 'संकेत-व्यस्त' : 'संकेत-उपलब्ध');
    });
  }

  _संकेतहटाओ(कैनवास) {
    कैनवास.querySelectorAll('.संकेत-उपलब्ध, .संकेत-व्यस्त').forEach(प => {
      प.classList.remove('संकेत-उपलब्ध', 'संकेत-व्यस्त');
    });
  }

  _तारपूर्वावलोकनबनाओ(तारपरत) {
    const pos = this._पिनस्थानगणना(this._तारस्रोत.घटकम्, this._तारस्रोत.पिन);
    const रेखा = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    रेखा.setAttribute('points', `${pos.x},${pos.y} ${pos.x},${pos.y}`);
    रेखा.setAttribute('fill', 'none');
    रेखा.classList.add('तार-पूर्वावलोकन');
    तारपरत.appendChild(रेखा);
    this._तारपूर्वावलोकन = रेखा;
  }

  _लम्बवत्_बिन्दुः(पूर्व, लक्ष्य) {
    if (Math.abs(लक्ष्य.x - पूर्व.x) >= Math.abs(लक्ष्य.y - पूर्व.y)) {
      return { x: लक्ष्य.x, y: पूर्व.y };
    }
    return { x: पूर्व.x, y: लक्ष्य.y };
  }

  _तारपूर्वावलोकनअद्यतन(x, y) {
    if (!this._तारपूर्वावलोकन || !this._तारबिन्दवः.length) return;
    const पूर्व = this._तारबिन्दवः[this._तारबिन्दवः.length - 1];
    const लम्ब = this._लम्बवत्_बिन्दुः(पूर्व, { x, y });
    this._तारपूर्वावलोकन.setAttribute('points', `${पूर्व.x},${पूर्व.y} ${लम्ब.x},${लम्ब.y}`);
  }

  _पिनस्थानगणना(घटकम्, पिन) {
    const cx = parseFloat(पिन.getAttribute('cx'));
    const cy = parseFloat(पिन.getAttribute('cy'));
    const कोण = parseFloat(घटकम्.dataset.rotation || '0') * Math.PI / 180;
    const चौ = parseFloat(घटकम्.getAttribute('width'));
    const ऊँ = parseFloat(घटकम्.getAttribute('height'));
    const केन्द्रX = चौ / 2;
    const केन्द्रY = ऊँ / 2;
    const dx = cx - केन्द्रX;
    const dy = cy - केन्द्रY;
    const घुमाX = dx * Math.cos(कोण) - dy * Math.sin(कोण) + केन्द्रX;
    const घुमाY = dx * Math.sin(कोण) + dy * Math.cos(कोण) + केन्द्रY;
    const घटकX = parseInt(घटकम्.style.left) || 0;
    const घटकY = parseInt(घटकम्.style.top) || 0;
    return { x: घटकX + घुमाX, y: घटकY + घुमाY };
  }

  _तारअपडेट() {
    this._सम्बन्धाः.forEach(त => {
      const स्रोतपिन = त.स्रोतघटकम्.querySelector(`.पिन[data-pin="${त.स्रोतपिन्}"]`);
      const लक्ष्यपिन = त.लक्ष्यघटकम्.querySelector(`.पिन[data-pin="${त.लक्ष्यपिन्}"]`);
      if (!स्रोतपिन || !लक्ष्यपिन) return;
      const स = this._पिनस्थानगणना(त.स्रोतघटकम्, स्रोतपिन);
      const ल = this._पिनस्थानगणना(त.लक्ष्यघटकम्, लक्ष्यपिन);
      const सर्वे = (Math.abs(स.x - ल.x) > 0.5 && Math.abs(स.y - ल.y) > 0.5)
        ? [स, { x: ल.x, y: स.y }, ल]
        : [स, ल];
      त.रेखा.setAttribute('points', सर्वे.map(ब => `${ब.x},${ब.y}`).join(' '));
    });
  }

  _घुमाओचयनित(कोणम्) {
    const चयनित = this.querySelector('.कैनवास-घटकम्.चयनित');
    if (!चयनित) return;
    const वर्तमान = parseFloat(चयनित.dataset.rotation || '0');
    const नया = (वर्तमान + कोणम् + 360) % 360;
    चयनित.dataset.rotation = नया;
    const चौ = parseFloat(चयनित.getAttribute('width'));
    const ऊँ = parseFloat(चयनित.getAttribute('height'));
    चयनित.style.transformOrigin = `${चौ / 2}px ${ऊँ / 2}px`;
    चयनित.style.transform = `rotate(${नया}deg)`;
    this._तारअपडेट();
  }

  _षोडशाङ्क_परिवर्तनम्(संहिता) {
    const दत्तः = new TextEncoder().encode(संहिता.trim() || 'NOP');
    const पङ्क्तयः = [];
    for (let पता = 0; पता < दत्तः.length; पता += 16) {
      const खण्डः = दत्तः.slice(पता, पता + 16);
      const गणना = खण्डः.length;
      const उच्च = (पता >> 8) & 0xFF;
      const निम्न = पता & 0xFF;
      let योगः = गणना + उच्च + निम्न;
      let पाठः = '';
      for (const अङ्कः of खण्डः) {
        योगः += अङ्कः;
        पाठः += अङ्कः.toString(16).toUpperCase().padStart(2, '0');
      }
      const परीक्षणम् = ((~योगः + 1) & 0xFF).toString(16).toUpperCase().padStart(2, '0');
      पङ्क्तयः.push(`:${गणना.toString(16).toUpperCase().padStart(2, '0')}${पता.toString(16).toUpperCase().padStart(4, '0')}00${पाठः}${परीक्षणम्}`);
    }
    पङ्क्तयः.push(':00000001FF');
    return पङ्क्तयः.join('\n');
  }

  _ज़ूमकरो(गुणक) {
    this._ज़ूमस्तर = Math.max(0.4, Math.min(3.0, this._ज़ूमस्तर * गुणक));
    const कैनवास = this.querySelector('#circuit-canvas');
    कैनवास.style.transform = `scale(${this._ज़ूमस्तर})`;
    कैनवास.style.transformOrigin = '0 0';
    const ज़ूम_पट्टिका = this.querySelector('#status-zoom');
    if (ज़ूम_पट्टिका) ज़ूम_पट्टिका.textContent = `Zoom: ${Math.round(this._ज़ूमस्तर * 100)}%`;
  }

  _हटाओघटक(घटकम्) {
    this._सम्बन्धाः = this._सम्बन्धाः.filter(त => {
      if (त.स्रोतघटकम् === घटकम् || त.लक्ष्यघटकम् === घटकम्) {
        त.रेखा.remove();
        return false;
      }
      return true;
    });
    घटकम्.remove();
  }

  _makeDraggableOnCanvas(घटकम्) {
    let खींच = false, प्रारम्भX = 0, प्रारम्भY = 0, चयनित_सूचि = [];
    घटकम्.addEventListener('mousedown', (घटना) => {
      if (this._तारमोड || this._हटाओमोड) return;
      घटना.preventDefault();
      if (घटना.shiftKey) {
        घटकम्.classList.toggle('चयनित');
      } else if (!घटकम्.classList.contains('चयनित')) {
        this.querySelectorAll('.कैनवास-घटकम्').forEach(el => el.classList.remove('चयनित'));
        घटकम्.classList.add('चयनित');
      }
      खींच = true;
      प्रारम्भX = घटना.clientX;
      प्रारम्भY = घटना.clientY;
      चयनित_सूचि = [...this.querySelectorAll('.कैनवास-घटकम्.चयनित')].map(el => ({
        el,
        x: parseInt(el.style.left, 10) || 0,
        y: parseInt(el.style.top, 10) || 0
      }));
    });
    document.addEventListener('mousemove', (घटना) => {
      if (!खींच) return;
      const गुणक = this._ज़ूमस्तर || 1;
      const dx = (घटना.clientX - प्रारम्भX) / गुणक;
      const dy = (घटना.clientY - प्रारम्भY) / गुणक;
      for (const मदः of चयनित_सूचि) {
        मदः.el.style.left = `${Math.max(0, मदः.x + dx)}px`;
        मदः.el.style.top = `${Math.max(0, मदः.y + dy)}px`;
      }
      this._तारअपडेट();
    });
    document.addEventListener('mouseup', () => { खींच = false; });
  }
}

customElements.define('app-shell', अनुप्रयोगकवचम्);
