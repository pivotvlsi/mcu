import { परिपथ_जालकम् } from '../sim/netlist_solver.js';

/**
 * <app-shell> — top-level layout element.
 * Renders toolbar, sim-controls, sidebar + canvas, serial-monitor, status-bar.
 */
class अनुप्रयोगकवचम् extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="अनुप्रयोग-आवरणम्">
        <header class="उपकरणपट्टी" id="शीर्षपट्टिका">
          <div class="शीर्षक-समूहः" id="चिह्नपात्रम्">
            <a href="https://pivotvlsi.in/index.html" target="_blank" rel="noopener noreferrer" class="लोगो-कडी">
              <img src="https://pivotvlsi.in/home_page/company_logo.png" alt="PIVOT VLSI Institute Logo" id="चिह्नम्" onerror="this.style.display='none'" />
              <span class="लोगो">PIVOT VLSI</span>
            </a>
            <span class="योजना-नाम">Arduino Simulator</span>
          </div>
          <nav aria-label="PIVOT VLSI Navigation">
            <ul class="मार्गसञ्चारकडी" id="मार्गसञ्चारकडी">
              <li><a href="https://pivotvlsi.in/index.html" target="_blank" rel="noopener noreferrer">Home</a></li>
              <li><a href="https://pivotvlsi.in/educational_program/educational_program.html" target="_blank" rel="noopener noreferrer">Courses</a></li>
              <li><a href="https://pivotvlsi.in/educational_program/educational_program.html" target="_blank" rel="noopener noreferrer">Codelabs</a></li>
              <li><a href="https://pivotvlsi.in/workshop/registration/workshop.html" target="_blank" rel="noopener noreferrer">Workshops</a></li>
              <li><a href="https://pivotvlsi.in/about_us/about_us.html" target="_blank" rel="noopener noreferrer">About</a></li>
              <li><a href="https://pivotvlsi.in/careers/careers.html" target="_blank" rel="noopener noreferrer">Careers</a></li>
              <li><a href="https://pivotvlsi.in/home_page/contact.html" target="_blank" rel="noopener noreferrer">Contact</a></li>
              <li class="प्रमाणीकरण-स्थानम्" data-auth-slot data-login-href="../../auth/login.html"><a href="../../auth/login.html" class="प्रवेश-शीर्ष-कडी">Sign In</a></li>
            </ul>
          </nav>
        </header>

        <div class="कार्यक्षेत्र-पटलम्" role="tablist" aria-label="Workspace tabs">
          <button class="पटल-बटन् सक्रिय-पटलम्" role="tab" aria-selected="true" data-tab="circuit">Circuit</button>
          <button class="पटल-बटन्" role="tab" aria-selected="false" data-tab="firmware">Firmware</button>
          <button class="पटल-बटन्" role="tab" aria-selected="false" data-tab="debug">Simulator</button>
          <button class="पटल-बटन्" role="tab" aria-selected="false" data-tab="wave">Wave (.pawfs)</button>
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
                <div class="घटक-कार्ड" draggable="true" data-type="wokwi-7segment" data-tooltip="8-Segment LED Display — 7 segments (A-G) + DP + COM (Common Cathode)">
                  <svg viewBox="0 0 36 48" width="30" height="40" xmlns="http://www.w3.org/2000/svg">
                    <rect x="4" y="4" width="28" height="40" rx="2" fill="#212121" stroke="#424242" stroke-width="1"/>
                    <rect x="11" y="9" width="12" height="3" rx="1" fill="#FF1744"/>
                    <rect x="23" y="12" width="3" height="10" rx="1" fill="#FF1744"/>
                    <rect x="23" y="25" width="3" height="10" rx="1" fill="#FF1744"/>
                    <rect x="11" y="35" width="12" height="3" rx="1" fill="#FF1744"/>
                    <rect x="8" y="25" width="3" height="10" rx="1" fill="#FF1744"/>
                    <rect x="8" y="12" width="3" height="10" rx="1" fill="#FF1744"/>
                    <rect x="11" y="22" width="12" height="3" rx="1" fill="#FF1744"/>
                    <circle cx="29" cy="36" r="1.8" fill="#FF1744"/>
                  </svg>
                </div>
              </div>

              <div class="संग्रह-शीर्षम्" data-collection="sources">
                <svg viewBox="0 0 16 16" width="12" height="12"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Sources
              </div>
              <div class="संग्रह-सूचि" data-collection="sources">
                <div class="घटक-कार्ड" draggable="true" data-type="wokwi-vcc" data-tooltip="Voltage Source — Round DC source (+/−, default 5V; press Q or right-click → Details)">
                  <svg viewBox="0 0 40 48" width="34" height="40" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="4" r="2.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.8"/>
                    <line x1="20" y1="6" x2="20" y2="12" stroke="#D32F2F" stroke-width="2"/>
                    <circle cx="20" cy="24" r="12" fill="#FFF8F8" stroke="#D32F2F" stroke-width="2"/>
                    <text x="20" y="21" font-size="10" font-weight="bold" fill="#D32F2F" font-family="monospace" text-anchor="middle">+</text>
                    <text x="20" y="32" font-size="10" font-weight="bold" fill="#212121" font-family="monospace" text-anchor="middle">−</text>
                    <line x1="20" y1="36" x2="20" y2="42" stroke="#212121" stroke-width="2"/>
                    <circle cx="20" cy="44" r="2.2" fill="#C8A415" stroke="#7A6300" stroke-width="0.8"/>
                  </svg>
                </div>
                <div class="घटक-कार्ड" draggable="true" data-type="wokwi-gnd" data-tooltip="Ground (GND) — 0V reference ground symbol">
                  <svg viewBox="0 0 40 40" width="36" height="36" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="4" r="2.5" fill="#C8A415" stroke="#7A6300" stroke-width="0.8"/>
                    <line x1="20" y1="6" x2="20" y2="20" stroke="#212121" stroke-width="2.5"/>
                    <line x1="8" y1="20" x2="32" y2="20" stroke="#212121" stroke-width="2.5" stroke-linecap="round"/>
                    <line x1="12" y1="26" x2="28" y2="26" stroke="#212121" stroke-width="2.2" stroke-linecap="round"/>
                    <line x1="16" y1="32" x2="24" y2="32" stroke="#212121" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </div>
              </div>

              <div class="संग्रह-शीर्षम्" data-collection="protocol">
                <svg viewBox="0 0 16 16" width="12" height="12"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Protocol
              </div>
              <div class="संग्रह-सूचि" data-collection="protocol">
                <div class="घटक-कार्ड" draggable="true" data-type="custom-protocol" data-tooltip="Custom Protocol (SPI/I2C) — Double-click to edit code">
                  <svg viewBox="0 0 60 48" width="50" height="40" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="4" width="56" height="40" rx="4" fill="#1a1a2e" stroke="#00d4ff" stroke-width="1.5"/>
                    <text x="30" y="20" text-anchor="middle" fill="#00d4ff" font-size="8" font-family="monospace" font-weight="bold">SPI</text>
                    <text x="30" y="32" text-anchor="middle" fill="#ff6b35" font-size="8" font-family="monospace" font-weight="bold">I2C</text>
                    <circle cx="6" cy="14" r="2" fill="#4CAF50"/>
                    <circle cx="6" cy="24" r="2" fill="#4CAF50"/>
                    <circle cx="6" cy="34" r="2" fill="#4CAF50"/>
                    <circle cx="54" cy="14" r="2" fill="#ff9800"/>
                    <circle cx="54" cy="24" r="2" fill="#ff9800"/>
                    <circle cx="54" cy="34" r="2" fill="#ff9800"/>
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
          <div class="पार्श्व-विभाजकः" id="sidebar-resizer" title="Drag to resize sidebar (68px–100px)"></div>

          <div class="कैनवास-आवरणम्">
            <div class="कैनवास-उपकरणपट्टी" id="canvas-toolbar">
              <button class="कैनवास-सञ्चिका-बटन्" id="new-ped-btn" title="New / Clear Workspace" data-tooltip="New / Clear" aria-label="New / Clear">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
              </button>
              <button class="कैनवास-सञ्चिका-बटन्" id="import-ped-btn" title="Import (.ped)" data-tooltip="Import (.ped)" aria-label="Import">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><polyline points="12 11 12 17"/><polyline points="9 14 12 11 15 14"/></svg>
              </button>
              <button class="कैनवास-सञ्चिका-बटन्" id="save-ped-btn" title="Save (.ped)" data-tooltip="Save (.ped)" aria-label="Save">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              </button>
              <button class="कैनवास-सञ्चिका-बटन्" id="check-save-btn" title="Check" data-tooltip="Check" aria-label="Check">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="9 13 11.5 15.5 16 10.5"/></svg>
              </button>
              <input type="file" id="ped-file-input" accept=".ped" hidden />
              <div class="निर्माण-सूचि-आवरणम्">
                <button class="कैनवास-सूचि-बटन्" id="view-menu-btn" title="View Options">View ▾</button>
                <div class="निर्माण-सूचि" id="view-menu" role="menu" hidden>
                  <label class="सूचि-जाँच-विकल्पः"><input type="checkbox" id="view-toolbar-chk" checked /> Toolbar</label>
                  <label class="सूचि-जाँच-विकल्पः"><input type="checkbox" id="view-connectivity-chk" /> Highlight connectivity</label>
                  <hr class="सूचि-रेखा" />
                  <button class="सन्दर्भ-विकल्पः" id="view-zoom-in-btn" role="menuitem">Zoom In (Ctrl +)</button>
                  <button class="सन्दर्भ-विकल्पः" id="view-zoom-out-btn" role="menuitem">Zoom Out (Ctrl -)</button>
                  <button class="सन्दर्भ-विकल्पः" id="view-zoom-reset-btn" role="menuitem">Reset Zoom (100%)</button>
                </div>
              </div>
              <div class="निर्माण-सूचि-आवरणम्">
                <button class="कैनवास-सूचि-बटन्" id="create-menu-btn" title="Create Schematic Objects">Create ▾</button>
                <div class="निर्माण-सूचि" id="create-menu" role="menu" hidden>
                  <button class="सन्दर्भ-विकल्पः" id="create-label-btn" role="menuitem"><strong>A</strong> &nbsp;Label (L)</button>
                  <button class="सन्दर्भ-विकल्पः" id="create-wire-btn" role="menuitem">Wire (W)</button>
                </div>
              </div>
              <div class="निर्माण-सूचि-आवरणम्">
                <button class="कैनवास-सूचि-बटन्" id="examples-menu-btn" title="Load Built-in Examples">Examples ▾</button>
                <div class="निर्माण-सूचि" id="examples-menu" role="menu" hidden>
                  <button class="सन्दर्भ-विकल्पः" id="example-led-blink-btn" role="menuitem">LED Blink (D13)</button>
                  <button class="सन्दर्भ-विकल्पः" id="example-button-led-btn" role="menuitem">Push Button → LED (D2 → D13)</button>
                  <button class="सन्दर्भ-विकल्पः" id="example-seg8-counter-btn" role="menuitem">8-Segment Counter (0–9)</button>
                </div>
              </div>
              <button class="कैनवास-बटन् सक्रिय-चयनम्" id="select-btn" title="Select Mode (Esc)">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/></svg>
              </button>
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
              <button class="छोटा-बटन् hex-upload-btn" type="button" title="Upload Firmware (.c, .asm, or .hex)">📁 Upload .c / .asm / .hex</button>
              <input type="file" class="hex-file-input" accept=".c,.asm,.hex" hidden />
              <button class="छोटा-बटन्" id="convert-hex-btn" type="button">Convert to HEX</button>
              <button class="छोटा-बटन्" id="firmware-apply-btn" type="button">Load into Simulator</button>
            </div>
          </div>
          <div class="सम्पादक-विभाजनम्">
            <div class="सम्पादक-पट्टिका">
              <label for="c-code-editor">Embedded C Code (main.c)</label>
              <textarea id="c-code-editor" class="सम्पादक-क्षेत्रम्" spellcheck="false">#include &lt;avr/io.h&gt;

int main(void) {
  DDRB |= (1 &lt;&lt; PB5);
  while (1) {
    PORTB ^= (1 &lt;&lt; PB5);
  }
}</textarea>
            </div>
            <div class="सम्पादक-पट्टिका">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <label for="asm-hex-editor">ASM / HEX Editor</label>
                <select id="asm-hex-mode-select" class="नवपङ्क्ति-चयनम्" aria-label="ASM or HEX mode">
                  <option value="asm" selected>.asm (AVR Assembly)</option>
                  <option value="hex">.hex (Intel HEX)</option>
                </select>
              </div>
              <div class="रङ्ग-सम्पादक-आवरणम्">
                <pre id="asm-hex-highlight" class="रङ्ग-पटलम्" aria-hidden="true"></pre>
                <textarea id="asm-hex-editor" class="सम्पादक-क्षेत्रम् रङ्ग-निवेशः" spellcheck="false" placeholder="; AVR Assembly (.asm) or Intel HEX (.hex)&#10;main:&#10;  SBI DDRB, 5&#10;  SBI PORTB, 5&#10;  RJMP main"></textarea>
              </div>
              <textarea id="hex-viewer-output" class="सम्पादक-क्षेत्रम् षोडशाङ्क-दर्शकः" readonly spellcheck="false" style="max-height:110px;" placeholder=":10000000... (Click 'Convert to HEX' or upload a .hex file)"></textarea>
            </div>
          </div>
        </section>

        <section class="दोषनिवारण-पटलम्" id="debug-tab-panel" hidden>
          <div class="सम्पादक-शीर्षम् दोष-शीर्षपट्टी">
            <div class="दोष-शीर्ष-वामः">
              <span class="दोष-शीर्षकम्">Simulator</span>
              <span class="सिम-स्थिति" id="sim-status-chip" data-state="idle" role="status" aria-live="polite">
                <span class="सिम-स्थिति-बिन्दुः"></span><span class="सिम-स्थिति-पाठः">No firmware</span>
              </span>
            </div>
            <div class="नियन्त्रण-पट्टी दोषनिवारण-नियन्त्रणम्" role="toolbar" aria-label="Simulation controls">
              <div class="नियन्त्रण-समूहः">
                <button class="नियन्त्रण-बटन् आरम्भ-बटन्" title="Start Simulation (F5)" aria-label="Start Simulation" disabled>
                  ▶ Start
                </button>
                <button class="नियन्त्रण-बटन् विराम-बटन्" title="Pause Simulation (F6)" aria-label="Pause Simulation" disabled>
                  ⏸ Pause
                </button>
                <button class="नियन्त्रण-बटन् रोक-बटन्" title="Stop Simulation (Shift+F5)" aria-label="Stop Simulation" disabled>
                  ⏹ Stop
                </button>
              </div>
              <div class="नियन्त्रण-समूहः">
                <button class="नियन्त्रण-बटन् एकपद-बटन्" title="Single Step (F10)" aria-label="Single Step" disabled>
                  ↷ Step
                </button>
                <button class="नियन्त्रण-बटन् पुनःस्थापन-बटन्" title="Reset Simulation" aria-label="Reset Simulation" disabled>
                  ↺ Reset
                </button>
              </div>
              <div class="गति-नियन्त्रणम्">
                <label for="speed-select">Speed</label>
                <select id="speed-select" class="गति-चयनम्" disabled>
                  <option value="0.5">0.5x</option>
                  <option value="1" selected>1x</option>
                  <option value="2">2x</option>
                  <option value="4">4x</option>
                </select>
              </div>
              <label class="फलक-चयन-लेबलम्" for="debug-board-select">Board
                <select id="debug-board-select" class="नवपङ्क्ति-चयनम्">
                  <option value="uno1">uno1</option>
                </select>
              </label>
            </div>
          </div>
          <div class="दोष-मापक-पट्टी" aria-label="CPU status">
            <div class="दोष-मापकः"><span>MCU Clock</span><strong class="घड़ी-समूहः">ATmega328P @ <input type="number" id="sim-clock-mhz" class="घड़ी-निवेशः" value="16" min="0.1" max="32" step="0.5" title="Edit MCU Clock Frequency (MHz)" aria-label="MCU Clock Frequency in MHz" /> MHz</strong></div>
            <div class="दोष-मापकः"><span>PC</span><strong id="dbg-pc">0x0000</strong></div>
            <div class="दोष-मापकः"><span>SP</span><strong id="dbg-sp">0x08FF</strong></div>
            <div class="दोष-मापकः"><span>SREG</span><strong id="dbg-sreg">--------</strong></div>
            <div class="दोष-मापकः"><span>Cycles</span><strong id="dbg-cycles">0</strong></div>
            <div class="दोष-मापकः"><span>Sim Time</span><strong id="dbg-time">0.000 ms</strong></div>
          </div>
          <div class="दोषनिवारण-त्रिपट्टिका">
            <div class="दोषनिवारण-संहिता-पट्टिका दोष-पट्टिका">
              <div class="दोष-पट्टिका-शीर्षम्">
                <h3 class="सञ्चिका-नाम">main.c</h3>
                <span class="दोष-संकेतः">Click a line number for a breakpoint</span>
                <button class="छोटा-बटन्" id="sim-edit-firmware-btn" type="button" title="Edit code in Firmware tab">Edit in Firmware</button>
              </div>
              <div id="debug-script-view" class="दोषनिवारण-पाठः संहिता-पङ्क्ति-दृश्यम्"></div>
            </div>
            <div class="दोषनिवारण-परिपथ-पट्टिका दोष-पट्टिका">
              <div class="दोष-पट्टिका-शीर्षम्">
                <h3>Circuit</h3>
                <span class="दोष-संकेतः">Live — press push buttons directly on the canvas</span>
              </div>
              <div id="debug-circuit-host" class="दोषनिवारण-परिपथ-आधारः"></div>
            </div>
            <div class="दोषनिवारण-विवरण-पट्टिका दोष-पट्टिका">
              <div class="दोषनिवारण-खण्डः">
                <div class="दोष-पट्टिका-शीर्षम्">
                  <h3>Watch Variables</h3>
                  <button class="छोटा-बटन्" id="watch-clear-btn" type="button" title="Remove all watch variables">Clear</button>
                </div>
                <select id="watch-var-dropdown" class="नवपङ्क्ति-चयनम् निगरानी-चयनम्" aria-label="Select variable to watch">
                  <option value="">-- Select variable to watch --</option>
                </select>
                <div class="निगरानी-सारणी-शीर्षम्" aria-hidden="true"><span>Name</span><span>Type</span><span>Address</span><span>Value</span></div>
                <div id="watch-list" class="निगरानी-सूचिः" role="list"><div class="रिक्त-सन्देशः">No watch variables set.</div></div>
              </div>
              <div class="दोषनिवारण-खण्डः">
                <div class="दोष-पट्टिका-शीर्षम्">
                  <h3>GPIO Pins</h3>
                  <span class="दोष-संकेतः"><i class="पिन-सूचक उच्च"></i>HIGH <i class="पिन-सूचक निम्न"></i>LOW</span>
                </div>
                <div id="debug-gpio" class="पिन-जालम्" role="list"></div>
              </div>
              <div class="दोषनिवारण-खण्डः">
                <div class="दोष-पट्टिका-शीर्षम्">
                  <h3>Call Stack</h3>
                  <span class="स्तम्भ-गहनता" id="call-stack-depth" title="Call depth">depth 0</span>
                </div>
                <div class="आह्वान-सारणी-शीर्षम्" aria-hidden="true"><span>#</span><span>Function</span><span>Address</span></div>
                <div id="call-stack-list" class="आह्वान-सूचिः" role="list" aria-label="Function call stack"><div class="रिक्त-सन्देशः">Run, pause, or step the simulation to see the call stack.</div></div>
              </div>
              <div class="दोषनिवारण-खण्डः">
                <div class="दोष-पट्टिका-शीर्षम्">
                  <h3>Breakpoints</h3>
                  <button class="छोटा-बटन्" id="bp-clear-btn" type="button" title="Remove all breakpoints">Clear</button>
                </div>
                <div id="bp-list" class="विराम-सूचिः">No breakpoints set.</div>
              </div>
            </div>
          </div>
        </section>

        <section class="तरङ्ग-पटलम्" id="wave-tab-panel" hidden>
          <div class="तरङ्ग-शीर्षपट्टी">
            <div class="तरङ्ग-शीर्ष-वामः">
              <span class="तरङ्ग-शीर्षकम्">Waveform Viewer (.pawfs)</span>
              <span class="तरङ्ग-सूचकः" id="wave-sample-count">0 transitions</span>
              <span class="तरङ्ग-सूचकः" id="wave-clock-label">16 MHz</span>
            </div>
            <div class="तरङ्ग-क्रियाः">
              <button class="छोटा-बटन्" id="wave-zoom-in" type="button" title="Zoom In Waveform">+</button>
              <button class="छोटा-बटन्" id="wave-zoom-out" type="button" title="Zoom Out Waveform">−</button>
              <button class="छोटा-बटन्" id="wave-zoom-fit" type="button" title="Fit Entire Trace">Fit</button>
              <button class="छोटा-बटन्" id="wave-clear-btn" type="button" title="Clear Recorded Trace">Clear</button>
              <button class="छोटा-बटन्" id="wave-import-btn" type="button" title="Import .pawfs Waveform File">Import .pawfs</button>
              <input type="file" id="wave-file-input" accept=".pawfs,.json" hidden />
              <button class="छोटा-बटन् तरङ्ग-मुख्य-बटन्" id="wave-export-btn" type="button" title="Export .pawfs Waveform File">Export .pawfs</button>
            </div>
          </div>
          <div class="तरङ्ग-संकेत-पट्टी" id="wave-signal-bar" aria-label="Waveform signal visibility"></div>
          <div class="तरङ्ग-आवरणम्" id="wave-canvas-wrap">
            <canvas id="wave-canvas" height="440"></canvas>
          </div>
          <div class="तरङ्ग-पादपट्टी">
            <span id="wave-cursor-info">Hover over the waveform to inspect cycle, time, and pin values. Run or Step the simulator to record live transitions.</span>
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

        <div class="स्थितिपट्टी" aria-live="polite">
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
          <span class="स्थिति-खण्डः" id="status-clock">16 MHz</span>
          <span class="स्थिति-विभाजकः">│</span>
          <span class="स्थिति-खण्डः" id="connection-status">Disconnected</span>
          <span class="स्थिति-विभाजकः">│</span>
          <span class="स्थिति-खण्डः" id="firmware-info">No firmware</span>
        </div>

        <footer class="स्थल-पादपट्टिका">
          <div class="पाद-सामग्री">
            <div class="पाद-खण्डः">
              <h4>PIVOT VLSI</h4>
              <p>Elevating your potential through premier educational programs.</p>
            </div>
            <div class="पाद-खण्डः">
              <h4>Quick Links</h4>
              <div class="पाद-कडयः">
                <a href="https://pivotvlsi.in/index.html" target="_blank" rel="noopener noreferrer">Home</a>
                <a href="https://pivotvlsi.in/educational_program/educational_program.html" target="_blank" rel="noopener noreferrer">Courses</a>
                <a href="https://pivotvlsi.in/educational_program/educational_program.html" target="_blank" rel="noopener noreferrer">Codelabs</a>
                <a href="https://pivotvlsi.in/workshop/registration/workshop.html" target="_blank" rel="noopener noreferrer">Workshops</a>
                <a href="https://pivotvlsi.in/about_us/about_us.html" target="_blank" rel="noopener noreferrer">About</a>
                <a href="https://pivotvlsi.in/home_page/contact.html" target="_blank" rel="noopener noreferrer">Contact</a>
              </div>
            </div>
            <div class="पाद-खण्डः">
              <h4>Legal &amp; Policies</h4>
              <div class="पाद-कडयः">
                <a href="https://pivotvlsi.in/policies/terms_of_service.html" target="_blank" rel="noopener noreferrer">Terms of Service</a>
                <a href="https://pivotvlsi.in/policies/refund_and_cancellation_policy.html" target="_blank" rel="noopener noreferrer">Refund &amp; Cancellation Policy</a>
              </div>
            </div>
            <div class="पाद-खण्डः">
              <h4>Contact Info</h4>
              <p>Email: <a href="mailto:info@pivotvlsi.in">info@pivotvlsi.in</a></p>
            </div>
          </div>
        </footer>

        <div class="सूचना-पट्टिका" id="erc-toast" role="status" hidden></div>

        <div class="सन्दर्भ-सूचि" id="context-menu" role="menu" hidden>
          <button class="सन्दर्भ-विकल्पः" id="ctx-details-btn" role="menuitem">Details (Q)</button>
          <button class="सन्दर्भ-विकल्पः" id="ctx-rotate-btn" role="menuitem">Rotate CW (R)</button>
          <button class="सन्दर्भ-विकल्पः" id="ctx-delete-btn" role="menuitem">Delete (Del)</button>
        </div>

        <div class="गुण-संवाद-आवरणम्" id="property-dialog" role="dialog" aria-modal="true" aria-label="Voltage Source Properties" hidden>
          <div class="गुण-संवाद-कोष्ठम्">
            <div class="गुण-संवाद-शीर्षम्">Voltage Source Properties</div>
            <div class="गुण-संवाद-शरीरम्">
              <label for="prop-voltage-input">Voltage (V):</label>
              <input type="number" id="prop-voltage-input" step="0.1" value="5" />
            </div>
            <div class="गुण-संवाद-क्रियाः">
              <button class="छोटा-बटन्" id="prop-cancel-btn">Cancel</button>
              <button class="छोटा-बटन् मुख्य-बटन्" id="prop-apply-btn">Apply</button>
            </div>
          </div>
        </div>

        <div class="गुण-संवाद-आवरणम्" id="label-dialog" role="dialog" aria-modal="true" aria-label="Create Wire Label" hidden>
          <div class="गुण-संवाद-कोष्ठम्">
            <div class="गुण-संवाद-शीर्षम्">Create Wire Label</div>
            <div class="गुण-संवाद-शरीरम्">
              <label for="label-name-input">Label Name:</label>
              <input type="text" id="label-name-input" placeholder="e.g. CLK, VCC_5V" />
            </div>
            <div class="गुण-संवाद-क्रियाः">
              <button class="छोटा-बटन्" id="label-cancel-btn">Cancel</button>
              <button class="छोटा-बटन् मुख्य-बटन्" id="label-apply-btn">OK</button>
            </div>
          </div>
        </div>

        <div class="गुण-संवाद-आवरणम्" id="save-ped-dialog" role="dialog" aria-modal="true" aria-label="Save Circuit (.ped)" hidden>
          <div class="गुण-संवाद-कोष्ठम्" style="min-width: 320px;">
            <div class="गुण-संवाद-शीर्षम्">Save Circuit (.ped)</div>
            <div class="गुण-संवाद-शरीरम्" style="flex-direction: column; align-items: stretch; gap: 10px;">
              <label style="display:flex;flex-direction:column;gap:4px;">Name:
                <input type="text" id="ped-name-input" value="circuit" placeholder="e.g. blink_board" />
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;">Author:
                <input type="text" id="ped-author-input" placeholder="Optional author name" />
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;">Description:
                <input type="text" id="ped-desc-input" placeholder="Optional circuit description" />
              </label>
            </div>
            <div class="गुण-संवाद-क्रियाः" style="justify-content:space-between;">
              <button class="छोटा-बटन्" id="ped-cancel-btn">Cancel</button>
              <div style="display:flex;gap:8px;">
                <button class="छोटा-बटन्" id="ped-save-local-btn" title="Download .ped file">Save to Local</button>
                <button class="छोटा-बटन् मुख्य-बटन्" id="ped-save-confirm-btn" title="Save to Zoho Catalyst Stratus">Save to Cloud</button>
              </div>
            </div>
          </div>
        </div>
        <div class="गुण-संवाद-आवरणम्" id="cloud-import-dialog" role="dialog" aria-modal="true" aria-label="Import Project" hidden>
          <div class="गुण-संवाद-कोष्ठम्" style="min-width: 380px; max-width: 500px;">
            <div class="गुण-संवाद-शीर्षम्">Import Project</div>
            <div style="display:flex;gap:0;border-bottom:2px solid #222;margin-bottom:8px;">
              <button id="import-tab-local" class="छोटा-बटन्" style="flex:1;border-radius:6px 6px 0 0;border-bottom:2px solid var(--accent-primary,#00bcd4);font-weight:600;color:var(--accent-primary,#00bcd4);background:transparent;">From Local</button>
              <button id="import-tab-cloud" class="छोटा-बटन्" style="flex:1;border-radius:6px 6px 0 0;border-bottom:2px solid transparent;font-weight:400;color:#888;background:transparent;">From Cloud</button>
            </div>
            <div class="गुण-संवाद-शरीरम्" style="flex-direction: column; align-items: stretch; gap: 8px;">
              <div id="import-local-panel" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:24px 0;">
                <div style="font-size:36px;">📂</div>
                <p style="color:#aaa;text-align:center;margin:0;">Select a <strong>.ped</strong> file from your computer</p>
                <button class="छोटा-बटन् मुख्य-बटन्" id="import-local-browse-btn" style="padding:8px 24px;">Browse Files</button>
              </div>
              <div id="import-cloud-panel" style="display:none;flex-direction:column;align-items:stretch;gap:4px;">
                <div id="cloud-import-list" style="max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 4px;">
                  <div style="color: #aaa; text-align: center; padding: 24px;">Loading projects…</div>
                </div>
              </div>
            </div>
            <div class="गुण-संवाद-क्रियाः">
              <button class="छोटा-बटन्" id="cloud-import-cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
        <div class="गुण-संवाद-आवरणम्" id="protocol-editor-dialog" role="dialog" aria-modal="true" aria-label="Protocol Editor" hidden>
          <div class="गुण-संवाद-कोष्ठम्" style="min-width: 500px; max-width: 700px;">
            <div class="गुण-संवाद-शीर्षम्">Custom Protocol Editor (SPI/I2C)</div>
            <div class="गुण-संवाद-शरीरम्" style="flex-direction: column; align-items: stretch; gap: 10px;">
              <label style="display:flex;flex-direction:column;gap:4px;">Protocol Mode:
                <select id="protocol-mode-select">
                  <option value="spi_master">SPI Master</option>
                  <option value="spi_slave">SPI Slave</option>
                  <option value="i2c_master">I2C Master</option>
                  <option value="i2c_slave">I2C Slave</option>
                </select>
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;">Protocol Handler Code (C):
                <textarea id="protocol-code-editor" rows="12" spellcheck="false" style="font-family:monospace;font-size:12px;background:#0d0d1a;color:#00d4ff;border:1px solid #333;border-radius:4px;padding:8px;resize:vertical;">// Custom protocol handler
// Available functions:
//   spi_transfer(uint8_t data) - SPI byte transfer
//   i2c_write(uint8_t addr, uint8_t *data, uint8_t len)
//   i2c_read(uint8_t addr, uint8_t *buf, uint8_t len)

void protocol_init(void) {
  // Initialize protocol
}

void protocol_handler(void) {
  // Main protocol loop
}</textarea>
              </label>
              <div style="display:flex;gap:8px;">
                <button class="छोटा-बटन्" id="protocol-template-spi-btn" style="font-size:11px;">SPI Template</button>
                <button class="छोटा-बटन्" id="protocol-template-i2c-btn" style="font-size:11px;">I2C Template</button>
              </div>
            </div>
            <div class="गुण-संवाद-क्रियाः">
              <button class="छोटा-बटन्" id="protocol-cancel-btn">Cancel</button>
              <button class="छोटा-बटन् मुख्य-बटन्" id="protocol-apply-btn">Apply</button>
            </div>
          </div>
        </div>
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
        min-height: 100vh;
        width: 100%;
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
        height: 100vh;
        min-height: 100vh;
        display: flex;
        flex-direction: row;
        overflow: hidden;
      }

      /* Component Sidebar */
      .घटक-पार्श्वपट्टी {
        width: 68px;
        min-width: 68px;
        max-width: 100px;
        background: #FAFAFA;
        border-right: 1px solid var(--panel-border);
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        overflow-y: auto;
      }
      .पार्श्व-विभाजकः {
        width: 5px;
        cursor: col-resize;
        background: transparent;
        flex-shrink: 0;
        transition: background 0.15s;
      }
      .घटक-पार्श्वपट्टी[hidden], .पार्श्व-विभाजकः[hidden] {
        display: none !important;
      }
      .पार्श्व-विभाजकः:hover {
        background: rgba(33, 150, 243, 0.35);
      }
      .सन्दर्भ-सूचि {
        position: fixed;
        z-index: 1000;
        background: #FFFFFF;
        border: 1px solid #BDBDBD;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.18);
        padding: 4px 0;
        min-width: 140px;
      }
      .सन्दर्भ-विकल्पः {
        display: block;
        width: 100%;
        text-align: left;
        padding: 6px 12px;
        border: none;
        background: transparent;
        font-size: 12px;
        color: #212121;
        cursor: pointer;
      }
      .सन्दर्भ-विकल्पः:hover {
        background: #E3F2FD;
        color: #1565C0;
      }
      .सूचि-जाँच-विकल्पः {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        font-size: 12px;
        color: #212121;
        cursor: pointer;
        white-space: nowrap;
      }
      .सूचि-जाँच-विकल्पः:hover {
        background: #E3F2FD;
        color: #1565C0;
      }
      .सूचि-रेखा {
        border: none;
        border-top: 1px solid #E0E0E0;
        margin: 4px 0;
      }
      .सम्पर्क-रेखा {
        stroke: #1565C0;
        stroke-width: 1.8;
        stroke-dasharray: 5 5;
        pointer-events: none;
        opacity: 0.85;
      }
      #wire-layer polyline.सम्पर्क-सक्रिय {
        stroke: #FF6D00 !important;
        stroke-width: 4 !important;
        filter: drop-shadow(0 0 5px rgba(255,109,0,0.75));
      }
      #wire-layer line.सम्पर्क-रेखा.सम्पर्क-सक्रिय {
        stroke: #FF6D00 !important;
        stroke-width: 2.5 !important;
        opacity: 1;
      }
      .गुण-संवाद-आवरणम् {
        position: fixed;
        inset: 0;
        z-index: 1100;
        background: rgba(0,0,0,0.35);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .गुण-संवाद-आवरणम्[hidden] {
        display: none;
      }
      .गुण-संवाद-कोष्ठम् {
        background: #FFFFFF;
        border-radius: 6px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.25);
        min-width: 260px;
        overflow: hidden;
      }
      .गुण-संवाद-शीर्षम् {
        background: #2196F3;
        color: #FFFFFF;
        padding: 10px 14px;
        font-weight: 600;
        font-size: 13px;
      }
      .गुण-संवाद-शरीरम् {
        padding: 16px 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 13px;
      }
      .गुण-संवाद-शरीरम् input {
        flex: 1;
        padding: 5px 8px;
        border: 1px solid #BDBDBD;
        border-radius: 4px;
        font-size: 13px;
      }
      .गुण-संवाद-क्रियाः {
        padding: 10px 14px;
        background: #F5F5F5;
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
      .छोटा-बटन्.मुख्य-बटन्, .मुख्य-बटन् {
        background: #4CAF50;
        color: #FFFFFF;
        border-color: #388E3C;
      }
      .छोटा-बटन्.मुख्य-बटन्:hover, .मुख्य-बटन्:hover {
        background: #43A047;
      }
      .निर्माण-सूचि-आवरणम् {
        position: relative;
        display: inline-block;
      }
      .कैनवास-सूचि-बटन् {
        height: 28px;
        padding: 0 10px;
        border: 1px solid #d0d0d0;
        border-radius: 4px;
        background: #ffffff;
        color: #212121;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
      }
      .कैनवास-सूचि-बटन्:hover {
        background: #E3F2FD;
        border-color: var(--accent-blue);
        color: #1565C0;
      }
      .कैनवास-सञ्चिका-बटन् {
        position: relative;
        width: 28px;
        height: 28px;
        padding: 0;
        border: 1px solid #d0d0d0;
        border-radius: 4px;
        background: #ffffff;
        color: #212121;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .कैनवास-सञ्चिका-बटन्:hover {
        background: #E3F2FD;
        border-color: var(--accent-blue);
        color: #1565C0;
      }
      .कैनवास-सञ्चिका-बटन्[data-tooltip]:hover::after {
        content: attr(data-tooltip);
        position: absolute;
        top: 100%;
        left: 0;
        margin-top: 6px;
        background: #212121;
        color: #FFFFFF;
        font-size: 11px;
        padding: 4px 8px;
        border-radius: 4px;
        white-space: nowrap;
        z-index: 1200;
        pointer-events: none;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      }
      .सूचना-पट्टिका {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 1200;
        background: #2E7D32;
        color: #FFFFFF;
        padding: 12px 20px;
        border-radius: 6px;
        font-size: 14px;
        font-weight: 600;
        box-shadow: 0 6px 20px rgba(0,0,0,0.28);
        text-align: center;
      }
      .सूचना-पट्टिका.चेतावनी {
        background: #F57C00;
      }
      .लोगो-कडी {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        text-decoration: none;
        color: inherit;
      }
      #चिह्नम् {
        height: 28px;
        width: auto;
      }
      .मार्गसञ्चारकडी {
        list-style: none;
        display: flex;
        gap: 16px;
        margin: 0;
        padding: 0;
        font-size: 13px;
      }
      .मार्गसञ्चारकडी a {
        color: #E0E0E0;
        text-decoration: none;
        font-weight: 500;
      }
      .मार्गसञ्चारकडी a:hover {
        color: #FFFFFF;
        text-decoration: underline;
      }
      .दोषनिवारण-नियन्त्रणम् {
        border-bottom: none;
        background: transparent;
        padding: 0;
      }
      .दोषनिवारण-त्रिपट्टिका {
        display: grid;
        grid-template-columns: 1fr 1.6fr 1.2fr;
        gap: 12px;
        flex: 1;
        min-height: calc(100vh - 140px);
        overflow: hidden;
      }
      .दोषनिवारण-संहिता-पट्टिका,
      .दोषनिवारण-परिपथ-पट्टिका,
      .दोषनिवारण-विवरण-पट्टिका {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
        min-height: 0;
        overflow: auto;
        border: 1px solid var(--panel-border);
        border-radius: 4px;
        padding: 8px;
        background: #FFFFFF;
      }
      .दोषनिवारण-संहिता-पट्टिका h3,
      .दोषनिवारण-परिपथ-पट्टिका h3 {
        margin: 0;
        font-size: 13px;
        color: #1565C0;
      }
      .दोषनिवारण-परिपथ-आधारः {
        flex: 1;
        display: flex;
        min-height: 360px;
        overflow: hidden;
        border: 1px solid #E0E0E0;
        border-radius: 4px;
      }
      .स्थल-पादपट्टिका {
        background: #1B1F2A;
        color: #CBD5E1;
        padding: 10px 20px;
        font-size: 11px;
        border-top: 1px solid #2D3748;
      }
      .पाद-सामग्री {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 16px;
        align-items: flex-start;
      }
      .पाद-खण्डः h4 {
        margin: 0 0 4px 0;
        color: #FFFFFF;
        font-size: 12px;
      }
      .पाद-खण्डः p {
        margin: 0;
        color: #94A3B8;
      }
      .पाद-कडयः {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .स्थल-पादपट्टिका a {
        color: #93C5FD;
        text-decoration: none;
      }
      .स्थल-पादपट्टिका a:hover {
        text-decoration: underline;
      }
      .रङ्ग-सम्पादक-आवरणम् {
        position: relative;
        flex: 1;
        min-height: 180px;
        border: 1px solid var(--panel-border);
        border-radius: 4px;
        background: #FAFAFA;
        overflow: hidden;
      }
      .रङ्ग-पटलम्, .रङ्ग-निवेशः {
        position: absolute;
        inset: 0;
        margin: 0;
        padding: 10px;
        font-family: var(--font-mono);
        font-size: 13px;
        line-height: 1.5;
        white-space: pre-wrap;
        word-wrap: break-word;
        overflow: auto;
      }
      .रङ्ग-पटलम् {
        pointer-events: none;
        color: #212121;
      }
      .रङ्ग-निवेशः {
        background: transparent !important;
        color: transparent !important;
        caret-color: #212121;
        border: none !important;
        resize: none;
        outline: none;
      }
      .रङ्ग-शब्दः { color: #1565C0; font-weight: 700; }
      .रङ्ग-पञ्जिका { color: #6A1B9A; font-weight: 600; }
      .रङ्ग-निर्देशः { color: #00695C; font-weight: 600; }
      .रङ्ग-नाम { color: #E65100; font-weight: 700; }
      .रङ्ग-संख्या { color: #2E7D32; }
      .रङ्ग-टिप्पणी { color: #757575; font-style: italic; }
      .रङ्ग-जाँच { color: #C62828; font-weight: 700; }
      .कैनवास-घटकम्[data-type="wokwi-led"] ellipse {
        fill: #7F1D1D;
        opacity: 0.75;
        transition: fill 0.1s ease, filter 0.1s ease;
      }
      .कैनवास-घटकम्[data-type="wokwi-led"].प्रकाशित,
      .कैनवास-घटकम्[data-type="led"].प्रकाशित {
        filter: drop-shadow(0 0 10px #FF1744) drop-shadow(0 0 22px #FF5252) brightness(1.3);
      }
      .कैनवास-घटकम्[data-type="wokwi-led"].प्रकाशित ellipse:nth-of-type(1) {
        fill: #FF1744;
        opacity: 1;
      }
      .कैनवास-घटकम्[data-type="wokwi-led"].प्रकाशित ellipse:nth-of-type(2) {
        fill: #FF8A80;
        opacity: 0.95;
      }
      .कैनवास-घटकम्[data-type="wokwi-led"].प्रकाशित ellipse:nth-of-type(3) {
        fill: #FFFFFF;
        opacity: 1;
      }
      .कैनवास-घटकम्[data-type="wokwi-7segment"] [data-seg] {
        fill: #3A1010;
        transition: fill 0.08s ease, filter 0.08s ease;
      }
      .कैनवास-घटकम्[data-type="wokwi-7segment"] [data-seg].प्रकाशित-खण्ड {
        fill: #FF1744;
        filter: drop-shadow(0 0 6px #FF1744) drop-shadow(0 0 12px #FF5252);
      }
      .निर्माण-सूचि {
        position: absolute;
        top: 100%;
        left: 0;
        margin-top: 4px;
        z-index: 1000;
        background: #FFFFFF;
        border: 1px solid #BDBDBD;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.18);
        padding: 4px 0;
        min-width: 140px;
      }
      .कैनवास-स्थानम्.नामपट्टिका-सक्रिय {
        cursor: crosshair;
      }
      .नामपट्टिका-पूर्वावलोकन {
        position: absolute;
        pointer-events: none;
        z-index: 30;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: rgba(255, 255, 255, 0.92);
        border: 1.5px solid #1565C0;
        border-radius: 3px;
        padding: 1px 5px;
        font-family: monospace;
        font-size: 11px;
        font-weight: bold;
        color: #1565C0;
        box-shadow: 0 2px 6px rgba(0,0,0,0.15);
      }
      .नामपट्टिका-पूर्वावलोकन .नाम-अक्षरः {
        background: #1565C0;
        color: #FFFFFF;
        padding: 0 4px;
        border-radius: 2px;
        font-size: 11px;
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
      .कैनवास-बटन्.सक्रिय-चयनम् {
        background: #E3F2FD;
        border-color: var(--accent-blue);
        color: var(--accent-blue);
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
        overflow: visible;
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
      .तार-परत .तार-नामपट्टिका, .तार-परत .तार-नामपट्टिका text {
        pointer-events: all;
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
      debug: this.querySelector('#debug-tab-panel'),
      wave: this.querySelector('#wave-tab-panel')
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
        // 3-pane Debug view: host live Circuit canvas & synced Script inside Debug tab
        const कैनवास_आवरण = this.querySelector('.कैनवास-आवरणम्');
        const दोष_परिपथ = this.querySelector('#debug-circuit-host');
        const मुख्य_परिपथ = this.querySelector('#circuit-tab-panel');
        if (लक्ष्य === 'debug') {
        const पिन_जालम् = this.querySelector('#debug-gpio');
        if (पिन_जालम् && !पिन_जालम्.children.length) this._पिन_जाल_अद्यतनम्(this._पिन_अवस्था?.[Object.keys(this._पिन_अवस्था || {})[0]] || {});
        this._सिमुलेटर_नियन्त्रण_अद्यतनम्();
          if (कैनवास_आवरण && दोष_परिपथ && कैनवास_आवरण.parentElement !== दोष_परिपथ) {
            दोष_परिपथ.appendChild(कैनवास_आवरण);
          }
          const उपकरणपट्टी = this.querySelector('#canvas-toolbar');
          if (उपकरणपट्टी) { उपकरणपट्टी.hidden = true; उपकरणपट्टी.style.display = 'none'; }
          const जाँच_बटन् = this.querySelector('#check-save-btn');
          if (जाँच_बटन्) जाँच_बटन्.hidden = true;
          this._संहिता_दृश्य_अद्यतनम्();
        } else if (लक्ष्य === 'circuit') {
          if (कैनवास_आवरण && मुख्य_परिपथ && कैनवास_आवरण.parentElement !== मुख्य_परिपथ) {
            मुख्य_परिपथ.appendChild(कैनवास_आवरण);
          }
          const उपकरणपट्टी = this.querySelector('#canvas-toolbar');
          if (उपकरणपट्टी) { उपकरणपट्टी.hidden = false; उपकरणपट्टी.style.display = ''; }
          const जाँच_बटन् = this.querySelector('#check-save-btn');
          if (जाँच_बटन्) जाँच_बटन्.hidden = false;
        } else if (लक्ष्य === 'wave') {
          this._तरङ्ग_चित्रणम्();
        }
        window.scrollTo(0, 0);
      });
    });

    // Redirect from Simulator Embedded C pane to Firmware tab for editing (GUI-ADR-028)
    const फर्मवेयर_सम्पादन_बटन् = this.querySelector('#sim-edit-firmware-btn');
    const फर्मवेयर_गच्छ = () => {
      const फर्मवेयर_पटल_बटन् = this.querySelector('.पटल-बटन्[data-tab="firmware"]');
      if (फर्मवेयर_पटल_बटन्) फर्मवेयर_पटल_बटन्.click();
      const संहिता_क्षेत्र = this.querySelector('#c-code-editor');
      if (संहिता_क्षेत्र) संहिता_क्षेत्र.focus();
    };
    if (फर्मवेयर_सम्पादन_बटन्) फर्मवेयर_सम्पादन_बटन्.addEventListener('click', फर्मवेयर_गच्छ);
    const संहिता_दृश्य_क्षेत्रम् = this.querySelector('#debug-script-view');
    if (संहिता_दृश्य_क्षेत्रम्) {
      संहिता_दृश्य_क्षेत्रम्.addEventListener('click', (घटना) => {
        const गटर = घटना.target.closest('.पङ्क्ति-संख्या');
        if (!गटर) return;
        const पङ्क्तिः = Number(गटर.parentElement?.dataset?.line);
        if (!पङ्क्तिः) return;
        if (!this._पङ्क्ति_विरामबिन्दवः) this._पङ्क्ति_विरामबिन्दवः = new Set();
        if (this._पङ्क्ति_विरामबिन्दवः.has(पङ्क्तिः)) this._पङ्क्ति_विरामबिन्दवः.delete(पङ्क्तिः);
        else this._पङ्क्ति_विरामबिन्दवः.add(पङ्क्तिः);
        गटर.parentElement.classList.toggle('विराम-सक्रिय', this._पङ्क्ति_विरामबिन्दवः.has(पङ्क्तिः));
        if (this._विराम_अद्यतनम्) this._विराम_अद्यतनम्();
      });
      संहिता_दृश्य_क्षेत्रम्.addEventListener('dblclick', (घटना) => {
        if (घटना.target.closest('.पङ्क्ति-संख्या')) return;
        फर्मवेयर_गच्छ();
      });
    }

    // Embedded C -> Intel HEX conversion & Load into Simulator
    const परिवर्तन_बटन् = this.querySelector('#convert-hex-btn');
    const स्थापन_बटन् = this.querySelector('#firmware-apply-btn');
    const संहिता_क्षेत्रम् = this.querySelector('#c-code-editor');
    const षोडशाङ्क_क्षेत्रम् = this.querySelector('#hex-viewer-output');
    if (संहिता_क्षेत्रम्) {
      संहिता_क्षेत्रम्.addEventListener('input', () => this._परिवर्तन_अङ्कनम्());
    }
    if (परिवर्तन_बटन् && संहिता_क्षेत्रम् && षोडशाङ्क_क्षेत्रम्) {
      परिवर्तन_बटन्.addEventListener('click', async () => {
        const संहिता = संहिता_क्षेत्रम्.value || '';
        if (!संहिता.trim()) return;
        परिवर्तन_बटन्.disabled = true;
        परिवर्तन_बटन्.textContent = 'Compiling…';
        try {
          const फलम् = await this._सङ्कलन_आह्वानम्(संहिता);
          if (फलम्.success) {
            षोडशाङ्क_क्षेत्रम्.value = फलम्.hex;
            if (फलम्.asm && असम्_हेक्स_सम्पादकः) {
              if (असम्_हेक्स_चयनम्) असम्_हेक्स_चयनम्.value = 'asm';
              असम्_हेक्स_सम्पादकः.value = फलम्.asm;
              रङ्ग_अद्यतनम्();
            }
            this._सङ्कलन_त्रुटि_प्रदर्शनम्([]);
          } else {
            this._सङ्कलन_त्रुटि_प्रदर्शनम्(फलम्.errors || []);
            षोडशाङ्क_क्षेत्रम्.value = '';
          }
          if (फलम्.warnings?.length) {
            const सूचना = this.querySelector('#erc-toast');
            if (सूचना) {
              सूचना.textContent = `Compilation: ${फलम्.warnings.length} warning(s)`;
              सूचना.className = 'सूचना-पट्टिका चेतावनी';
              सूचना.hidden = false;
              clearTimeout(this._सूचना_समय);
              this._सूचना_समय = setTimeout(() => { सूचना.hidden = true; }, 4000);
            }
          }
        } catch (त्रुटिः) {
          षोडशाङ्क_क्षेत्रम्.value = this._षोडशाङ्क_परिवर्तनम्(संहिता);
        } finally {
          परिवर्तन_बटन्.disabled = false;
          परिवर्तन_बटन्.textContent = 'Convert to HEX';
        }
        this._परिवर्तन_अङ्कनम्();
      });
    }

    // .asm / .hex syntax-highlighted editor
    const असम्_हेक्स_चयनम् = this.querySelector('#asm-hex-mode-select');
    const असम्_हेक्स_सम्पादकः = this.querySelector('#asm-hex-editor');
    const असम्_हेक्स_रङ्गः = this.querySelector('#asm-hex-highlight');
    const रङ्ग_अद्यतनम् = () => {
      if (!असम्_हेक्स_सम्पादकः || !असम्_हेक्स_रङ्गः) return;
      const प्रकारः = असम्_हेक्स_चयनम् ? असम्_हेक्स_चयनम्.value : 'asm';
      const पाठः = असम्_हेक्स_सम्पादकः.value || '';
      const सुरक्षित = (स) => स.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      if (प्रकारः === 'hex') {
        असम्_हेक्स_रङ्गः.innerHTML = पाठः.split('\n').map((प) => {
          const म = प.match(/^(:?)([0-9A-Fa-f]{2})([0-9A-Fa-f]{4})([0-9A-Fa-f]{2})([0-9A-Fa-f]*)([0-9A-Fa-f]{2})(\s*)$/);
          if (!म) return सुरक्षित(प);
          return `${सुरक्षित(म[1])}<span class="रङ्ग-शब्दः">${म[2]}</span><span class="रङ्ग-पञ्जिका">${म[3]}</span><span class="रङ्ग-नाम">${म[4]}</span><span class="रङ्ग-संख्या">${म[5]}</span><span class="रङ्ग-जाँच">${म[6]}</span>${म[7]}`;
        }).join('\n') + '\n';
      } else {
        असम्_हेक्स_रङ्गः.innerHTML = पाठः.split('\n').map((प) => {
          const टि = प.indexOf(';');
          const मुख्य = टि >= 0 ? प.slice(0, टि) : प;
          const टिप्पणी = टि >= 0 ? `<span class="रङ्ग-टिप्पणी">${सुरक्षित(प.slice(टि))}</span>` : '';
          let र = सुरक्षित(मुख्य);
          र = र.replace(/^(\s*)([A-Za-z_]\w*:)/, '$1<span class="रङ्ग-नाम">$2</span>');
          र = र.replace(/\b(\.(?:org|equ|def|byte|word|db|dw|include))\b/gi, '<span class="रङ्ग-निर्देशः">$1</span>');
          र = र.replace(/\b(LDI|MOV|MOVW|ADD|ADC|SUB|SUBI|SBC|AND|ANDI|OR|ORI|EOR|COM|NEG|INC|DEC|IN|OUT|SBI|CBI|SBIC|SBIS|RJMP|JMP|RCALL|CALL|RET|RETI|BREQ|BRNE|BRLT|BRGE|BRSH|BRLO|PUSH|POP|LDS|STS|LD|ST|LDD|STD|CP|CPI|CPC|NOP|CLI|SEI)\b/gi, '<span class="रङ्ग-शब्दः">$1</span>');
          र = र.replace(/\b(R(?:3[01]|[12]\d|\d)|DDR[BCD]|PORT[BCD]|PIN[BCD]|SREG|SPL|SPH|TCNT0|TCCR0[AB]|UDR0|UCSR0[ABC]|UBRR0[LH])\b/gi, '<span class="रङ्ग-पञ्जिका">$1</span>');
          र = र.replace(/\b(0x[0-9A-Fa-f]+|0b[01]+|\d+)\b/g, '<span class="रङ्ग-संख्या">$1</span>');
          return र + टिप्पणी;
        }).join('\n') + '\n';
      }
    };
    if (असम्_हेक्स_सम्पादकः) {
      असम्_हेक्स_सम्पादकः.addEventListener('input', () => { रङ्ग_अद्यतनम्(); this._परिवर्तन_अङ्कनम्(); });
      असम्_हेक्स_सम्पादकः.addEventListener('scroll', () => {
        if (असम्_हेक्स_रङ्गः) {
          असम्_हेक्स_रङ्गः.scrollTop = असम्_हेक्स_सम्पादकः.scrollTop;
          असम्_हेक्स_रङ्गः.scrollLeft = असम्_हेक्स_सम्पादकः.scrollLeft;
        }
      });
    }
    if (असम्_हेक्स_चयनम्) असम्_हेक्स_चयनम्.addEventListener('change', रङ्ग_अद्यतनम्);
    रङ्ग_अद्यतनम्();
    if (स्थापन_बटन् && षोडशाङ्क_क्षेत्रम्) {
      स्थापन_बटन्.addEventListener('click', () => {
        const षोडशाङ्कः = षोडशाङ्क_क्षेत्रम्.value.trim();
        if (!षोडशाङ्कः) return;
        const सूचना = this.querySelector('#firmware-info');
        if (सूचना) सूचना.textContent = `main.hex (${षोडशाङ्कः.length} bytes)`;
        const अभिलेखः = this.querySelector('#debug-log');
        if (अभिलेखः) अभिलेखः.textContent += `\nLoaded main.hex (${षोडशाङ्कः.length} bytes) into simulator.`;
        this._परिवर्तन_अङ्कनम्();
        this._हेक्स_भारणम्(षोडशाङ्कः);
      });
    }

    // Initialize Web Worker simulator & control buttons (SIM-ADR-002, 004, 006)
    this._सिमुलेशन_आरम्भः();
    if (window.पीवोट_प्रमाणीकरणम्) window.पीवोट_प्रमाणीकरणम्.शीर्ष_पट्टिका_अद्यतनम्();

    // Restore last saved .ped across Live Server / page reloads
    try {
      const संचित = sessionStorage.getItem('mcu_gui_last_ped');
      if (संचित) {
        this._ped_आयातम्(JSON.parse(संचित));
        if (sessionStorage.getItem('mcu_gui_last_checked') === '1') {
          this._जाँच_पूर्णम् = true;
          this._सिमुलेटर_नियन्त्रण_अद्यतनम्();
        }
      }
    } catch (_) {}

    // Upload firmware
    const uploadBtn = this.querySelector('.hex-upload-btn');
    const fileInput = this.querySelector('.hex-file-input');
    uploadBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', async (घटना) => {
      const सञ्चिका = घटना.target.files[0];
      if (!सञ्चिका) return;
      const cअस्ति = सञ्चिका.name.toLowerCase().endsWith('.c');
      const asmअस्ति = सञ्चिका.name.toLowerCase().endsWith('.asm');
      const hexअस्ति = सञ्चिका.name.toLowerCase().endsWith('.hex');
      if (!cअस्ति && !asmअस्ति && !hexअस्ति) {
        alert('Only .c, .asm, and .hex files are supported');
        return;
      }
      const पाठः = await सञ्चिका.text();
      if (cअस्ति) {
        if (संहिता_क्षेत्रम्) संहिता_क्षेत्रम्.value = पाठः;
      } else {
        if (असम्_हेक्स_चयनम्) असम्_हेक्स_चयनम्.value = asmअस्ति ? 'asm' : 'hex';
        if (असम्_हेक्स_सम्पादकः) {
          असम्_हेक्स_सम्पादकः.value = पाठः;
          रङ्ग_अद्यतनम्();
        }
      }
      const सूचना = this.querySelector('#firmware-info');
      if (सूचना) सूचना.textContent = `${सञ्चिका.name} (${पाठः.length} bytes)`;
      if (hexअस्ति) {
        if (षोडशाङ्क_क्षेत्रम्) षोडशाङ्क_क्षेत्रम्.value = पाठः;
        this._परिवर्तन_अङ्कनम्();
        this._हेक्स_भारणम्(पाठः);
      } else {
        this._परिवर्तन_अङ्कनम्();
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
    const पिनS = 40; // >= 2x 20px snap radius so pin snap zones never overlap

    // Arduino Uno R3 — spacious 40px equidistant layout
    const unoW = 740, unoH = 260;

    // Top header: all 18 digital/I2C pins uniformly equidistant at 40px
    const topLeftNames = ['RX/D0','TX/D1','D2','D3~','D4','D5~','D6~','D7'];
    const topRightNames = ['D8','D9~','D10~','D11~','D12','D13','GND','AREF','SDA','SCL'];
    const topLeftPins = topLeftNames.map((n, i) => पिन(n, 30 + i * पिनS, 0)).join('');
    const topRightPins = topRightNames.map((n, i) => पिन(n, 30 + (8 + i) * पिनS, 0)).join('');

    // Bottom header: all 13 power + analog pins uniformly equidistant at 40px
    const botLeftNames = ['IOREF','RESET','3.3V','5V','GND','GND','VIN'];
    const botRightNames = ['A0','A1','A2','A3','A4','A5'];
    const botLeftPins = botLeftNames.map((n, i) => पिन(n, 30 + i * पिनS, unoH)).join('');
    const botRightPins = botRightNames.map((n, i) => पिन(n, 30 + (7 + i) * पिनS, unoH)).join('');

    // Pin labels (large 11px bold white, rotated vertically for zero overlap)
    const topLeftLabels = topLeftNames.map((n, i) => { const x = 30 + i * पिनS; return `<text x="${x}" y="16" font-size="11" font-weight="bold" fill="#FFFFFF" font-family="monospace" text-anchor="end" transform="rotate(-90 ${x} 16)">${n.split('/').pop()}</text>`; }).join('');
    const topRightLabels = topRightNames.map((n, i) => { const x = 30 + (8 + i) * पिनS; return `<text x="${x}" y="16" font-size="11" font-weight="bold" fill="#FFFFFF" font-family="monospace" text-anchor="end" transform="rotate(-90 ${x} 16)">${n.replace('~','')}</text>`; }).join('');
    const botLeftLabels = botLeftNames.map((n, i) => { const x = 30 + i * पिनS; const y = unoH - 16; return `<text x="${x}" y="${y}" font-size="11" font-weight="bold" fill="#FFFFFF" font-family="monospace" text-anchor="start" transform="rotate(-90 ${x} ${y})">${n}</text>`; }).join('');
    const botRightLabels = botRightNames.map((n, i) => { const x = 30 + (7 + i) * पिनS; const y = unoH - 16; return `<text x="${x}" y="${y}" font-size="11" font-weight="bold" fill="#FFFFFF" font-family="monospace" text-anchor="start" transform="rotate(-90 ${x} ${y})">${n}</text>`; }).join('');

    // LED: 2 pins aligned to 10px half-dot grid (A at x=10, K at x=30, y=70)
    const ledW = 40, ledH = 70;

    // Push button: 2 pins aligned to 20px dot grid (1 at x=20,y=0; 2 at x=20,y=60)
    const btnW = 40, btnH = 60;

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
        <ellipse cx="20" cy="20" rx="14" ry="18" fill="#EF5350" opacity="0.85"/>
        <ellipse cx="20" cy="20" rx="10" ry="13" fill="#FF8A80" opacity="0.5"/>
        <ellipse cx="20" cy="20" rx="4" ry="6" fill="#FFCDD2" opacity="0.7"/>
        <!-- Flat edge (cathode side) -->
        <line x1="30" y1="10" x2="30" y2="30" stroke="#C62828" stroke-width="1.5"/>
        <!-- Legs -->
        <rect x="9" y="36" width="2" height="30" rx="0.5" fill="#9E9E9E"/>
        <rect x="29" y="36" width="2" height="30" rx="0.5" fill="#9E9E9E"/>
        <!-- Labels (high-contrast 12px bold) -->
        <text x="1" y="56" font-size="12" font-weight="bold" fill="#212121" font-family="monospace">A+</text>
        <text x="23" y="56" font-size="12" font-weight="bold" fill="#212121" font-family="monospace">K-</text>
        <!-- Pins (10px half-dot aligned) -->
        ${पिन('A', 10, ledH)}
        ${पिन('K', 30, ledH)}
      `},
      'wokwi-7segment': { चौड़ाई: 200, ऊँचाई: 140, svg: `
        <rect x="10" y="14" width="180" height="112" rx="6" fill="#1C1C1C" stroke="#424242" stroke-width="2"/>
        <!-- 8 Segments: A, B, C, D, E, F, G + DP -->
        <polygon data-seg="A" points="68,26 116,26 110,34 74,34"/>
        <polygon data-seg="B" points="118,28 124,34 120,66 112,62 115,35"/>
        <polygon data-seg="C" points="112,74 119,70 115,104 109,110 107,102"/>
        <polygon data-seg="D" points="62,112 108,112 104,104 68,104"/>
        <polygon data-seg="E" points="62,70 69,74 66,102 58,108 59,74"/>
        <polygon data-seg="F" points="66,28 73,35 70,62 62,66 64,34"/>
        <polygon data-seg="G" points="66,68 72,64 112,64 116,68 110,72 70,72"/>
        <circle data-seg="DP" cx="136" cy="108" r="5"/>
        <!-- Top pin labels & pins (40px equidistant, 20px aligned) -->
        <text x="16" y="26" font-size="9" fill="#BDBDBD" font-family="monospace">G</text>
        <text x="56" y="26" font-size="9" fill="#BDBDBD" font-family="monospace">F</text>
        <text x="90" y="26" font-size="9" fill="#BDBDBD" font-family="monospace">COM</text>
        <text x="136" y="26" font-size="9" fill="#BDBDBD" font-family="monospace">A</text>
        <text x="176" y="26" font-size="9" fill="#BDBDBD" font-family="monospace">B</text>
        ${पिन('G', 20, 0)}${पिन('F', 60, 0)}${पिन('COM', 100, 0)}${पिन('A', 140, 0)}${पिन('B', 180, 0)}
        <!-- Bottom pin labels & pins -->
        <text x="16" y="122" font-size="9" fill="#BDBDBD" font-family="monospace">E</text>
        <text x="56" y="122" font-size="9" fill="#BDBDBD" font-family="monospace">D</text>
        <text x="88" y="122" font-size="9" fill="#BDBDBD" font-family="monospace">COM2</text>
        <text x="136" y="122" font-size="9" fill="#BDBDBD" font-family="monospace">C</text>
        <text x="173" y="122" font-size="9" fill="#BDBDBD" font-family="monospace">DP</text>
        ${पिन('E', 20, 140)}${पिन('D', 60, 140)}${पिन('COM2', 100, 140)}${पिन('C', 140, 140)}${पिन('DP', 180, 140)}
      `},
      'wokwi-pushbutton': { चौड़ाई: btnW, ऊँचाई: btnH, svg: `
        <!-- Top pin (20px dot aligned) -->
        ${पिन('1', 20, 0)}
        <text x="27" y="11" font-size="12" font-weight="bold" fill="#212121" font-family="monospace">1</text>
        <!-- Button body -->
        <rect x="2" y="10" width="36" height="40" rx="4" fill="#37474F" stroke="#263238" stroke-width="1.5"/>
        <!-- Button cap -->
        <circle cx="20" cy="30" r="13" fill="#546E7A" stroke="#455A64" stroke-width="1.5"/>
        <circle cx="20" cy="30" r="9" fill="#78909C"/>
        <circle cx="20" cy="30" r="4" fill="#B0BEC5"/>
        <!-- Bottom pin (20px dot aligned) -->
        <text x="27" y="${btnH - 2}" font-size="12" font-weight="bold" fill="#212121" font-family="monospace">2</text>
        ${पिन('2', 20, btnH)}
      `},
      'wokwi-vcc': { चौड़ाई: 80, ऊँचाई: 60, svg: `
        <!-- Round 2-terminal DC Voltage Source — '+' at (20, 0), '-' at (20, 60) on 20px dot grid -->
        ${पिन('+', 20, 0)}
        <line x1="20" y1="0" x2="20" y2="14" stroke="#D32F2F" stroke-width="2.5"/>
        <circle cx="20" cy="30" r="16" fill="#FFF8F8" stroke="#D32F2F" stroke-width="2.2"/>
        <text x="20" y="26" font-size="13" font-weight="bold" fill="#D32F2F" font-family="monospace" text-anchor="middle">+</text>
        <text x="20" y="40" font-size="13" font-weight="bold" fill="#212121" font-family="monospace" text-anchor="middle">−</text>
        <line x1="20" y1="46" x2="20" y2="60" stroke="#212121" stroke-width="2.5"/>
        ${पिन('-', 20, 60)}
        <text class="विभव-पाठः" x="39" y="34" font-size="11" font-weight="bold" fill="#D32F2F" font-family="monospace">5V</text>
      `},
      'custom-protocol': { चौड़ाई: 100, ऊँचाई: 120, svg: `
        <!-- Custom Protocol (SPI/I2C) — 6 pins on 20px grid (GUI-ADR-032) -->
        ${पिन('MOSI', 0, 20)}
        ${पिन('MISO', 0, 40)}
        ${पिन('SCK', 0, 60)}
        ${पिन('SS', 0, 80)}
        ${पिन('SDA', 100, 40)}
        ${पिन('SCL', 100, 60)}
        <rect x="10" y="4" width="80" height="112" rx="6" fill="#1a1a2e" stroke="#00d4ff" stroke-width="1.5"/>
        <text x="50" y="24" text-anchor="middle" fill="#00d4ff" font-size="10" font-family="monospace" font-weight="bold">SPI</text>
        <text x="50" y="40" text-anchor="middle" fill="#ff6b35" font-size="10" font-family="monospace" font-weight="bold">I2C</text>
        <text x="50" y="56" text-anchor="middle" fill="#888" font-size="7" font-family="monospace">PROTOCOL</text>
        <text x="16" y="23" fill="#4CAF50" font-size="6" font-family="monospace">MOSI</text>
        <text x="16" y="43" fill="#4CAF50" font-size="6" font-family="monospace">MISO</text>
        <text x="16" y="63" fill="#4CAF50" font-size="6" font-family="monospace">SCK</text>
        <text x="16" y="83" fill="#4CAF50" font-size="6" font-family="monospace">SS</text>
        <text x="66" y="43" fill="#ff9800" font-size="6" font-family="monospace">SDA</text>
        <text x="66" y="63" fill="#ff9800" font-size="6" font-family="monospace">SCL</text>
        <rect class="प्रोटोकॉल-कोड-क्षेत्र" x="14" y="64" width="72" height="44" rx="3" fill="#0d0d1a" stroke="#333" stroke-width="0.5"/>
        <text x="50" y="78" text-anchor="middle" fill="#555" font-size="7" font-family="monospace">// custom code</text>
        <text x="50" y="90" text-anchor="middle" fill="#555" font-size="7" font-family="monospace">dblclick to edit</text>
      `},
      'wokwi-gnd': { चौड़ाई: 40, ऊँचाई: 40, svg: `
        <!-- Ground (GND) symbol — pin at (20, 0) on 20px dot grid -->
        ${पिन('GND', 20, 0)}
        <line x1="20" y1="0" x2="20" y2="18" stroke="#212121" stroke-width="2.5"/>
        <line x1="6" y1="18" x2="34" y2="18" stroke="#212121" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="11" y1="24" x2="29" y2="24" stroke="#212121" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="16" y1="30" x2="24" y2="30" stroke="#212121" stroke-width="2" stroke-linecap="round"/>
        <text x="20" y="39" font-size="9" font-weight="bold" fill="#212121" font-family="monospace" text-anchor="middle">GND</text>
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
        const जाल_संरेखणम् = (मानम्) => Math.max(40, Math.round(मानम् / 20) * 20);
        const स्थानम् = this._सुरक्षित_स्थानम्(
          जाल_संरेखणम्(वामः - विवरणम्.चौड़ाई / 2),
          जाल_संरेखणम्(उपरि - विवरणम्.ऊँचाई / 2),
          विवरणम्.चौड़ाई,
          विवरणम्.ऊँचाई
        );
        घटकम्.style.left = `${स्थानम्.x}px`;
        घटकम्.style.top = `${स्थानम्.y}px`;
        this._कैनवास_विस्तारः(स्थानम्.x + विवरणम्.चौड़ाई, स्थानम्.y + विवरणम्.ऊँचाई);
        घटकम्.style.cursor = 'move';
        घटकम्.classList.add('कैनवास-घटकम्');
        घटकम्.dataset.type = प्रकारः;
        घटकम्.dataset.id = this._नवीन_परिचयः(प्रकारः);
        if (प्रकारः === 'wokwi-vcc') {
          घटकम्.dataset.voltage = '5';
        }
        घटकम्.addEventListener('contextmenu', (घटना) => {
          घटना.preventDefault();
          घटना.stopPropagation();
          this.querySelectorAll('.कैनवास-घटकम्').forEach(el => el.classList.remove('चयनित'));
          this.querySelectorAll('#wire-layer .चयनित-तार').forEach(l => l.classList.remove('चयनित-तार'));
          घटकम्.classList.add('चयनित');
          this._सन्दर्भ_सूचि_दिखाओ(घटकम्, घटना.clientX, घटना.clientY);
        });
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
      if ((घटना.ctrlKey || घटना.metaKey) && (घटना.key === 'a' || घटना.key === 'A')) {
        घटना.preventDefault();
        this._तारमोडबन्द(कैनवास);
        this._हटाओमोडबन्द(कैनवास);
        this._नामपट्टिका_मोड_बन्द(कैनवास);
        कैनवास.querySelectorAll('.कैनवास-घटकम्').forEach(el => el.classList.add('चयनित'));
        तारपरत.querySelectorAll('polyline:not(.तार-पूर्वावलोकन)').forEach(l => l.classList.add('चयनित-तार'));
        return;
      }
      if (घटना.key === 'w' || घटना.key === 'W') {
        this._तारमोडटॉगल(कैनवास);
      }
      if (घटना.key === 'Escape') {
        this._सन्दर्भ_सूचि_बन्द();
        this._गुण_संवाद_बन्द();
        this._नाम_संवाद_बन्द();
        const ससंवाद = this.querySelector('#save-ped-dialog');
        if (ससंवाद) ससंवाद.hidden = true;
        this._नामपट्टिका_मोड_बन्द(कैनवास);
        const निसूचि = this.querySelector('#create-menu');
        if (निसूचि) निसूचि.hidden = true;
        const दसूचि = this.querySelector('#view-menu');
        if (दसूचि) दसूचि.hidden = true;
        const उसूचि = this.querySelector('#examples-menu');
        if (उसूचि) उसूचि.hidden = true;
        this._तारमोडबन्द(कैनवास);
        this._हटाओमोडबन्द(कैनवास);
      }
      if (घटना.key === 'l' || घटना.key === 'L') {
        घटना.preventDefault();
        this._नाम_संवाद_खोलो();
      }
      if (घटना.key === 'q' || घटना.key === 'Q') {
        const चयनित_स्रोत = कैनवास.querySelector('.कैनवास-घटकम्.चयनित[data-type="wokwi-vcc"]');
        if (चयनित_स्रोत) {
          घटना.preventDefault();
          this._गुण_संवाद_खोलो(चयनित_स्रोत);
        }
        const चयनित_प्रोटोकॉल = कैनवास.querySelector('.कैनवास-घटकम्.चयनित[data-type="custom-protocol"]');
        if (चयनित_प्रोटोकॉल) {
          घटना.preventDefault();
          this._प्रोटोकॉल_संवाद_खोलो(चयनित_प्रोटोकॉल);
        }
      }
      if (घटना.key === 'r' || घटना.key === 'R') {
        if (घटना.shiftKey) {
          this._घुमाओचयनित(-90);
        } else {
          this._घुमाओचयनित(90);
        }
      }
      if (घटना.key === 'Delete' || घटना.key === 'd') {
        const चयनिततार = तारपरत.querySelector('.चयनित-तार');
        if (चयनिततार) {
          this._तार_हटाओ(चयनिततार);
          this._सोल्डर_अद्यतन(तारपरत);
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
    this._नामपट्टिका_मोड = false;
    this._लम्बित_नाम = '';
    this._सम्पर्क_प्रकाशन = false;
    कैनवास.addEventListener('click', (घटना) => {
      if (this._नामपट्टिका_मोड) {
        const आयत = कैनवास.getBoundingClientRect();
        const x = (घटना.clientX - आयत.left) / (this._ज़ूमस्तर || 1);
        const y = (घटना.clientY - आयत.top) / (this._ज़ूमस्तर || 1);
        const तार = घटना.target.closest('polyline:not(.तार-पूर्वावलोकन)') || this._निकटतम_तारः(तारपरत, x, y, 12);
        if (तार) {
          this._तार_नाम_जोड़ो(तारपरत, तार, this._लम्बित_नाम, x, y);
          this._नामपट्टिका_मोड_बन्द(कैनवास);
        }
        return;
      }
      if (this._हटाओमोड) {
        const घ = घटना.target.closest('.कैनवास-घटकम्');
        if (घ) { this._हटाओघटक(घ); this._सोल्डर_अद्यतन(तारपरत); }
        return;
      }
      const आयत = कैनवास.getBoundingClientRect();
      const क्लिकX = (घटना.clientX - आयत.left) / (this._ज़ूमस्तर || 1);
      const क्लिकY = (घटना.clientY - आयत.top) / (this._ज़ूमस्तर || 1);
      const पिन = घटना.target.closest('.पिन') || this._निकटतम_पिनः(कैनवास, क्लिकX, क्लिकY, 20, this._तारस्रोत ? this._तारस्रोत.पिन : null);
      if (!this._तारमोड && पिन) {
        this._तारमोडटॉगल(कैनवास);
      }
      if (!this._तारमोड) return;
      if (!पिन) {
        if (this._तारस्रोत) {
          const कच्चा = { x: क्लिकX, y: क्लिकY };
          const पूर्व = this._तारबिन्दवः[this._तारबिन्दवः.length - 1];
          const बिन्दुः = this._लम्बवत्_बिन्दुः(पूर्व, कच्चा);
          const पूर्वसन्धि = this._जाल_सन्धि_गणना(बिन्दुः.x, बिन्दुः.y);
          const अन्यतार = घटना.target.closest('polyline:not(.तार-पूर्वावलोकन)');
          const सन्धि_लक्ष्य = (अन्यतार && अन्यतार !== this._सक्रिय_रेखा) || पूर्वसन्धि > 0;
          if (सन्धि_लक्ष्य && this._घटक_समीप_परीक्षणम्(बिन्दुः.x, बिन्दुः.y, 20)) return;
          if (पूर्वसन्धि >= 3) return;
          const समानबिन्दु = Math.hypot(बिन्दुः.x - पूर्व.x, बिन्दुः.y - पूर्व.y) < 1;
          if (!समानबिन्दु && this._पृष्ठगमनम्(this._तारबिन्दवः, बिन्दुः)) return;
          if (!समानबिन्दु) {
            this._तारबिन्दवः.push(बिन्दुः);
            this._कैनवास_विस्तारः(बिन्दुः.x, बिन्दुः.y);
          }
          if (this._सक्रिय_रेखा) {
            this._सक्रिय_रेखा.setAttribute('points', this._तारबिन्दवः.map(ब => `${ब.x},${ब.y}`).join(' '));
          }
          if (सन्धि_लक्ष्य) {
            this._सम्बन्धाः.push({
              स्रोतघटकम्: this._तारस्रोत.घटकम्,
              स्रोतपिन्: this._तारस्रोत.नाम,
              लक्ष्यघटकम्: null,
              लक्ष्यपिन्: null,
              मध्यबिन्दवः: this._तारबिन्दवः.slice(1),
              रेखा: this._सक्रिय_रेखा
            });
            this._सक्रिय_रेखा = null;
            this._तारस्रोतरीसेट(कैनवास, तारपरत);
            this._सोल्डर_अद्यतन(तारपरत);
            this._तारमोडबन्द(कैनवास);
            return;
          }
          this._तारपूर्वावलोकनअद्यतन(बिन्दुः.x, बिन्दुः.y);
          this._सोल्डर_अद्यतन(तारपरत);
        } else {
          const x = Math.round(क्लिकX / 10) * 10;
          const y = Math.round(क्लिकY / 10) * 10;
          if (this._घटक_समीप_परीक्षणम्(x, y, 20)) return;
          const सन्धि = this._जाल_सन्धि_गणना(x, y);
          if (सन्धि < 3) {
            const स्रोतPos = { x, y };
            this._तारस्रोत = { घटकम्: null, पिन: null, नाम: null, बिन्दुः: स्रोतPos };
            this._तारबिन्दवः = [स्रोतPos];
            const रेखा = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
            रेखा.setAttribute('points', `${स्रोतPos.x},${स्रोतPos.y}`);
            रेखा.setAttribute('fill', 'none');
            रेखा.setAttribute('stroke', '#000000');
            रेखा.setAttribute('stroke-width', '2.5');
            रेखा.setAttribute('stroke-linecap', 'round');
            रेखा.setAttribute('stroke-linejoin', 'round');
            तारपरत.appendChild(रेखा);
            this._तार_घटना_योजनम्(रेखा, तारपरत);
            this._सक्रिय_रेखा = रेखा;
            this._संकेतदिखाओ(कैनवास, null);
            this._तारपूर्वावलोकनबनाओ(तारपरत);
          }
        }
        return;
      }
      const घटकम् = पिन.closest('.कैनवास-घटकम्');
      if (!घटकम्) return;

      if (!this._तारस्रोत) {
        const स्रोतPos = this._पिनस्थानगणना(घटकम्, पिन);
        const स्रोतबाह्य = this._पिन_बाह्य_बिन्दुः(घटकम्, पिन, 20);
        this._तारस्रोत = { घटकम्, पिन, नाम: पिन.dataset.pin };
        this._तारबिन्दवः = [स्रोतPos, स्रोतबाह्य];
        const रेखा = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        रेखा.setAttribute('points', `${स्रोतPos.x},${स्रोतPos.y} ${स्रोतबाह्य.x},${स्रोतबाह्य.y}`);
        रेखा.setAttribute('fill', 'none');
        रेखा.setAttribute('stroke', '#000000');
        रेखा.setAttribute('stroke-width', '2.5');
        रेखा.setAttribute('stroke-linecap', 'round');
        रेखा.setAttribute('stroke-linejoin', 'round');
        this._तार_घटना_योजनम्(रेखा, तारपरत);
        तारपरत.appendChild(रेखा);
        this._सक्रिय_रेखा = रेखा;
        पिन.classList.add('संकेत-उपलब्ध');
        this._संकेतदिखाओ(कैनवास, घटकम्);
        this._तारपूर्वावलोकनबनाओ(तारपरत);
      } else {
        if (पिन === this._तारस्रोत.पिन) return;
        const लक्ष्यPos = this._पिनस्थानगणना(घटकम्, पिन);
        const लक्ष्यबाह्य = this._पिन_बाह्य_बिन्दुः(घटकम्, पिन, 20);
        const मध्यबिन्दवः = this._तारबिन्दवः.slice(1);
        const अन्तिम = this._तारबिन्दवः[this._तारबिन्दवः.length - 1];
        if (Math.abs(अन्तिम.x - लक्ष्यबाह्य.x) > 0.5 && Math.abs(अन्तिम.y - लक्ष्यबाह्य.y) > 0.5) {
          मध्यबिन्दवः.push({ x: लक्ष्यबाह्य.x, y: अन्तिम.y });
        }
        if (Math.hypot(अन्तिम.x - लक्ष्यबाह्य.x, अन्तिम.y - लक्ष्यबाह्य.y) > 0.5) {
          मध्यबिन्दवः.push(लक्ष्यबाह्य);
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
        this._तारमोडबन्द(कैनवास);
      }
    });

    // Wire preview & Virtuoso live (X, Y) coordinate readout
    कैनवास.addEventListener('mousemove', (घटना) => {
      const आयत = कैनवास.getBoundingClientRect();
      const x = (घटना.clientX - आयत.left) / (this._ज़ूमस्तर || 1);
      const y = (घटना.clientY - आयत.top) / (this._ज़ूमस्तर || 1);
      const निर्देश = this.querySelector('#status-coords');
      if (निर्देश) निर्देश.textContent = `X: ${Math.round(x)}, Y: ${Math.round(y)}`;
      if (this._नामपट्टिका_मोड) {
        const पू = कैनवास.querySelector('.नामपट्टिका-पूर्वावलोकन');
        if (पू) { पू.style.left = `${x + 8}px`; पू.style.top = `${y - 22}px`; }
      }
      if (this._सम्पर्क_प्रकाशन) {
        this._सम्पर्क_होवर_अद्यतन(तारपरत, x, y);
      }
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

    // Sidebar resize handle (68px to 100px)
    const पार्श्वपट्टी = this.querySelector('#component-sidebar');
    const विभाजकः = this.querySelector('#sidebar-resizer');
    if (पार्श्वपट्टी && विभाजकः) {
      let आकार_सक्रिय = false, प्रारम्भX = 0, प्रारम्भचौड़ाई = 68;
      विभाजकः.addEventListener('mousedown', (घटना) => {
        घटना.preventDefault();
        आकार_सक्रिय = true;
        प्रारम्भX = घटना.clientX;
        प्रारम्भचौड़ाई = पार्श्वपट्टी.getBoundingClientRect().width;
      });
      document.addEventListener('mousemove', (घटना) => {
        if (!आकार_सक्रिय) return;
        const नयीचौड़ाई = Math.max(68, Math.min(100, Math.round(प्रारम्भचौड़ाई + (घटना.clientX - प्रारम्भX))));
        पार्श्वपट्टी.style.width = `${नयीचौड़ाई}px`;
      });
      document.addEventListener('mouseup', () => { आकार_सक्रिय = false; });
    }

    // Canvas toolbar
    this._ज़ूमस्तर = 1;
    this.querySelector('#select-btn').addEventListener('click', () => {
      this._तारमोडबन्द(कैनवास);
      this._हटाओमोडबन्द(कैनवास);
      this._नामपट्टिका_मोड_बन्द(कैनवास);
    });
    this.querySelector('#rotate-btn').addEventListener('click', () => this._घुमाओचयनित(90));
    this.querySelector('#rotate-ccw-btn').addEventListener('click', () => this._घुमाओचयनित(-90));
    this.querySelector('#zoom-in-btn').addEventListener('click', () => this._ज़ूमकरो(1.25));
    this.querySelector('#zoom-out-btn').addEventListener('click', () => this._ज़ूमकरो(0.8));
    this.querySelector('#delete-btn').addEventListener('click', () => {
      const चयनिततार = तारपरत.querySelector('.चयनित-तार');
      if (चयनिततार) {
        this._तार_हटाओ(चयनिततार);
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

    // Context menu & Properties dialog (GUI-ADR-021)
    this._सन्दर्भ_घटकम् = null;
    this._संवाद_घटकम् = null;
    const सन्दर्भ_सूचि = this.querySelector('#context-menu');
    const गुण_संवाद = this.querySelector('#property-dialog');
    const गुण_निवेश = this.querySelector('#prop-voltage-input');

    this.querySelector('#ctx-details-btn').addEventListener('click', (घटना) => {
      घटना.stopPropagation();
      const घ = this._सन्दर्भ_घटकम्;
      this._सन्दर्भ_सूचि_बन्द();
      if (घ && घ.dataset.type === 'wokwi-vcc') this._गुण_संवाद_खोलो(घ);
    });
    this.querySelector('#ctx-rotate-btn').addEventListener('click', (घटना) => {
      घटना.stopPropagation();
      this._सन्दर्भ_सूचि_बन्द();
      this._घुमाओचयनित(90);
    });
    this.querySelector('#ctx-delete-btn').addEventListener('click', (घटना) => {
      घटना.stopPropagation();
      const घ = this._सन्दर्भ_घटकम्;
      this._सन्दर्भ_सूचि_बन्द();
      if (घ) { this._हटाओघटक(घ); this._सोल्डर_अद्यतन(तारपरत); }
    });
    document.addEventListener('click', (घटना) => {
      if (सन्दर्भ_सूचि && !सन्दर्भ_सूचि.hidden && !सन्दर्भ_सूचि.contains(घटना.target)) {
        this._सन्दर्भ_सूचि_बन्द();
      }
    });
    const विभव_लागू_करो = () => {
      if (this._संवाद_घटकम् && गुण_निवेश) {
        const मानम् = गुण_निवेश.value.trim();
        if (मानम् !== '' && !isNaN(Number(मानम्))) {
          this._संवाद_घटकम्.dataset.voltage = मानम्;
          const पाठ = this._संवाद_घटकम्.querySelector('.विभव-पाठः');
          if (पाठ) पाठ.textContent = `${मानम्}V`;
        }
      }
      this._गुण_संवाद_बन्द();
    };
    this.querySelector('#prop-apply-btn').addEventListener('click', विभव_लागू_करो);
    this.querySelector('#prop-cancel-btn').addEventListener('click', () => this._गुण_संवाद_बन्द());
    if (गुण_निवेश) {
      गुण_निवेश.addEventListener('keydown', (घटना) => {
        if (घटना.key === 'Enter') { घटना.preventDefault(); विभव_लागू_करो(); }
        if (घटना.key === 'Escape') { घटना.preventDefault(); this._गुण_संवाद_बन्द(); }
      });
    }
    if (गुण_संवाद) {
      गुण_संवाद.addEventListener('click', (घटना) => {
        if (घटना.target === गुण_संवाद) this._गुण_संवाद_बन्द();
      });
    }

    // Protocol Editor dialog (GUI-ADR-032)
    const प्रोटोकॉल_संवाद = this.querySelector('#protocol-editor-dialog');
    const प्रोटोकॉल_मोड = this.querySelector('#protocol-mode-select');
    const प्रोटोकॉल_कोड = this.querySelector('#protocol-code-editor');
    this._प्रोटोकॉल_घटकम् = null;
    if (प्रोटोकॉल_संवाद) {
      this.querySelector('#protocol-cancel-btn').addEventListener('click', () => { प्रोटोकॉल_संवाद.hidden = true; });
      this.querySelector('#protocol-apply-btn').addEventListener('click', () => {
        if (this._प्रोटोकॉल_घटकम्) {
          this._प्रोटोकॉल_घटकम_.dataset.protocolMode = प्रोटोकॉल_मोड.value;
          this._प्रोटोकॉल_घटकम_.dataset.protocolCode = प्रोटोकॉल_कोड.value;
          this._परिवर्तन_अङ्कनम्();
        }
        प्रोटोकॉल_संवाद.hidden = true;
      });
      प्रोटोकॉल_संवाद.addEventListener('click', (घटना) => {
        if (घटना.target === प्रोटोकॉल_संवाद) प्रोटोकॉल_संवाद.hidden = true;
      });
      this.querySelector('#protocol-template-spi-btn').addEventListener('click', () => {
        प्रोटोकॉल_कोड.value = `#include <avr/io.h>\n\nvoid spi_master_init(void) {\n  DDRB |= (1 << PB3) | (1 << PB5) | (1 << PB2);\n  SPCR = (1 << SPE) | (1 << MSTR) | (1 << SPR0);\n}\n\nuint8_t spi_transfer(uint8_t data) {\n  SPDR = data;\n  while (!(SPSR & (1 << SPIF)));\n  return SPDR;\n}\n\nvoid protocol_handler(void) {\n  spi_master_init();\n  PORTB &= ~(1 << PB2); // SS low\n  spi_transfer(0x42);\n  PORTB |= (1 << PB2);  // SS high\n}`;
      });
      this.querySelector('#protocol-template-i2c-btn').addEventListener('click', () => {
        प्रोटोकॉल_कोड.value = `#include <avr/io.h>\n#include <util/twi.h>\n\nvoid i2c_init(void) {\n  TWSR = 0;\n  TWBR = ((F_CPU / 100000UL) - 16) / 2;\n  TWCR = (1 << TWEN);\n}\n\nvoid i2c_start(void) {\n  TWCR = (1 << TWINT) | (1 << TWSTA) | (1 << TWEN);\n  while (!(TWCR & (1 << TWINT)));\n}\n\nvoid i2c_stop(void) {\n  TWCR = (1 << TWINT) | (1 << TWSTO) | (1 << TWEN);\n}\n\nvoid i2c_write(uint8_t data) {\n  TWDR = data;\n  TWCR = (1 << TWINT) | (1 << TWEN);\n  while (!(TWCR & (1 << TWINT)));\n}\n\nvoid protocol_handler(void) {\n  i2c_init();\n  i2c_start();\n  i2c_write(0x50 << 1);\n  i2c_write(0x00);\n  i2c_stop();\n}`;
      });
    }
    this._प्रोटोकॉल_संवाद_खोलो = (घ) => {
      if (!प्रोटोकॉल_संवाद) return;
      this._प्रोटोकॉल_घटकम् = घ;
      if (प्रोटोकॉल_मोड) प्रोटोकॉल_मोड.value = घ.dataset.protocolMode || 'spi_master';
      if (प्रोटोकॉल_कोड) प्रोटोकॉल_कोड.value = घ.dataset.protocolCode || प्रोटोकॉल_कोड.defaultValue || '';
      प्रोटोकॉल_संवाद.hidden = false;
      if (प्रोटोकॉल_कोड) प्रोटोकॉल_कोड.focus();
    };

    // View, Create & Examples menus + Wire Label dialog (GUI-ADR-022)
    const दृश्य_बटन् = this.querySelector('#view-menu-btn');
    const दृश्य_सूचि = this.querySelector('#view-menu');
    const निर्माण_बटन् = this.querySelector('#create-menu-btn');
    const निर्माण_सूचि = this.querySelector('#create-menu');
    const उदाहरण_बटन् = this.querySelector('#examples-menu-btn');
    const उदाहरण_सूचि = this.querySelector('#examples-menu');
    const नाम_संवाद = this.querySelector('#label-dialog');
    const नाम_निवेश = this.querySelector('#label-name-input');
    if (दृश्य_बटन् && दृश्य_सूचि) {
      दृश्य_बटन्.addEventListener('click', (घटना) => {
        घटना.stopPropagation();
        if (निर्माण_सूचि) निर्माण_सूचि.hidden = true;
        if (उदाहरण_सूचि) उदाहरण_सूचि.hidden = true;
        दृश्य_सूचि.hidden = !दृश्य_सूचि.hidden;
      });
      document.addEventListener('click', (घटना) => {
        if (!दृश्य_सूचि.hidden && !दृश्य_सूचि.contains(घटना.target) && घटना.target !== दृश्य_बटन्) {
          दृश्य_सूचि.hidden = true;
        }
      });
    }
    this.querySelector('#view-toolbar-chk').addEventListener('change', (घटना) => {
      const दृश्य = घटना.target.checked;
      if (पार्श्वपट्टी) { पार्श्वपट्टी.hidden = !दृश्य; पार्श्वपट्टी.style.display = दृश्य ? '' : 'none'; }
      if (विभाजकः) { विभाजकः.hidden = !दृश्य; विभाजकः.style.display = दृश्य ? '' : 'none'; }
    });
    this.querySelector('#view-connectivity-chk').addEventListener('change', (घटना) => {
      this._सम्पर्क_प्रकाशन = घटना.target.checked;
      कैनवास.classList.toggle('सम्पर्क-प्रकाशनम्', this._सम्पर्क_प्रकाशन);
      this._सम्पर्क_रेखा_अद्यतन(तारपरत);
      if (!this._सम्पर्क_प्रकाशन) {
        तारपरत.querySelectorAll('.सम्पर्क-सक्रिय').forEach(el => el.classList.remove('सम्पर्क-सक्रिय'));
      }
    });
    this.querySelector('#view-zoom-in-btn').addEventListener('click', () => {
      if (दृश्य_सूचि) दृश्य_सूचि.hidden = true;
      this._ज़ूमकरो(1.25);
    });
    this.querySelector('#view-zoom-out-btn').addEventListener('click', () => {
      if (दृश्य_सूचि) दृश्य_सूचि.hidden = true;
      this._ज़ूमकरो(0.8);
    });
    this.querySelector('#view-zoom-reset-btn').addEventListener('click', () => {
      if (दृश्य_सूचि) दृश्य_सूचि.hidden = true;
      this._ज़ूमस्तर = 1;
      this._ज़ूमकरो(1);
    });
    if (निर्माण_बटन् && निर्माण_सूचि) {
      निर्माण_बटन्.addEventListener('click', (घटना) => {
        घटना.stopPropagation();
        if (दृश्य_सूचि) दृश्य_सूचि.hidden = true;
        if (उदाहरण_सूचि) उदाहरण_सूचि.hidden = true;
        निर्माण_सूचि.hidden = !निर्माण_सूचि.hidden;
      });
      document.addEventListener('click', (घटना) => {
        if (!निर्माण_सूचि.hidden && !निर्माण_सूचि.contains(घटना.target) && घटना.target !== निर्माण_बटन्) {
          निर्माण_सूचि.hidden = true;
        }
      });
    }
    if (उदाहरण_बटन् && उदाहरण_सूचि) {
      उदाहरण_बटन्.addEventListener('click', (घटना) => {
        घटना.stopPropagation();
        if (दृश्य_सूचि) दृश्य_सूचि.hidden = true;
        if (निर्माण_सूचि) निर्माण_सूचि.hidden = true;
        उदाहरण_सूचि.hidden = !उदाहरण_सूचि.hidden;
      });
      document.addEventListener('click', (घटना) => {
        if (!उदाहरण_सूचि.hidden && !उदाहरण_सूचि.contains(घटना.target) && घटना.target !== उदाहरण_बटन्) {
          उदाहरण_सूचि.hidden = true;
        }
      });
      const उदाहरण_बटन्_सूचि = [
        ['#example-led-blink-btn', 'led_blink'],
        ['#example-button-led-btn', 'button_led'],
        ['#example-seg8-counter-btn', 'seg8_counter']
      ];
      for (const [चयनकः, उदाहरण_नाम] of उदाहरण_बटन्_सूचि) {
        const बटन् = this.querySelector(चयनकः);
        if (बटन्) {
          बटन्.addEventListener('click', () => {
            उदाहरण_सूचि.hidden = true;
            this._उदाहरण_भारणम्(उदाहरण_नाम);
          });
        }
      }
    }
    this.querySelector('#create-label-btn').addEventListener('click', (घटना) => {
      घटना.stopPropagation();
      if (निर्माण_सूचि) निर्माण_सूचि.hidden = true;
      this._नाम_संवाद_खोलो();
    });
    this.querySelector('#create-wire-btn').addEventListener('click', (घटना) => {
      घटना.stopPropagation();
      if (निर्माण_सूचि) निर्माण_सूचि.hidden = true;
      if (!this._तारमोड) this._तारमोडटॉगल(कैनवास);
    });
    const नाम_लागू_करो = () => {
      const नाम = (नाम_निवेश ? नाम_निवेश.value : '').trim();
      if (!नाम) return;
      if (this._सम्पादन_नामपट्टिका) {
        this._सम्पादन_नामपट्टिका.dataset.label = नाम;
        const पा = this._सम्पादन_नामपट्टिका.querySelector('text');
        if (पा) पा.textContent = नाम;
        this._नाम_संवाद_बन्द();
        this._सम्पर्क_रेखा_अद्यतन(तारपरत);
        return;
      }
      this._नाम_संवाद_बन्द();
      this._नामपट्टिका_मोड_आरम्भ(कैनवास, नाम);
    };
    this.querySelector('#label-apply-btn').addEventListener('click', नाम_लागू_करो);
    this.querySelector('#label-cancel-btn').addEventListener('click', () => this._नाम_संवाद_बन्द());
    if (नाम_निवेश) {
      नाम_निवेश.addEventListener('keydown', (घटना) => {
        if (घटना.key === 'Enter') { घटना.preventDefault(); नाम_लागू_करो(); }
        if (घटना.key === 'Escape') { घटना.preventDefault(); this._नाम_संवाद_बन्द(); }
      });
    }
    if (नाम_संवाद) {
      नाम_संवाद.addEventListener('click', (घटना) => {
        if (घटना.target === नाम_संवाद) this._नाम_संवाद_बन्द();
      });
    }

    // New / Clear Workspace button
    const नवीन_बटन् = this.querySelector('#new-ped-btn');
    if (नवीन_बटन्) {
      नवीन_बटन्.addEventListener('click', () => {
        कैनवास.querySelectorAll('.कैनवास-घटकम्').forEach(घ => घ.remove());
        तारपरत.innerHTML = '';
        this._सम्बन्धाः = [];
        this._तारस्रोत = null;
        this._तारबिन्दवः = [];
        this._सक्रिय_रेखा = null;
        this._सञ्चिका_हस्तकः = null;
        this._अन्तिम_ped = null;
        this._अन्तिम_सञ्चिका_नाम = null;
        this._जाँच_पूर्णम् = false;
        this._फर्मवेयर_भारितम् = false;
        this._पिन_अवस्था = {};
        try {
          sessionStorage.removeItem('mcu_gui_last_ped');
          sessionStorage.removeItem('mcu_gui_last_checked');
        } catch (_) {}
        if (!कैनवास.querySelector('.स्थानधारक-सन्देशः')) {
          const पा = document.createElement('p');
          पा.className = 'स्थानधारक-सन्देशः';
          पा.textContent = 'Drag components here to build a circuit';
          कैनवास.appendChild(पा);
        }
        const शीर्षनाम = this.querySelector('.योजना-नाम');
        if (शीर्षनाम) शीर्षनाम.textContent = 'Arduino Simulator';
        const cEd = this.querySelector('#c-code-editor');
        const aEd = this.querySelector('#asm-hex-editor');
        const hEd = this.querySelector('#hex-viewer-output');
        if (cEd) cEd.value = '';
        if (aEd) { aEd.value = ''; aEd.dispatchEvent(new Event('input')); }
        if (hEd) hEd.value = '';
        const सूचना = this.querySelector('#firmware-info');
        if (सूचना) सूचना.textContent = 'No firmware loaded';
        this._संहिता_दृश्य_अद्यतनम्();
        this._सिमुलेटर_नियन्त्रण_अद्यतनम्();
      });
    }

    // Check + Save (.ped) buttons & dialog (GUI-ADR-023, GUI-ADR-031)
    const जाँच_संग्रह_बटन् = this.querySelector('#check-save-btn');
    const संग्रह_बटन् = this.querySelector('#save-ped-btn');
    const संग्रह_संवाद = this.querySelector('#save-ped-dialog');
    const नाम_ped = this.querySelector('#ped-name-input');
    const लेखक_ped = this.querySelector('#ped-author-input');
    const विवरण_ped = this.querySelector('#ped-desc-input');
    const _सूचना_प्रदर्शनम् = (पाठम्, चेतावनी = false, अवधिः = 4000) => {
      const सूचना = this.querySelector('#erc-toast');
      if (!सूचना) return;
      सूचना.textContent = पाठम्;
      सूचना.className = चेतावनी ? 'सूचना-पट्टिका चेतावनी' : 'सूचना-पट्टिका';
      सूचना.hidden = false;
      clearTimeout(this._सूचना_समय);
      this._सूचना_समय = setTimeout(() => { सूचना.hidden = true; }, अवधिः);
    };
    const संग्रह_निष्पादनम् = async () => {
      const सत्र = window.पीवोट_प्रमाणीकरणम्?.सत्र_प्राप्तिः();
      const एपीआई = window.पीवोट_प्रमाणीकरणम्?.एपीआई_आधारः?.() || '';
      if (!सत्र?.token) {
        संग्रह_संवाद.hidden = true;
        _सूचना_प्रदर्शनम्('Sign in to save your project to cloud', true, 5000);
        return;
      }
      if (!एपीआई) {
        संग्रह_संवाद.hidden = true;
        _सूचना_प्रदर्शनम्('Cloud save not configured — contact admin', true, 5000);
        return;
      }
      const नाम = ((नाम_ped ? नाम_ped.value : '').trim() || this._अन्तिम_सञ्चिका_नाम || 'circuit').replace(/\.ped$/i, '');
      const दत्तः = this._ped_निर्माणम्({
        name: नाम,
        author: (लेखक_ped ? लेखक_ped.value : '').trim(),
        description: (विवरण_ped ? विवरण_ped.value : '').trim()
      });
      this._अन्तिम_ped = दत्तः;
      this._अन्तिम_सञ्चिका_नाम = नाम;
      try {
        sessionStorage.setItem('mcu_gui_last_ped', JSON.stringify(दत्तः));
        sessionStorage.setItem('mcu_gui_last_checked', this._जाँच_पूर्णम् ? '1' : '0');
      } catch (_) {}
      const शीर्षनाम = this.querySelector('.योजना-नाम');
      if (शीर्षनाम) शीर्षनाम.textContent = `${नाम}.ped`;
      संग्रह_संवाद.hidden = true;

      try {
        const यूआरएल = this._मेघ_परियोजना_आईडी
          ? `${एपीआई}/projects/${this._मेघ_परियोजना_आईडी}`
          : `${एपीआई}/projects`;
        const विधि = this._मेघ_परियोजना_आईडी ? 'PUT' : 'POST';
        const प्रतिक्रिया = await fetch(यूआरएल, {
          method: विधि,
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${सत्र.token}` },
          body: JSON.stringify(दत्तः)
        });
        const फलम् = await प्रतिक्रिया.json();
        if (फलम्.ok) {
          if (फलम्.id) this._मेघ_परियोजना_आईडी = फलम्.id;
          _सूचना_प्रदर्शनम्(`Saved to cloud: ${नाम}.ped`);
        } else {
          _सूचना_प्रदर्शनम्(`Cloud save failed: ${फलम्.error || 'unknown error'}`, true);
        }
      } catch (त्रुटिः) {
        _सूचना_प्रदर्शनम्(`Cloud save failed — check connection`, true);
      }
    };
    if (जाँच_संग्रह_बटन्) {
      जाँच_संग्रह_बटन्.addEventListener('click', () => {
        const परिणामः = this._परिपथ_परीक्षणम्();
        const सूचना = this.querySelector('#erc-toast');
        if (सूचना) {
          सूचना.textContent = परिणामः.सन्देशः;
          सूचना.classList.toggle('चेतावनी', परिणामः.त्रुटयः > 0);
          सूचना.hidden = false;
          clearTimeout(this._सूचना_समय);
          this._सूचना_समय = setTimeout(() => { सूचना.hidden = true; }, 4000);
        }
      });
    }
    if (संग्रह_बटन् && संग्रह_संवाद) {
      संग्रह_बटन्.addEventListener('click', async () => {
        const सत्र = window.पीवोट_प्रमाणीकरणम्?.सत्र_प्राप्तिः();
        if (सत्र?.token && (this._मेघ_परियोजना_आईडी || this._अन्तिम_सञ्चिका_नाम)) {
          await संग्रह_निष्पादनम्();
          return;
        }
        संग्रह_संवाद.hidden = false;
        if (नाम_ped) { नाम_ped.focus(); नाम_ped.select(); }
      });
      this.querySelector('#ped-cancel-btn').addEventListener('click', () => { संग्रह_संवाद.hidden = true; });
      संग्रह_संवाद.addEventListener('click', (घटना) => { if (घटना.target === संग्रह_संवाद) संग्रह_संवाद.hidden = true; });
      this.querySelector('#ped-save-confirm-btn').addEventListener('click', संग्रह_निष्पादनम्);

      const स्थानीय_संग्रह_बटन् = this.querySelector('#ped-save-local-btn');
      if (स्थानीय_संग्रह_बटन्) {
        स्थानीय_संग्रह_बटन्.addEventListener('click', () => {
          const नाम = ((नाम_ped ? नाम_ped.value : '').trim() || this._अन्तिम_सञ्चिका_नाम || 'circuit').replace(/\.ped$/i, '');
          const दत्तः = this._ped_निर्माणम्({
            name: नाम,
            author: (लेखक_ped ? लेखक_ped.value : '').trim(),
            description: (विवरण_ped ? विवरण_ped.value : '').trim()
          });
          this._अन्तिम_ped = दत्तः;
          this._अन्तिम_सञ्चिका_नाम = नाम;
          try { sessionStorage.setItem('mcu_gui_last_ped', JSON.stringify(दत्तः)); } catch (_) {}
          const शीर्षनाम = this.querySelector('.योजना-नाम');
          if (शीर्षनाम) शीर्षनाम.textContent = `${नाम}.ped`;
          संग्रह_संवाद.hidden = true;
          const ब्लॉब = new Blob([JSON.stringify(दत्तः, null, 2)], { type: 'application/json' });
          const कड़ी = document.createElement('a');
          कड़ी.href = URL.createObjectURL(ब्लॉब);
          कड़ी.download = `${नाम}.ped`;
          कड़ी.click();
          URL.revokeObjectURL(कड़ी.href);
          _सूचना_प्रदर्शनम्(`Downloaded: ${नाम}.ped`);
        });
      }
      if (नाम_ped) {
        नाम_ped.addEventListener('keydown', (घटना) => {
          if (घटना.key === 'Enter') { घटना.preventDefault(); संग्रह_निष्पादनम्(); }
          if (घटना.key === 'Escape') { घटना.preventDefault(); संग्रह_संवाद.hidden = true; }
        });
      }
    }

    // Import (.ped) button — cloud-first, local fallback (GUI-ADR-023 + GUI-ADR-030)
    const आयात_बटन् = this.querySelector('#import-ped-btn');
    const आयात_निवेश = this.querySelector('#ped-file-input');
    const मेघ_आयात_संवाद = this.querySelector('#cloud-import-dialog');
    const मेघ_आयात_सूची = this.querySelector('#cloud-import-list');
    const _मेघ_परियोजना_खोलनम् = async (आईडी, निजी = false) => {
      const सत्र = window.पीवोट_प्रमाणीकरणम्?.सत्र_प्राप्तिः();
      const एपीआई = window.पीवोट_प्रमाणीकरणम्?.एपीआई_आधारः?.() || '';
      if (!एपीआई) return;
      if (निजी && !सत्र?.token) {
        _सूचना_प्रदर्शनम्('Sign in to open your projects', true, 5000);
        return;
      }
      मेघ_आयात_संवाद.hidden = true;
      _सूचना_प्रदर्शनम्('Loading project…');
      try {
        const यूआरएल = निजी ? `${एपीआई}/projects/${आईडी}` : `${एपीआई}/projects/public/${आईडी}`;
        const विकल्पाः = निजी ? { headers: { 'Authorization': `Bearer ${सत्र.token}` } } : {};
        const प्रतिक्रिया = await fetch(यूआरएल, विकल्पाः);
        const फलम् = await प्रतिक्रिया.json();
        const दत्तः = फलम्.data || फलम्.project;
        if (फलम्.ok && दत्तः) {
          this._मेघ_परियोजना_आईडी = आईडी;
          this._अन्तिम_सञ्चिका_नाम = दत्तः.name || दत्तः?.metadata?.name || 'circuit';
          if (नाम_ped) नाम_ped.value = this._अन्तिम_सञ्चिका_नाम;
          this._ped_आयातम्(दत्तः);
          _सूचना_प्रदर्शनम्(`Opened: ${this._अन्तिम_सञ्चिका_नाम}.ped`);
        } else {
          _सूचना_प्रदर्शनम्(`Failed to load project: ${फलम्.error || 'unknown'}`, true);
        }
      } catch (_) {
        _सूचना_प्रदर्शनम्('Failed to load project — check connection', true);
      }
    };
    if (आयात_बटन्) {
      const स्थानीय_फलक = this.querySelector('#import-local-panel');
      const मेघ_फलक = this.querySelector('#import-cloud-panel');
      const स्थानीय_टैब = this.querySelector('#import-tab-local');
      const मेघ_टैब = this.querySelector('#import-tab-cloud');
      const स्थानीय_ब्राउज़ = this.querySelector('#import-local-browse-btn');

      const _टैब_चयनम् = (चयनम्) => {
        const स्थानीय = चयनम् === 'local';
        स्थानीय_फलक.style.display = स्थानीय ? 'flex' : 'none';
        मेघ_फलक.style.display = स्थानीय ? 'none' : 'flex';
        स्थानीय_टैब.style.borderBottomColor = स्थानीय ? 'var(--accent-primary,#00bcd4)' : 'transparent';
        स्थानीय_टैब.style.color = स्थानीय ? 'var(--accent-primary,#00bcd4)' : '#888';
        स्थानीय_टैब.style.fontWeight = स्थानीय ? '600' : '400';
        मेघ_टैब.style.borderBottomColor = स्थानीय ? 'transparent' : 'var(--accent-primary,#00bcd4)';
        मेघ_टैब.style.color = स्थानीय ? '#888' : 'var(--accent-primary,#00bcd4)';
        मेघ_टैब.style.fontWeight = स्थानीय ? '400' : '600';
      };

      const _परियोजना_पंक्ति_निर्माणम् = (प, प्रमाणित = false) => {
        const पंक्तिः = document.createElement('button');
        पंक्तिः.className = 'छोटा-बटन्';
        पंक्तिः.style.cssText = 'text-align:left;padding:8px 12px;display:flex;flex-direction:column;gap:2px;width:100%;';
        const नाम_लेबल = document.createElement('span');
        नाम_लेबल.style.cssText = 'font-weight:600;color:var(--accent-primary,#00bcd4);';
        नाम_लेबल.textContent = `${प.name || प.id}.ped`;
        पंक्तिः.appendChild(नाम_लेबल);
        const मेटा_लेबल = document.createElement('span');
        मेटा_लेबल.style.cssText = 'font-size:11px;color:#888;';
        const भागाः = [];
        if (प.author) भागाः.push(`by ${प.author}`);
        if (प.updated_at || प.created_at) भागाः.push(new Date(प.updated_at || प.created_at).toLocaleString());
        मेटा_लेबल.textContent = भागाः.join(' · ');
        if (भागाः.length) पंक्तिः.appendChild(मेटा_लेबल);
        पंक्तिः.addEventListener('click', () => _मेघ_परियोजना_खोलनम्(प.id, प्रमाणित));
        return पंक्तिः;
      };

      const _मेघ_सूची_लोड = async () => {
        const एपीआई = window.पीवोट_प्रमाणीकरणम्?.एपीआई_आधारः?.() || '';
        if (!एपीआई) {
          मेघ_आयात_सूची.innerHTML = '<div style="color:#aaa;text-align:center;padding:24px;">Cloud storage not configured</div>';
          return;
        }
        मेघ_आयात_सूची.innerHTML = '<div style="color:#aaa;text-align:center;padding:24px;">Loading projects…</div>';

        const सत्र = window.पीवोट_प्रमाणीकरणम्?.सत्र_प्राप्तिः();
        const प्रमाणित = !!(सत्र?.token && एपीआई);

        try {
          मेघ_आयात_सूची.innerHTML = '';

          if (प्रमाणित) {
            const शीर्षम् = document.createElement('div');
            शीर्षम्.style.cssText = 'font-weight:600;color:#fff;padding:6px 4px 2px;font-size:13px;border-bottom:1px solid #333;margin-bottom:4px;';
            शीर्षम्.textContent = 'My Projects';
            मेघ_आयात_सूची.appendChild(शीर्षम्);
            try {
              const प्रतिक्रिया = await fetch(`${एपीआई}/projects`, {
                headers: { 'Authorization': `Bearer ${सत्र.token}` }
              });
              const फलम् = await प्रतिक्रिया.json();
              if (फलम्.ok && Array.isArray(फलम्.projects) && फलम्.projects.length > 0) {
                for (const प of फलम्.projects) मेघ_आयात_सूची.appendChild(_परियोजना_पंक्ति_निर्माणम्(प, true));
              } else {
                const खाली = document.createElement('div');
                खाली.style.cssText = 'color:#666;text-align:center;padding:8px;font-size:12px;';
                खाली.textContent = 'No personal projects yet';
                मेघ_आयात_सूची.appendChild(खाली);
              }
            } catch (_) {
              const त्रुटि = document.createElement('div');
              त्रुटि.style.cssText = 'color:#f44;text-align:center;padding:8px;font-size:12px;';
              त्रुटि.textContent = 'Failed to load your projects';
              मेघ_आयात_सूची.appendChild(त्रुटि);
            }
          }

          const सार्व_शीर्षम् = document.createElement('div');
          सार्व_शीर्षम्.style.cssText = 'font-weight:600;color:#fff;padding:6px 4px 2px;font-size:13px;border-bottom:1px solid #333;margin-bottom:4px;' + (प्रमाणित ? 'margin-top:12px;' : '');
          सार्व_शीर्षम्.textContent = 'Public Projects';
          मेघ_आयात_सूची.appendChild(सार्व_शीर्षम्);

          const सार्व_प्रतिक्रिया = await fetch(`${एपीआई}/projects/all`);
          const सार्व_फलम् = await सार्व_प्रतिक्रिया.json();
          if (सार्व_फलम्.ok && Array.isArray(सार्व_फलम्.projects) && सार्व_फलम्.projects.length > 0) {
            for (const प of सार्व_फलम्.projects) मेघ_आयात_सूची.appendChild(_परियोजना_पंक्ति_निर्माणम्(प));
          } else {
            const खाली = document.createElement('div');
            खाली.style.cssText = 'color:#666;text-align:center;padding:8px;font-size:12px;';
            खाली.textContent = 'No public projects yet';
            मेघ_आयात_सूची.appendChild(खाली);
          }
        } catch (_) {
          मेघ_आयात_सूची.innerHTML = '<div style="color:#f44;text-align:center;padding:24px;">Failed to load projects</div>';
        }
      };

      स्थानीय_टैब.addEventListener('click', () => _टैब_चयनम्('local'));
      मेघ_टैब.addEventListener('click', () => { _टैब_चयनम्('cloud'); _मेघ_सूची_लोड(); });

      if (स्थानीय_ब्राउज़) {
        स्थानीय_ब्राउज़.addEventListener('click', () => {
          मेघ_आयात_संवाद.hidden = true;
          आयात_निवेश.click();
        });
      }

      if (आयात_निवेश) {
        आयात_निवेश.addEventListener('change', (घटना) => {
          const सञ्चिका = घटना.target.files[0];
          if (!सञ्चिका) return;
          const पाठक = new FileReader();
          पाठक.onload = (ई) => {
            try {
              const दत्तः = JSON.parse(ई.target.result);
              this._अन्तिम_सञ्चिका_नाम = सञ्चिका.name.replace(/\.ped$/i, '');
              if (नाम_ped) नाम_ped.value = this._अन्तिम_सञ्चिका_नाम;
              this._ped_आयातम्(दत्तः);
              _सूचना_प्रदर्शनम्(`Imported: ${सञ्चिका.name}`);
            } catch (_) {
              _सूचना_प्रदर्शनम्('Invalid .ped file', true);
            }
          };
          पाठक.readAsText(सञ्चिका);
          आयात_निवेश.value = '';
        });
      }

      आयात_बटन्.addEventListener('click', () => {
        _टैब_चयनम्('local');
        मेघ_आयात_संवाद.hidden = false;
      });

      if (मेघ_आयात_संवाद) {
        this.querySelector('#cloud-import-cancel-btn').addEventListener('click', () => { मेघ_आयात_संवाद.hidden = true; });
        मेघ_आयात_संवाद.addEventListener('click', (घटना) => { if (घटना.target === मेघ_आयात_संवाद) मेघ_आयात_संवाद.hidden = true; });
      }
    }
  }

  _ped_आयातम्(दत्तः) {
    if (!दत्तः || दत्तः.format !== 'ped') return false;
    const कैनवास = this.querySelector('#circuit-canvas');
    const तारपरत = this.querySelector('#wire-layer');
    const स्थानधारक = कैनवास.querySelector('.स्थानधारक-सन्देशः');
    if (स्थानधारक) स्थानधारक.remove();
    कैनवास.querySelectorAll('.कैनवास-घटकम्').forEach(घ => घ.remove());
    तारपरत.innerHTML = '';
    this._सम्बन्धाः = [];
    this._तारस्रोत = null;
    this._तारबिन्दवः = [];
    this._सक्रिय_रेखा = null;

    if (दत्तः.canvas) {
      if (दत्तः.canvas.width) कैनवास.style.minWidth = `${दत्तः.canvas.width}px`;
      if (दत्तः.canvas.height) कैनवास.style.minHeight = `${दत्तः.canvas.height}px`;
      this._ज़ूमस्तर = दत्तः.canvas.zoom || 1;
      this._ज़ूमकरो(1);
    }
    if (दत्तः.metadata && दत्तः.metadata.name) {
      const शीर्षनाम = this.querySelector('.योजना-नाम');
      if (शीर्षनाम) शीर्षनाम.textContent = `${दत्तः.metadata.name}.ped`;
    }

    const घटक_मानचित्रम् = new Map();
    for (const वस्तु of (दत्तः.objects || [])) {
      const विवरणम् = this._कैनवासSVG[वस्तु.type];
      if (!विवरणम्) continue;
      const घटकम् = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      घटकम्.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      घटकम्.setAttribute('width', विवरणम्.चौड़ाई);
      घटकम्.setAttribute('height', विवरणम्.ऊँचाई);
      घटकम्.setAttribute('viewBox', `0 0 ${विवरणम्.चौड़ाई} ${विवरणम्.ऊँचाई}`);
      घटकम्.innerHTML = विवरणम्.svg;
      घटकम्.style.position = 'absolute';
      घटकम्.style.left = `${वस्तु.x}px`;
      घटकम्.style.top = `${वस्तु.y}px`;
      घटकम्.style.cursor = 'move';
      घटकम्.classList.add('कैनवास-घटकम्');
      घटकम्.dataset.type = वस्तु.type;
      घटकम्.dataset.id = वस्तु.id || this._नवीन_परिचयः(वस्तु.type);
      if (वस्तु.rotation) {
        घटकम्.dataset.rotation = String(वस्तु.rotation);
        घटकम्.style.transformOrigin = `${विवरणम्.चौड़ाई / 2}px ${विवरणम्.ऊँचाई / 2}px`;
        घटकम्.style.transform = `rotate(${वस्तु.rotation}deg)`;
      }
      if (वस्तु.properties && वस्तु.properties.voltage !== undefined) {
        घटकम्.dataset.voltage = String(वस्तु.properties.voltage);
        const पा = घटकम्.querySelector('.विभव-पाठः');
        if (पा) पा.textContent = `${वस्तु.properties.voltage}V`;
      }
      if (वस्तु.properties?.protocolMode) घटकम्.dataset.protocolMode = वस्तु.properties.protocolMode;
      if (वस्तु.properties?.protocolCode) घटकम्.dataset.protocolCode = वस्तु.properties.protocolCode;
      घटकम्.addEventListener('contextmenu', (घटना) => {
        घटना.preventDefault();
        घटना.stopPropagation();
        this.querySelectorAll('.कैनवास-घटकम्').forEach(el => el.classList.remove('चयनित'));
        this.querySelectorAll('#wire-layer .चयनित-तार').forEach(l => l.classList.remove('चयनित-तार'));
        घटकम्.classList.add('चयनित');
        this._सन्दर्भ_सूचि_दिखाओ(घटकम्, घटना.clientX, घटना.clientY);
      });
      this._makeDraggableOnCanvas(घटकम्);
      कैनवास.appendChild(घटकम्);
      घटक_मानचित्रम्.set(घटकम्.dataset.id, घटकम्);
    }

    for (const तार of (दत्तः.wires || [])) {
      const रेखा = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      रेखा.setAttribute('points', (तार.points || []).map(p => `${p[0]},${p[1]}`).join(' '));
      रेखा.setAttribute('fill', 'none');
      रेखा.setAttribute('stroke', '#000000');
      रेखा.setAttribute('stroke-width', '2.5');
      रेखा.setAttribute('stroke-linecap', 'round');
      रेखा.setAttribute('stroke-linejoin', 'round');
      रेखा.dataset.id = तार.id || this._नवीन_परिचयः('wire');
      this._तार_घटना_योजनम्(रेखा, तारपरत);
      तारपरत.appendChild(रेखा);
      const स्रोतघ = तार.from ? घटक_मानचित्रम्.get(तार.from.objectId) || null : null;
      const लक्ष्यघ = तार.to ? घटक_मानचित्रम्.get(तार.to.objectId) || null : null;
      this._सम्बन्धाः.push({
        स्रोतघटकम्: स्रोतघ,
        स्रोतपिन्: तार.from ? तार.from.pin : null,
        लक्ष्यघटकम्: लक्ष्यघ,
        लक्ष्यपिन्: तार.to ? तार.to.pin : null,
        मध्यबिन्दवः: [],
        रेखा
      });
      for (const नाम of (तार.labels || [])) {
        this._तार_नाम_जोड़ो(तारपरत, रेखा, नाम.text, नाम.x, नाम.y + 6);
        const अन्तिम = रेखा._नामपट्टिकाः[रेखा._नामपट्टिकाः.length - 1];
        if (अन्तिम && नाम.id) अन्तिम.dataset.id = नाम.id;
      }
    }
    this._सोल्डर_अद्यतन(तारपरत);
    if (दत्तः.firmware && typeof दत्तः.firmware === 'object') {
      const संहिता_क्षेत्रम् = this.querySelector('#c-code-editor');
      const असम्_हेक्स_चयनम् = this.querySelector('#asm-hex-mode-select');
      const असम्_हेक्स_सम्पादकः = this.querySelector('#asm-hex-editor');
      const षोडशाङ्क_क्षेत्रम् = this.querySelector('#hex-viewer-output');
      if (संहिता_क्षेत्रम् && typeof दत्तः.firmware.c === 'string') {
        संहिता_क्षेत्रम्.value = दत्तः.firmware.c;
        this._संहिता_दृश्य_अद्यतनम्();
      }
      if (असम्_हेक्स_सम्पादकः && typeof दत्तः.firmware.asm === 'string') {
        if (असम्_हेक्स_चयनम्) असम्_हेक्स_चयनम्.value = 'asm';
        असम्_हेक्स_सम्पादकः.value = दत्तः.firmware.asm;
        असम्_हेक्स_सम्पादकः.dispatchEvent(new Event('input'));
      }
      if (षोडशाङ्क_क्षेत्रम् && typeof दत्तः.firmware.hex === 'string') {
        षोडशाङ्क_क्षेत्रम्.value = दत्तः.firmware.hex;
      }
      const षोडशाङ्कः = (दत्तः.firmware.hex || '').trim();
      if (षोडशाङ्कः) {
        const सञ्चिका_नाम = (दत्तः.metadata && दत्तः.metadata.name) ? `${दत्तः.metadata.name}.hex` : 'firmware.hex';
        const सूचना = this.querySelector('#firmware-info');
        if (सूचना) सूचना.textContent = `${सञ्चिका_नाम} (${षोडशाङ्कः.length} bytes)`;
        const अभिलेखः = this.querySelector('#debug-log');
        if (अभिलेखः) अभिलेखः.textContent += `\nLoaded ${सञ्चिका_नाम} (${षोडशाङ्कः.length} bytes) from .ped.`;
        this._हेक्स_भारणम्(षोडशाङ्कः);
      }
    }
    this._परिवर्तन_अङ्कनम्();
    return true;
  }

  _उदाहरण_भारणम्(नाम) {
    const उदाहरणानि = {
      led_blink: {
        format: 'ped',
        version: '1.0',
        metadata: { name: 'led_blink', author: 'PivotVLSI', description: 'LED Blink on D13 (PB5)' },
        canvas: { width: 920, height: 740, zoom: 1 },
        objects: [
          { id: 'uno1', type: 'wokwi-arduino-uno', x: 60, y: 260, rotation: 0 },
          { id: 'led1', type: 'wokwi-led', x: 580, y: 100, rotation: 0 },
          { id: 'gnd1', type: 'wokwi-gnd', x: 680, y: 140, rotation: 0 },
          { id: 'vcc_3v3', type: 'wokwi-vcc', x: 70, y: 580, rotation: 0, properties: { voltage: '3.3' } },
          { id: 'vcc_uno', type: 'wokwi-vcc', x: 310, y: 580, rotation: 0, properties: { voltage: '5' } },
          { id: 'gnd_uno', type: 'wokwi-gnd', x: 210, y: 640, rotation: 0 }
        ],
        wires: [
          { id: 'w1', from: { objectId: 'uno1', pin: 'D13' }, to: { objectId: 'led1', pin: 'A' }, points: [[610, 260], [610, 220], [590, 220], [590, 170]] },
          { id: 'w2', from: { objectId: 'led1', pin: 'K' }, to: { objectId: 'gnd1', pin: 'GND' }, points: [[610, 170], [610, 200], [700, 200], [700, 140]] },
          { id: 'w_vin', from: { objectId: 'vcc_uno', pin: '+' }, to: { objectId: 'uno1', pin: 'VIN' }, points: [[330, 580], [330, 520]] },
          { id: 'w_5v', from: { objectId: 'uno1', pin: '5V' }, to: { objectId: 'vcc_uno', pin: '+' }, points: [[210, 520], [210, 550], [330, 550]] },
          { id: 'w_3v3', from: { objectId: 'vcc_3v3', pin: '+' }, to: { objectId: 'uno1', pin: '3.3V' }, points: [[90, 580], [90, 550], [170, 550], [170, 520]] },
          { id: 'w_3v3_neg', from: { objectId: 'vcc_3v3', pin: '-' }, to: { objectId: 'gnd_uno', pin: 'GND' }, points: [[90, 640], [230, 640]] },
          { id: 'w_gnd', from: { objectId: 'gnd_uno', pin: 'GND' }, to: { objectId: 'uno1', pin: 'GND' }, points: [[230, 640], [230, 560], [250, 560], [250, 520]] },
          { id: 'w_gnd2', from: { objectId: 'uno1', pin: 'GND' }, to: { objectId: 'gnd_uno', pin: 'GND' }, points: [[290, 520], [290, 560], [250, 560]] },
          { id: 'w_gnd_top', from: { objectId: 'uno1', pin: 'GND' }, to: { objectId: 'gnd1', pin: 'GND' }, points: [[650, 260], [650, 200], [700, 200]] },
          { id: 'w_vneg', from: { objectId: 'vcc_uno', pin: '-' }, to: { objectId: 'gnd_uno', pin: 'GND' }, points: [[330, 640], [230, 640]] }
        ],
        firmware: {
          c: [
            '/* LED Blink on D13 (PB5) — ATmega328P / Arduino Uno */',
            '#include <avr/io.h>',
            '#include <stdint.h>',
            '',
            'int main(void) {',
            '    DDRB |= (1 << PB5);',
            '    while (1) {',
            '        PORTB ^= (1 << PB5);',
            '        for (volatile uint16_t i = 0; i < 65000; i++) { }',
            '    }',
            '}'
          ].join('\n'),
          asm: [
            '; LED Blink on D13 (PB5)',
            'start:',
            '    SBI DDRB, 5',
            '    LDI R16, 0x20',
            'loop:',
            '    IN  R17, PORTB',
            '    EOR R17, R16',
            '    OUT PORTB, R17',
            '    LDI R18, 0xFF',
            'd1: LDI R19, 0xFF',
            'd2: DEC R19',
            '    BRNE d2',
            '    DEC R18',
            '    BRNE d1',
            '    RJMP loop'
          ].join('\n'),
          hex: [
            ':10000000259A00E215B1102715B92FEF3FEF3A9569',
            ':08001000F1F72A95D9F7F6CFAC',
            ':00000001FF'
          ].join('\n')
        }
      },
      button_led: {
        format: 'ped',
        version: '1.0',
        metadata: { name: 'button_led', author: 'PivotVLSI', description: 'Push Button on D2 controls LED on D13' },
        canvas: { width: 920, height: 760, zoom: 1 },
        objects: [
          { id: 'uno1', type: 'wokwi-arduino-uno', x: 60, y: 280, rotation: 0 },
          { id: 'btn1', type: 'wokwi-pushbutton', x: 150, y: 140, rotation: 0 },
          { id: 'vcc1', type: 'wokwi-vcc', x: 260, y: 120, rotation: 0, properties: { voltage: '5' } },
          { id: 'led1', type: 'wokwi-led', x: 580, y: 120, rotation: 0 },
          { id: 'gnd1', type: 'wokwi-gnd', x: 680, y: 160, rotation: 0 },
          { id: 'vcc_3v3', type: 'wokwi-vcc', x: 70, y: 600, rotation: 0, properties: { voltage: '3.3' } },
          { id: 'vcc_uno', type: 'wokwi-vcc', x: 310, y: 600, rotation: 0, properties: { voltage: '5' } },
          { id: 'gnd_uno', type: 'wokwi-gnd', x: 210, y: 660, rotation: 0 }
        ],
        wires: [
          { id: 'w1', from: { objectId: 'vcc1', pin: '+' }, to: { objectId: 'btn1', pin: '1' }, points: [[280, 120], [280, 100], [170, 100], [170, 140]] },
          { id: 'w2', from: { objectId: 'btn1', pin: '2' }, to: { objectId: 'uno1', pin: 'D2' }, points: [[170, 200], [170, 280]] },
          { id: 'w3', from: { objectId: 'uno1', pin: 'D13' }, to: { objectId: 'led1', pin: 'A' }, points: [[610, 280], [610, 240], [590, 240], [590, 190]] },
          { id: 'w4', from: { objectId: 'led1', pin: 'K' }, to: { objectId: 'gnd1', pin: 'GND' }, points: [[610, 190], [610, 220], [700, 220], [700, 160]] },
          { id: 'w5', from: { objectId: 'vcc1', pin: '-' }, to: { objectId: 'gnd1', pin: 'GND' }, points: [[280, 180], [280, 220], [610, 220]] },
          { id: 'w_vin', from: { objectId: 'vcc_uno', pin: '+' }, to: { objectId: 'uno1', pin: 'VIN' }, points: [[330, 600], [330, 540]] },
          { id: 'w_5v', from: { objectId: 'uno1', pin: '5V' }, to: { objectId: 'vcc_uno', pin: '+' }, points: [[210, 540], [210, 570], [330, 570]] },
          { id: 'w_3v3', from: { objectId: 'vcc_3v3', pin: '+' }, to: { objectId: 'uno1', pin: '3.3V' }, points: [[90, 600], [90, 570], [170, 570], [170, 540]] },
          { id: 'w_3v3_neg', from: { objectId: 'vcc_3v3', pin: '-' }, to: { objectId: 'gnd_uno', pin: 'GND' }, points: [[90, 660], [230, 660]] },
          { id: 'w_gnd', from: { objectId: 'gnd_uno', pin: 'GND' }, to: { objectId: 'uno1', pin: 'GND' }, points: [[230, 660], [230, 580], [250, 580], [250, 540]] },
          { id: 'w_gnd2', from: { objectId: 'uno1', pin: 'GND' }, to: { objectId: 'gnd_uno', pin: 'GND' }, points: [[290, 540], [290, 580], [250, 580]] },
          { id: 'w_gnd_top', from: { objectId: 'uno1', pin: 'GND' }, to: { objectId: 'gnd1', pin: 'GND' }, points: [[650, 280], [650, 220], [700, 220]] },
          { id: 'w_vneg', from: { objectId: 'vcc_uno', pin: '-' }, to: { objectId: 'gnd_uno', pin: 'GND' }, points: [[330, 660], [230, 660]] }
        ],
        firmware: {
          c: [
            '/* Push Button (D2 / PD2) -> LED (D13 / PB5) */',
            '#include <avr/io.h>',
            '',
            'int main(void) {',
            '    DDRB |= (1 << PB5);   /* D13 output */',
            '    DDRD &= ~(1 << PD2);  /* D2 input */',
            '    while (1) {',
            '        if (PIND & (1 << PD2)) {',
            '            PORTB |= (1 << PB5);',
            '        } else {',
            '            PORTB &= ~(1 << PB5);',
            '        }',
            '    }',
            '}'
          ].join('\n'),
          asm: [
            '; Push Button (D2) -> LED (D13)',
            'start:',
            '    SBI  DDRB, 5',
            '    CBI  DDRD, 2',
            'loop:',
            '    SBIS PIND, 2',
            '    RJMP led_off',
            '    SBI  PORTB, 5',
            '    RJMP loop',
            'led_off:',
            '    CBI  PORTB, 5',
            '    RJMP loop'
          ].join('\n'),
          hex: [
            ':10000000259A52984A9B02C02D9AFCCF2D98FACF80',
            ':00000001FF'
          ].join('\n')
        }
      },
      seg8_counter: {
        format: 'ped',
        version: '1.0',
        metadata: { name: 'seg8_counter', author: 'PivotVLSI', description: '8-Segment LED 0-9 Counter with UART0 logging' },
        canvas: { width: 920, height: 820, zoom: 1 },
        objects: [
          { id: 'uno1', type: 'wokwi-arduino-uno', x: 60, y: 340, rotation: 0 },
          { id: 'seg1', type: 'wokwi-7segment', x: 340, y: 100, rotation: 0 },
          { id: 'gnd1', type: 'wokwi-gnd', x: 620, y: 180, rotation: 0 },
          { id: 'vcc_3v3', type: 'wokwi-vcc', x: 70, y: 660, rotation: 0, properties: { voltage: '3.3' } },
          { id: 'vcc_uno', type: 'wokwi-vcc', x: 310, y: 660, rotation: 0, properties: { voltage: '5' } },
          { id: 'gnd_uno', type: 'wokwi-gnd', x: 210, y: 720, rotation: 0 }
        ],
        wires: [
          { id: 'w1', from: { objectId: 'uno1', pin: 'RX/D0' }, to: { objectId: 'seg1', pin: 'A' }, points: [[90, 340], [90, 40], [480, 40], [480, 100]] },
          { id: 'w2', from: { objectId: 'uno1', pin: 'TX/D1' }, to: { objectId: 'seg1', pin: 'B' }, points: [[130, 340], [130, 20], [520, 20], [520, 100]] },
          { id: 'w3', from: { objectId: 'uno1', pin: 'D2' }, to: { objectId: 'seg1', pin: 'C' }, points: [[170, 340], [170, 280], [480, 280], [480, 240]] },
          { id: 'w4', from: { objectId: 'uno1', pin: 'D3~' }, to: { objectId: 'seg1', pin: 'D' }, points: [[210, 340], [210, 300], [400, 300], [400, 240]] },
          { id: 'w5', from: { objectId: 'uno1', pin: 'D4' }, to: { objectId: 'seg1', pin: 'E' }, points: [[250, 340], [250, 320], [360, 320], [360, 240]] },
          { id: 'w6', from: { objectId: 'uno1', pin: 'D5~' }, to: { objectId: 'seg1', pin: 'F' }, points: [[290, 340], [290, 60], [400, 60], [400, 100]] },
          { id: 'w7', from: { objectId: 'uno1', pin: 'D6~' }, to: { objectId: 'seg1', pin: 'G' }, points: [[330, 340], [330, 80], [360, 80], [360, 100]] },
          { id: 'w8', from: { objectId: 'uno1', pin: 'D7' }, to: { objectId: 'seg1', pin: 'DP' }, points: [[370, 340], [370, 260], [520, 260], [520, 240]] },
          { id: 'w9', from: { objectId: 'seg1', pin: 'COM' }, to: { objectId: 'gnd1', pin: 'GND' }, points: [[440, 100], [440, 60], [640, 60], [640, 180]] },
          { id: 'w10', from: { objectId: 'seg1', pin: 'COM2' }, to: { objectId: 'gnd1', pin: 'GND' }, points: [[440, 240], [440, 330], [640, 330], [640, 180]] },
          { id: 'w_vin', from: { objectId: 'vcc_uno', pin: '+' }, to: { objectId: 'uno1', pin: 'VIN' }, points: [[330, 660], [330, 600]] },
          { id: 'w_5v', from: { objectId: 'uno1', pin: '5V' }, to: { objectId: 'vcc_uno', pin: '+' }, points: [[210, 600], [210, 630], [330, 630]] },
          { id: 'w_3v3', from: { objectId: 'vcc_3v3', pin: '+' }, to: { objectId: 'uno1', pin: '3.3V' }, points: [[90, 660], [90, 630], [170, 630], [170, 600]] },
          { id: 'w_3v3_neg', from: { objectId: 'vcc_3v3', pin: '-' }, to: { objectId: 'gnd_uno', pin: 'GND' }, points: [[90, 720], [230, 720]] },
          { id: 'w_gnd', from: { objectId: 'gnd_uno', pin: 'GND' }, to: { objectId: 'uno1', pin: 'GND' }, points: [[230, 720], [230, 640], [250, 640], [250, 600]] },
          { id: 'w_gnd2', from: { objectId: 'uno1', pin: 'GND' }, to: { objectId: 'gnd_uno', pin: 'GND' }, points: [[290, 600], [290, 640], [250, 640]] },
          { id: 'w_gnd_top', from: { objectId: 'uno1', pin: 'GND' }, to: { objectId: 'gnd1', pin: 'GND' }, points: [[650, 340], [650, 330], [640, 330]] },
          { id: 'w_vneg', from: { objectId: 'vcc_uno', pin: '-' }, to: { objectId: 'gnd_uno', pin: 'GND' }, points: [[330, 720], [230, 720]] }
        ],
        firmware: {
          c: [
            '/*',
            ' * 8-Segment LED Display 0-9 Counter (ATmega328P / Arduino Uno)',
            ' * Wiring: D0..D6 -> A..G, D7 -> DP, COM/COM2 -> GND',
            ' */',
            '#include <avr/io.h>',
            '#include <stdint.h>',
            '',
            'static const uint8_t SEG_DIGITS[10] = {',
            '    0x3F, 0x06, 0x5B, 0x4F, 0x66,',
            '    0x6D, 0x7D, 0x07, 0x7F, 0x6F',
            '};',
            '',
            'volatile uint8_t  current_digit = 0;',
            'volatile uint16_t step_count    = 0;',
            '',
            'static void uart_init(void) {',
            '    UBRR0H = 0;',
            '    UBRR0L = 103;',
            '    UCSR0B = (1 << TXEN0) | (1 << RXEN0);',
            '    UCSR0C = (1 << UCSZ01) | (1 << UCSZ00);',
            '}',
            '',
            'static void uart_tx(char c) {',
            '    while (!(UCSR0A & (1 << UDRE0))) { }',
            '    UDR0 = (uint8_t)c;',
            '}',
            '',
            'static void uart_print_digit(uint8_t d) {',
            '    const char *prefix = "Digit: ";',
            '    while (*prefix) { uart_tx(*prefix++); }',
            '    uart_tx((char)(\'0\' + d));',
            '    uart_tx(\'\\n\');',
            '}',
            '',
            'static void delay_loop(void) {',
            '    for (volatile uint32_t t = 0; t < 60000; t++) {',
            '        __asm__ volatile ("nop");',
            '    }',
            '}',
            '',
            'int main(void) {',
            '    DDRD = 0xFF;',
            '    DDRB |= (1 << PB5);',
            '    uart_init();',
            '    while (1) {',
            '        uint8_t d = current_digit;',
            '        PORTD = SEG_DIGITS[d] | ((d & 1) ? 0x80 : 0x00);',
            '        PORTB ^= (1 << PB5);',
            '        uart_print_digit(d);',
            '        step_count++;',
            '        current_digit = (d + 1) % 10;',
            '        delay_loop();',
            '    }',
            '}'
          ].join('\n'),
          asm: [
            '; 8-Segment 0-9 Counter (ATmega328P) — summary; full avr-objdump listing in examples/seg8_counter/seg8_counter.asm',
            'main:',
            '    LDI  R24, 0xFF',
            '    OUT  DDRD, R24      ; D0..D7 output (A..G + DP)',
            '    SBI  DDRB, 5        ; D13 heartbeat LED output',
            '    ; UART0 9600 baud @ 16 MHz',
            '    LDI  R24, 103',
            '    STS  UBRR0L, R24',
            '    LDI  R24, 0x18      ; TXEN0 | RXEN0',
            '    STS  UCSR0B, R24',
            'loop:',
            '    ; Output SEG_DIGITS[current_digit] to PORTD, toggle PB5, log UART0',
            '    RJMP loop'
          ].join('\n'),
          hex: [
            ':100000000C9434000C9451000C9451000C94510049',
            ':100010000C9451000C9451000C9451000C9451001C',
            ':100020000C9451000C9451000C9451000C9451000C',
            ':100030000C9451000C9451000C9451000C945100FC',
            ':100040000C9451000C9451000C9451000C945100EC',
            ':100050000C9451000C9451000C9451000C945100DC',
            ':100060000C9451000C94510011241FBECFEFD8E026',
            ':10007000DEBFCDBF11E0A0E0B1E0ECEDF1E002C0E9',
            ':1000800005900D92A231B107D9F721E0A2E1B1E0CC',
            ':1000900001C01D92A531B207E1F70E945A000C94ED',
            ':1000A000EC000C9400009091C00095FFFCCF809371',
            ':1000B000C6000895CF93DF9300D000D0CDB7DEB750',
            ':1000C0008FEF8AB9259A1092C50087E68093C40005',
            ':1000D00088E18093C10086E08093C20020E2D22EA6',
            ':1000E0003AE0E32EF12CC09014010C2D10E0F80141',
            ':1000F000E050FF4F98013695322F222737952795EC',
            ':100100008081822B8BB985B18D2585B99AE0A92E86',
            ':1001100091E0B92EF50181915F01811132C080E338',
            ':100120008C0D0E9453008AE00E94530080911201BE',
            ':100130009091130101969093130180931201C801CD',
            ':100140000196B7010E94C4008093140119821A829B',
            ':100150001B821C8289819A81AB81BC8180369A4E38',
            ':10016000A105B10508F0BFCF000089819A81AB815C',
            ':10017000BC810196A11DB11D89839A83AB83BC8389',
            ':10018000E9CF0E945300C6CF97FB072E16F40094C8',
            ':1001900007D077FD09D00E94D80007FC05D03EF4B7',
            ':1001A000909581959F4F0895709561957F4F089523',
            ':1001B000AA1BBB1B51E107C0AA1FBB1FA617B7078D',
            ':1001C00010F0A61BB70B881F991F5A95A9F78095A9',
            ':0C01D0009095BC01CD010895F894FFCF7C',
            ':1001DC003F065B4F666D7D077F6F44696769743AB4',
            ':0201EC002000F1',
            ':00000001FF'
          ].join('\n')
        }
      }
    };
    const दत्तः = उदाहरणानि[नाम];
    if (!दत्तः) return false;
    return this._ped_आयातम्(दत्तः);
  }

  _परिपथ_परीक्षणम्() {
    const कैनवास = this.querySelector('#circuit-canvas');
    const तारपरत = this.querySelector('#wire-layer');
    const विवरणम् = [];
    let त्रुटयः = 0;
    const घटकानि = [...कैनवास.querySelectorAll('.कैनवास-घटकम्')];
    for (let i = 0; i < घटकानि.length; i++) {
      for (let j = i + 1; j < घटकानि.length; j++) {
        const अ = this._घटक_सीमा(घटकानि[i]), ब = this._घटक_सीमा(घटकानि[j]);
        if (अ.x < ब.x + ब.w + 50 && अ.x + अ.w + 50 > ब.x && अ.y < ब.y + ब.h + 50 && अ.y + अ.h + 50 > ब.y) {
          त्रुटयः++;
          विवरणम्.push({ code: 'DRC-001', severity: 'error', message: `DRC-001: Clearance < 50px between ${घटकानि[i].dataset.id} and ${घटकानि[j].dataset.id}` });
        }
      }
    }
    const ताराः = [...तारपरत.querySelectorAll('polyline:not(.तार-पूर्वावलोकन)')];
    for (const र of ताराः) {
      const बि = (र.getAttribute('points') || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(Number));
      for (let k = 1; k < बि.length; k++) {
        if (Math.abs(बि[k][0] - बि[k - 1][0]) > 1 && Math.abs(बि[k][1] - बि[k - 1][1]) > 1) {
          त्रुटयः++;
          विवरणम्.push({ code: 'DRC-002', severity: 'error', message: `DRC-002: Non-orthogonal segment on wire ${र.dataset.id || ''}` });
        }
      }
    }
    // Build & verify electrical netlist (परिपथ_जालकम् — GUI-ADR-025)
    const जाल_घटकानि = घटकानि.map((घ) => {
      const x = parseFloat(घ.style.left) || 0;
      const y = parseFloat(घ.style.top) || 0;
      const पिनः = [...घ.querySelectorAll('circle.पिन')].map((प) => ({
        name: प.dataset.pin,
        x: x + (parseFloat(प.getAttribute('cx')) || 0),
        y: y + (parseFloat(प.getAttribute('cy')) || 0)
      }));
      return {
        id: घ.dataset.id,
        type: घ.dataset.type,
        voltage: घ.dataset.voltage !== undefined ? Number(घ.dataset.voltage) : 5,
        pressed: घ.classList.contains('दबाया-गया'),
        pins: पिनः
      };
    });
    const जाल_ताराः = ताराः.map((र) => ({
      id: र.dataset.wireId || र.dataset.id || '',
      label: र.dataset.label || '',
      labels: (र._नामपट्टिकाः || []).map(ग => ग.dataset.label).filter(Boolean),
      points: (र.getAttribute('points') || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(Number))
    }));
    const जाल_फलम् = परिपथ_जालकम्.मूल्याङ्कनम्({
      घटकानि: जाल_घटकानि,
      ताराः: जाल_ताराः,
      पिन_स्थितिः: this._पिन_अवस्था || {}
    });
    const जाल_संख्या = जाल_फलम्.जाल_संख्या || 0;
    const लघुपथः = जाल_फलम्.लघुपथः || 0;
    const नियम_त्रुटयः = जाल_फलम्.नियम_त्रुटयः || [];
    const नियम_चेतावन्यः = जाल_फलम्.नियम_चेतावन्यः || [];
    त्रुटयः += नियम_त्रुटयः.length;
    const चेतावन्यः = नियम_चेतावन्यः.length;
    विवरणम्.push(...नियम_त्रुटयः, ...नियम_चेतावन्यः);
    this._परिपथ_अद्यतनम्();
    const अभिलेखः = this.querySelector('#debug-log');
    if (अभिलेखः) {
      अभिलेखः.textContent += `\nCheck ERC/DRC: ${त्रुटयः} error(s), ${चेतावन्यः} warning(s) (${घटकानि.length} objects, ${ताराः.length} wires, ${जाल_संख्या} nets).`;
      for (const व of विवरणम्) अभिलेखः.textContent += `\n  [${व.severity.toUpperCase()}] ${व.message}`;
    }
    this._जाँच_पूर्णम् = (त्रुटयः === 0);
    this._सिमुलेटर_नियन्त्रण_अद्यतनम्();
    return {
      त्रुटयः,
      चेतावन्यः,
      जाल_संख्या,
      लघुपथः,
      विवरणम्,
      सन्देशः: त्रुटयः === 0 && चेतावन्यः === 0
        ? `Check: 0 errors (${घटकानि.length} objects, ${ताराः.length} wires, ${जाल_संख्या} nets)`
        : `Check: ${त्रुटयः} error(s), ${चेतावन्यः} warning(s) (${जाल_संख्या} nets)`
    };
  }

  _नवीन_परिचयः(प्रकारः) {
    if (!this._परिचय_गणना) this._परिचय_गणना = {};
    const उपसर्गः = {
      'wokwi-arduino-uno': 'uno',
      'wokwi-led': 'led',
      'wokwi-7segment': 'seg',
      'wokwi-pushbutton': 'btn',
      'wokwi-vcc': 'vcc',
      'wokwi-gnd': 'gnd',
      'wire': 'w',
      'label': 'lbl'
    }[प्रकारः] || 'obj';
    this._परिचय_गणना[उपसर्गः] = (this._परिचय_गणना[उपसर्गः] || 0) + 1;
    return `${उपसर्गः}${this._परिचय_गणना[उपसर्गः]}`;
  }

  _ped_निर्माणम्(विवरणम् = {}) {
    const कैनवास = this.querySelector('#circuit-canvas');
    const तारपरत = this.querySelector('#wire-layer');
    const वस्तुनि = [...कैनवास.querySelectorAll('.कैनवास-घटकम्')].map(घ => {
      if (!घ.dataset.id) घ.dataset.id = this._नवीन_परिचयः(घ.dataset.type);
      const गुणाः = {};
      if (घ.dataset.voltage !== undefined) गुणाः.voltage = घ.dataset.voltage;
      if (घ.dataset.protocolMode) गुणाः.protocolMode = घ.dataset.protocolMode;
      if (घ.dataset.protocolCode) गुणाः.protocolCode = घ.dataset.protocolCode;
      return {
        id: घ.dataset.id,
        type: घ.dataset.type,
        x: parseInt(घ.style.left, 10) || 0,
        y: parseInt(घ.style.top, 10) || 0,
        width: parseFloat(घ.getAttribute('width')) || 0,
        height: parseFloat(घ.getAttribute('height')) || 0,
        rotation: parseInt(घ.dataset.rotation, 10) || 0,
        properties: गुणाः
      };
    });
    const ताराः = [...तारपरत.querySelectorAll('polyline:not(.तार-पूर्वावलोकन)')].map(र => {
      if (!र.dataset.id) र.dataset.id = this._नवीन_परिचयः('wire');
      const सम्बन्धः = this._सम्बन्धाः.find(त => त.रेखा === र);
      const बिन्दवः = (र.getAttribute('points') || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(Number));
      const नामानि = (र._नामपट्टिकाः || []).map(ग => {
        if (!ग.dataset.id) ग.dataset.id = this._नवीन_परिचयः('label');
        return {
          id: ग.dataset.id,
          text: ग.dataset.label || '',
          x: parseFloat(ग.dataset.lx) || 0,
          y: parseFloat(ग.dataset.ly) || 0
        };
      });
      return {
        id: र.dataset.id,
        from: सम्बन्धः && सम्बन्धः.स्रोतघटकम् ? { objectId: सम्बन्धः.स्रोतघटकम्.dataset.id, pin: सम्बन्धः.स्रोतपिन् } : null,
        to: सम्बन्धः && सम्बन्धः.लक्ष्यघटकम् ? { objectId: सम्बन्धः.लक्ष्यघटकम्.dataset.id, pin: सम्बन्धः.लक्ष्यपिन् } : null,
        points: बिन्दवः,
        labels: नामानि
      };
    });
    const बिन्दवः_सोल्डर = [...तारपरत.querySelectorAll('circle.सोल्डर-बिन्दुः')].map(ब => ({
      x: parseFloat(ब.getAttribute('cx')) || 0,
      y: parseFloat(ब.getAttribute('cy')) || 0
    }));
    return {
      format: 'ped',
      version: '1.0',
      metadata: {
        name: विवरणम्.name || 'circuit',
        author: विवरणम्.author || '',
        description: विवरणम्.description || '',
        savedAt: new Date().toISOString()
      },
      canvas: {
        width: Math.max(2400, parseInt(कैनवास.style.minWidth, 10) || कैनवास.offsetWidth || 2400),
        height: Math.max(1600, parseInt(कैनवास.style.minHeight, 10) || कैनवास.offsetHeight || 1600),
        zoom: this._ज़ूमस्तर || 1
      },
      objects: वस्तुनि,
      wires: ताराः,
      solderDots: बिन्दवः_सोल्डर,
      firmware: {
        c: (this.querySelector('#c-code-editor')?.value || ''),
        asm: (this.querySelector('#asm-hex-editor')?.value || ''),
        hex: (this.querySelector('#hex-viewer-output')?.value || '')
      }
    };
  }

  _नाम_संवाद_खोलो(नामपट्टिका = null) {
    const संवाद = this.querySelector('#label-dialog');
    const निवेश = this.querySelector('#label-name-input');
    const शीर्ष = संवाद ? संवाद.querySelector('.गुण-संवाद-शीर्षम्') : null;
    if (!संवाद || !निवेश) return;
    this._सम्पादन_नामपट्टिका = नामपट्टिका;
    if (शीर्ष) शीर्ष.textContent = नामपट्टिका ? 'Edit Wire Label' : 'Create Wire Label';
    निवेश.value = नामपट्टिका ? (नामपट्टिका.dataset.label || '') : '';
    संवाद.hidden = false;
    निवेश.focus();
    निवेश.select();
  }

  _नाम_संवाद_बन्द() {
    const संवाद = this.querySelector('#label-dialog');
    if (संवाद) संवाद.hidden = true;
    this._सम्पादन_नामपट्टिका = null;
  }

  _नामपट्टिका_मोड_आरम्भ(कैनवास, नाम) {
    if (this._तारमोड) this._तारमोडबन्द(कैनवास);
    if (this._हटाओमोड) this._हटाओमोडबन्द(कैनवास);
    this._नामपट्टिका_मोड = true;
    this._लम्बित_नाम = नाम;
    कैनवास.classList.add('नामपट्टिका-सक्रिय');
    let पू = कैनवास.querySelector('.नामपट्टिका-पूर्वावलोकन');
    if (!पू) {
      पू = document.createElement('div');
      पू.className = 'नामपट्टिका-पूर्वावलोकन';
      कैनवास.appendChild(पू);
    }
    पू.innerHTML = `<span class="नाम-अक्षरः">A</span><span class="नाम-पाठः"></span>`;
    पू.querySelector('.नाम-पाठः').textContent = नाम;
    पू.style.left = '80px';
    पू.style.top = '80px';
    this._स्थिति_विधि_अद्यतन();
  }

  _नामपट्टिका_मोड_बन्द(कैनवास) {
    this._नामपट्टिका_मोड = false;
    this._लम्बित_नाम = '';
    if (कैनवास) {
      कैनवास.classList.remove('नामपट्टिका-सक्रिय');
      const पू = कैनवास.querySelector('.नामपट्टिका-पूर्वावलोकन');
      if (पू) पू.remove();
    }
    this._स्थिति_विधि_अद्यतन();
  }

  _निकटतम_तारः(तारपरत, x, y, सहनम् = 12) {
    let सर्वोत्तम = null;
    let न्यूनतम = सहनम्;
    तारपरत.querySelectorAll('polyline:not(.तार-पूर्वावलोकन)').forEach(त => {
      const बिन्दवः = (त.getAttribute('points') || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(Number));
      for (let j = 1; j < बिन्दवः.length; j++) {
        const [x1, y1] = बिन्दवः[j - 1], [x2, y2] = बिन्दवः[j];
        let दूरी = Infinity;
        if (Math.abs(y1 - y2) <= 2) {
          const cx = Math.max(Math.min(x1, x2), Math.min(x, Math.max(x1, x2)));
          दूरी = Math.hypot(x - cx, y - y1);
        } else if (Math.abs(x1 - x2) <= 2) {
          const cy = Math.max(Math.min(y1, y2), Math.min(y, Math.max(y1, y2)));
          दूरी = Math.hypot(x - x1, y - cy);
        }
        if (दूरी <= न्यूनतम) {
          न्यूनतम = दूरी;
          सर्वोत्तम = त;
        }
      }
    });
    return सर्वोत्तम;
  }

  _तार_नाम_जोड़ो(तारपरत, रेखा, नाम, x, y) {
    const समूह = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    समूह.setAttribute('class', 'तार-नामपट्टिका');
    समूह.dataset.label = नाम;
    समूह.dataset.lx = String(Math.round(x));
    समूह.dataset.ly = String(Math.round(y - 6));
    const पाठ = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    पाठ.setAttribute('x', समूह.dataset.lx);
    पाठ.setAttribute('y', समूह.dataset.ly);
    पाठ.setAttribute('font-size', '11');
    पाठ.setAttribute('font-weight', 'bold');
    पाठ.setAttribute('fill', '#1565C0');
    पाठ.setAttribute('font-family', 'monospace');
    पाठ.textContent = नाम;
    समूह.appendChild(पाठ);
    समूह.addEventListener('dblclick', (घटना) => {
      घटना.stopPropagation();
      this._नाम_संवाद_खोलो(समूह);
    });
    तारपरत.appendChild(समूह);
    if (!रेखा._नामपट्टिकाः) रेखा._नामपट्टिकाः = [];
    रेखा._नामपट्टिकाः.push(समूह);
    this._सम्पर्क_रेखा_अद्यतन(तारपरत);
  }

  _सम्पर्क_रेखा_अद्यतन(तारपरत, नामानि = null) {
    if (!तारपरत) return;
    तारपरत.querySelectorAll('.सम्पर्क-रेखा').forEach(र => र.remove());
    if (!this._सम्पर्क_प्रकाशन || !नामानि || नामानि.size === 0) return;
    const समूहाः = new Map();
    तारपरत.querySelectorAll('.तार-नामपट्टिका').forEach(ग => {
      const नाम = ग.dataset.label || '';
      if (!नामानि.has(नाम)) return;
      if (!समूहाः.has(नाम)) समूहाः.set(नाम, []);
      समूहाः.get(नाम).push({ x: parseFloat(ग.dataset.lx) || 0, y: (parseFloat(ग.dataset.ly) || 0) + 6 });
    });
    for (const [नाम, बिन्दवः] of समूहाः.entries()) {
      if (बिन्दवः.length < 2) continue;
      for (let i = 1; i < बिन्दवः.length; i++) {
        const रेखा = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        रेखा.setAttribute('class', 'सम्पर्क-रेखा सम्पर्क-सक्रिय');
        रेखा.dataset.label = नाम;
        रेखा.setAttribute('x1', बिन्दवः[i - 1].x);
        रेखा.setAttribute('y1', बिन्दवः[i - 1].y);
        रेखा.setAttribute('x2', बिन्दवः[i].x);
        रेखा.setAttribute('y2', बिन्दवः[i].y);
        तारपरत.appendChild(रेखा);
      }
    }
  }

  _सम्पर्क_होवर_अद्यतन(तारपरत, x, y) {
    तारपरत.querySelectorAll('.सम्पर्क-सक्रिय').forEach(el => el.classList.remove('सम्पर्क-सक्रिय'));
    तारपरत.querySelectorAll('.सम्पर्क-रेखा').forEach(र => र.remove());
    if (!this._सम्पर्क_प्रकाशन) return;
    const तार = this._निकटतम_तारः(तारपरत, x, y, 12);
    if (!तार) return;
    तार.classList.add('सम्पर्क-सक्रिय');
    const नामानि = new Set((तार._नामपट्टिकाः || []).map(ग => ग.dataset.label));
    if (नामानि.size === 0) return;
    तारपरत.querySelectorAll('polyline:not(.तार-पूर्वावलोकन)').forEach(अन्य => {
      if ((अन्य._नामपट्टिकाः || []).some(ग => नामानि.has(ग.dataset.label))) {
        अन्य.classList.add('सम्पर्क-सक्रिय');
      }
    });
    this._सम्पर्क_रेखा_अद्यतन(तारपरत, नामानि);
  }

  _तार_हटाओ(रेखा) {
    const तारपरत = this.querySelector('#wire-layer');
    if (रेखा._नामपट्टिकाः) {
      रेखा._नामपट्टिकाः.forEach(ग => ग.remove());
      रेखा._नामपट्टिकाः = [];
    }
    this._सम्बन्धाः = this._सम्बन्धाः.filter(त => त.रेखा !== रेखा);
    रेखा.remove();
    this._सम्पर्क_रेखा_अद्यतन(तारपरत);
  }

  _सन्दर्भ_सूचि_दिखाओ(घटकम्, x, y) {
    const सूचि = this.querySelector('#context-menu');
    const विवरण_बटन् = this.querySelector('#ctx-details-btn');
    if (!सूचि) return;
    this._सन्दर्भ_घटकम् = घटकम्;
    if (विवरण_बटन्) विवरण_बटन्.hidden = (घटकम्.dataset.type !== 'wokwi-vcc');
    सूचि.style.left = `${x}px`;
    सूचि.style.top = `${y}px`;
    सूचि.hidden = false;
  }

  _सन्दर्भ_सूचि_बन्द() {
    const सूचि = this.querySelector('#context-menu');
    if (सूचि) सूचि.hidden = true;
  }

  _गुण_संवाद_खोलो(घटकम्) {
    const संवाद = this.querySelector('#property-dialog');
    const निवेश = this.querySelector('#prop-voltage-input');
    if (!संवाद || !निवेश) return;
    this._संवाद_घटकम् = घटकम्;
    निवेश.value = घटकम्.dataset.voltage || '5';
    संवाद.hidden = false;
    निवेश.focus();
    निवेश.select();
  }

  _गुण_संवाद_बन्द() {
    const संवाद = this.querySelector('#property-dialog');
    if (संवाद) संवाद.hidden = true;
    this._संवाद_घटकम् = null;
  }

  _तार_घटना_योजनम्(रेखा, तारपरत) {
    रेखा.addEventListener('mousedown', (मघटना) => {
      if (this._तारमोड || this._हटाओमोड || this._नामपट्टिका_मोड) return;
      मघटना.stopPropagation();
      मघटना.preventDefault();
      if (मघटना.shiftKey) {
        रेखा.classList.toggle('चयनित-तार');
      } else {
        this.querySelectorAll('.कैनवास-घटकम्.चयनित').forEach(el => el.classList.remove('चयनित'));
        if (!रेखा.classList.contains('चयनित-तार')) {
          तारपरत.querySelectorAll('.चयनित-तार').forEach(l => l.classList.remove('चयनित-तार'));
          रेखा.classList.add('चयनित-तार');
        }
      }
      const प्रारम्भX = मघटना.clientX, प्रारम्भY = मघटना.clientY;
      const चयनित_ताराः = [...तारपरत.querySelectorAll('.चयनित-तार')].map(त => ({
        el: त,
        बिन्दवः: (त.getAttribute('points') || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(Number)),
        नामानि: (त._नामपट्टिकाः || []).map(ग => ({ ग, lx: parseFloat(ग.dataset.lx) || 0, ly: parseFloat(ग.dataset.ly) || 0 }))
      }));
      const चलनम् = (चघटना) => {
        const गुणक = this._ज़ूमस्तर || 1;
        const dx = (चघटना.clientX - प्रारम्भX) / गुणक;
        const dy = (चघटना.clientY - प्रारम्भY) / गुणक;
        for (const मदः of चयनित_ताराः) {
          मदः.el.setAttribute('points', मदः.बिन्दवः.map(([px, py]) => `${px + dx},${py + dy}`).join(' '));
          for (const न of मदः.नामानि) {
            const nx = Math.round(न.lx + dx), ny = Math.round(न.ly + dy);
            न.ग.dataset.lx = String(nx);
            न.ग.dataset.ly = String(ny);
            const पा = न.ग.querySelector('text');
            if (पा) { पा.setAttribute('x', nx); पा.setAttribute('y', ny); }
          }
        }
        this._सोल्डर_अद्यतन(तारपरत);
        this._सम्पर्क_रेखा_अद्यतन(तारपरत);
      };
      const समाप्तिः = () => {
        document.removeEventListener('mousemove', चलनम्);
        document.removeEventListener('mouseup', समाप्तिः);
      };
      document.addEventListener('mousemove', चलनम्);
      document.addEventListener('mouseup', समाप्तिः);
    });
    रेखा.addEventListener('click', (तघटना) => {
      if (this._तारमोड || this._नामपट्टिका_मोड) return;
      तघटना.stopPropagation();
      if (this._हटाओमोड) {
        this._तार_हटाओ(रेखा);
        this._सोल्डर_अद्यतन(तारपरत);
        return;
      }
      if (!तघटना.shiftKey) {
        this.querySelectorAll('.कैनवास-घटकम्.चयनित').forEach(el => el.classList.remove('चयनित'));
        तारपरत.querySelectorAll('.चयनित-तार').forEach(l => l.classList.remove('चयनित-तार'));
      }
      रेखा.classList.add('चयनित-तार');
    });
  }

  _स्थिति_विधि_अद्यतन() {
    const पट्टिका = this.querySelector('#status-mode');
    if (पट्टिका) {
      if (this._तारमोड) पट्टिका.textContent = 'Mode: Wire';
      else if (this._हटाओमोड) पट्टिका.textContent = 'Mode: Delete';
      else if (this._नामपट्टिका_मोड) पट्टिका.textContent = 'Mode: Label';
      else पट्टिका.textContent = 'Mode: Select';
    }
    const चयन_बटन् = this.querySelector('#select-btn');
    if (चयन_बटन्) चयन_बटन्.classList.toggle('सक्रिय-चयनम्', !this._तारमोड && !this._हटाओमोड && !this._नामपट्टिका_मोड);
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
      for (let j = 1; j < बिन्दवः.length; j++) {
        const [x1, y1] = बिन्दवः[j - 1], [x2, y2] = बिन्दवः[j];
        const क्षैतिज = Math.abs(y1 - y2) <= सहनम् && Math.abs(y - y1) <= सहनम् && x > Math.min(x1, x2) + सहनम् && x < Math.max(x1, x2) - सहनम्;
        const ऊर्ध्व = Math.abs(x1 - x2) <= सहनम् && Math.abs(x - x1) <= सहनम् && y > Math.min(y1, y2) + सहनम् && y < Math.max(y1, y2) - सहनम्;
        if (क्षैतिज || ऊर्ध्व) गणना += 2;
      }
    }
    return गणना;
  }

  _सोल्डर_अद्यतन(तारपरत) {
    तारपरत.querySelectorAll('.सोल्डर-बिन्दुः').forEach(ब => ब.remove());
    const तार_सूचि = this._सम्बन्धाः.map(त =>
      (त.रेखा.getAttribute('points') || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(Number))
    );
    if (this._सक्रिय_रेखा && this._तारबिन्दवः.length >= 2) {
      तार_सूचि.push(this._तारबिन्दवः.map(ब => [ब.x, ब.y]));
    }
    const सहनम् = 6;
    const मानचित्रम् = new Map();
    for (const बिन्दवः of तार_सूचि) {
      for (const [px, py] of बिन्दवः) {
        const कुञ्चिका = `${Math.round(px / 4) * 4},${Math.round(py / 4) * 4}`;
        if (!मानचित्रम्.has(कुञ्चिका)) मानचित्रम्.set(कुञ्चिका, { x: px, y: py, दिशाः: new Set() });
      }
    }
    for (const { x, y, दिशाः } of मानचित्रम्.values()) {
      for (const बिन्दवः of तार_सूचि) {
        for (let j = 1; j < बिन्दवः.length; j++) {
          const [x1, y1] = बिन्दवः[j - 1], [x2, y2] = बिन्दवः[j];
          const क्षैतिज = Math.abs(y1 - y2) <= सहनम् && Math.abs(y - y1) <= सहनम्;
          const ऊर्ध्व = Math.abs(x1 - x2) <= सहनम् && Math.abs(x - x1) <= सहनम्;
          if (क्षैतिज) {
            const minX = Math.min(x1, x2), maxX = Math.max(x1, x2);
            if (x >= minX - सहनम् && x <= maxX + सहनम्) {
              if (minX < x - सहनम्) दिशाः.add('वाम');
              if (maxX > x + सहनम्) दिशाः.add('दक्षिण');
            }
          } else if (ऊर्ध्व) {
            const minY = Math.min(y1, y2), maxY = Math.max(y1, y2);
            if (y >= minY - सहनम् && y <= maxY + सहनम्) {
              if (minY < y - सहनम्) दिशाः.add('उपरि');
              if (maxY > y + सहनम्) दिशाः.add('अधः');
            }
          }
        }
      }
      if (दिशाः.size === 3 && !this._घटक_समीप_परीक्षणम्(x, y, 20)) {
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
        (त.स्रोतपिन् === प.dataset.pin && त.स्रोतघटकम् && त.स्रोतघटकम्.contains(प)) ||
        (त.लक्ष्यपिन् === प.dataset.pin && त.लक्ष्यघटकम् && त.लक्ष्यघटकम्.contains(प))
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
    const pos = this._तारबिन्दवः.length
      ? this._तारबिन्दवः[this._तारबिन्दवः.length - 1]
      : (this._तारस्रोत.पिन ? this._पिनस्थानगणना(this._तारस्रोत.घटकम्, this._तारस्रोत.पिन) : this._तारस्रोत.बिन्दुः);
    const रेखा = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    रेखा.setAttribute('points', `${pos.x},${pos.y} ${pos.x},${pos.y}`);
    रेखा.setAttribute('fill', 'none');
    रेखा.classList.add('तार-पूर्वावलोकन');
    तारपरत.appendChild(रेखा);
    this._तारपूर्वावलोकन = रेखा;
  }

  _निकटतम_पिनः(कैनवास, x, y, त्रिज्या = 20, बहिष्कृतपिन = null) {
    let सर्वोत्तम = null;
    let न्यूनतम = त्रिज्या;
    कैनवास.querySelectorAll('.पिन').forEach((प) => {
      if (बहिष्कृतपिन && प === बहिष्कृतपिन) return;
      const घ = प.closest('.कैनवास-घटकम्');
      if (!घ) return;
      const स्थानम् = this._पिनस्थानगणना(घ, प);
      const दूरी = Math.hypot(स्थानम्.x - x, स्थानम्.y - y);
      if (दूरी <= न्यूनतम) {
        न्यूनतम = दूरी;
        सर्वोत्तम = प;
      }
    });
    return सर्वोत्तम;
  }

  _पृष्ठगमनम्(बिन्दवः, नया) {
    if (बिन्दवः.length < 2) return false;
    const अ = बिन्दवः[बिन्दवः.length - 2];
    const ब = बिन्दवः[बिन्दवः.length - 1];
    const dx1 = ब.x - अ.x, dy1 = ब.y - अ.y;
    const dx2 = नया.x - ब.x, dy2 = नया.y - ब.y;
    if (Math.abs(dy1) < 0.5 && Math.abs(dy2) < 0.5 && dx1 * dx2 < 0) return true;
    if (Math.abs(dx1) < 0.5 && Math.abs(dx2) < 0.5 && dy1 * dy2 < 0) return true;
    return false;
  }

  _पिन_बाह्य_बिन्दुः(घटकम्, पिन, दूरी = 20) {
    const pos = this._पिनस्थानगणना(घटकम्, पिन);
    const w = parseFloat(घटकम्.getAttribute('width')) || 0;
    const h = parseFloat(घटकम्.getAttribute('height')) || 0;
    const cx = parseFloat(पिन.getAttribute('cx')) || 0;
    const cy = parseFloat(पिन.getAttribute('cy')) || 0;
    let nx = 0, ny = 0;
    if (cy <= 2) ny = -1;
    else if (cy >= h - 2) ny = 1;
    else if (cx <= 2) nx = -1;
    else if (cx >= w - 2) nx = 1;
    else ny = -1;
    const कोण = ((parseInt(घटकम्.dataset.rotation, 10) || 0) * Math.PI) / 180;
    const cos = Math.cos(कोण), sin = Math.sin(कोण);
    const rnx = Math.round(nx * cos - ny * sin);
    const rny = Math.round(nx * sin + ny * cos);
    return { x: Math.round(pos.x + rnx * दूरी), y: Math.round(pos.y + rny * दूरी) };
  }

  _घटक_सीमा(घ, कोणम् = null, x = null, y = null) {
    const कोण = (((कोणम् !== null ? कोणम् : (parseInt(घ.dataset.rotation, 10) || 0)) % 360) + 360) % 360;
    const bx = x !== null ? x : (parseInt(घ.style.left, 10) || 0);
    const by = y !== null ? y : (parseInt(घ.style.top, 10) || 0);
    const bw = parseFloat(घ.getAttribute('width')) || 0;
    const bh = parseFloat(घ.getAttribute('height')) || 0;
    if (कोण === 90 || कोण === 270) {
      return { x: bx + (bw - bh) / 2, y: by + (bh - bw) / 2, w: bh, h: bw };
    }
    return { x: bx, y: by, w: bw, h: bh };
  }

  _घटक_समीप_परीक्षणम्(x, y, दूरी = 20) {
    const कैनवास = this.querySelector('#circuit-canvas');
    if (!कैनवास) return false;
    for (const घ of कैनवास.querySelectorAll('.कैनवास-घटकम्')) {
      const { x: ox, y: oy, w: ow, h: oh } = this._घटक_सीमा(घ);
      if (x > ox - दूरी + 1 && x < ox + ow + दूरी - 1 && y > oy - दूरी + 1 && y < oy + oh + दूरी - 1) {
        return true;
      }
    }
    return false;
  }

  _अतिव्यापन_परीक्षणम्(x, y, w, h, बहिष्कृत = []) {
    const दूरी = 50;
    const कैनवास = this.querySelector('#circuit-canvas');
    if (!कैनवास) return false;
    for (const अन्य of कैनवास.querySelectorAll('.कैनवास-घटकम्')) {
      if (बहिष्कृत.includes(अन्य)) continue;
      const { x: ox, y: oy, w: ow, h: oh } = this._घटक_सीमा(अन्य);
      if (x < ox + ow + दूरी && x + w + दूरी > ox && y < oy + oh + दूरी && y + h + दूरी > oy) {
        return true;
      }
    }
    return false;
  }

  _सुरक्षित_स्थानम्(x, y, w, h) {
    if (!this._अतिव्यापन_परीक्षणम्(x, y, w, h)) return { x, y };
    for (let चरण = 1; चरण <= 60; चरण++) {
      const अन्तर = चरण * 20;
      const विकल्प = [
        { x: x + अन्तर, y },
        { x, y: y + अन्तर },
        { x: Math.max(40, x - अन्तर), y },
        { x, y: Math.max(40, y - अन्तर) },
        { x: x + अन्तर, y: y + अन्तर }
      ];
      for (const वि of विकल्प) {
        if (!this._अतिव्यापन_परीक्षणम्(वि.x, वि.y, w, h)) return वि;
      }
    }
    return { x, y };
  }

  _कैनवास_विस्तारः(x, y) {
    const कैनवास = this.querySelector('#circuit-canvas');
    if (!कैनवास) return;
    const मार्जिन = 200;
    const वर्तमानW = Math.max(2400, parseInt(कैनवास.style.minWidth, 10) || कैनवास.offsetWidth || 2400);
    const वर्तमानH = Math.max(1600, parseInt(कैनवास.style.minHeight, 10) || कैनवास.offsetHeight || 1600);
    if (x + मार्जिन > वर्तमानW) {
      कैनवास.style.minWidth = `${Math.ceil((x + 400) / 20) * 20}px`;
    }
    if (y + मार्जिन > वर्तमानH) {
      कैनवास.style.minHeight = `${Math.ceil((y + 400) / 20) * 20}px`;
    }
  }

  _लम्बवत्_बिन्दुः(पूर्व, लक्ष्य) {
    const अर्धजाल = (मानम्) => Math.round(मानम् / 10) * 10;
    if (Math.abs(लक्ष्य.x - पूर्व.x) >= Math.abs(लक्ष्य.y - पूर्व.y)) {
      return { x: अर्धजाल(लक्ष्य.x), y: पूर्व.y };
    }
    return { x: पूर्व.x, y: अर्धजाल(लक्ष्य.y) };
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

  _तारअपडेट(परिवर्तित = null) {
    const तारपरत = this.querySelector('#wire-layer');
    this._सम्बन्धाः.forEach(त => {
      if (!त.स्रोतघटकम् || !त.लक्ष्यघटकम्) return;
      if (परिवर्तित && !परिवर्तित.includes(त.स्रोतघटकम्) && !परिवर्तित.includes(त.लक्ष्यघटकम्)) return;
      const स्रोतपिन = त.स्रोतघटकम्.querySelector(`.पिन[data-pin="${त.स्रोतपिन्}"]`);
      const लक्ष्यपिन = त.लक्ष्यघटकम्.querySelector(`.पिन[data-pin="${त.लक्ष्यपिन्}"]`);
      if (!स्रोतपिन || !लक्ष्यपिन) return;
      const स = this._पिनस्थानगणना(त.स्रोतघटकम्, स्रोतपिन);
      const सबाह्य = this._पिन_बाह्य_बिन्दुः(त.स्रोतघटकम्, स्रोतपिन, 20);
      const लबाह्य = this._पिन_बाह्य_बिन्दुः(त.लक्ष्यघटकम्, लक्ष्यपिन, 20);
      const ल = this._पिनस्थानगणना(त.लक्ष्यघटकम्, लक्ष्यपिन);
      const सर्वे = [स, सबाह्य];
      if (Math.abs(सबाह्य.x - लबाह्य.x) > 0.5 && Math.abs(सबाह्य.y - लबाह्य.y) > 0.5) {
        सर्वे.push({ x: लबाह्य.x, y: सबाह्य.y });
      }
      if (Math.hypot(सबाह्य.x - लबाह्य.x, सबाह्य.y - लबाह्य.y) > 0.5) {
        सर्वे.push(लबाह्य);
      }
      सर्वे.push(ल);
      त.रेखा.setAttribute('points', सर्वे.map(ब => `${ब.x},${ब.y}`).join(' '));
    });
    if (तारपरत) this._सोल्डर_अद्यतन(तारपरत);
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
    const मूलX = parseInt(चयनित.style.left, 10) || 0;
    const मूलY = parseInt(चयनित.style.top, 10) || 0;
    const सीमा = this._घटक_सीमा(चयनित, नया, मूलX, मूलY);
    if (सीमा.x < 40 || सीमा.y < 40 || this._अतिव्यापन_परीक्षणम्(सीमा.x, सीमा.y, सीमा.w, सीमा.h, [चयनित])) {
      let सुरक्षित = null;
      const न्यूनतमX = Math.max(40, Math.ceil((40 - (चौ - ऊँ) / 2) / 20) * 20);
      const न्यूनतमY = Math.max(40, Math.ceil((40 - (ऊँ - चौ) / 2) / 20) * 20);
      const आधारX = Math.max(न्यूनतमX, Math.round(मूलX / 20) * 20);
      const आधारY = Math.max(न्यूनतमY, Math.round(मूलY / 20) * 20);
      for (let चरण = 0; चरण <= 60 && !सुरक्षित; चरण++) {
        const अन्तर = चरण * 20;
        const विकल्प = [
          { x: आधारX + अन्तर, y: आधारY },
          { x: आधारX, y: आधारY + अन्तर },
          { x: Math.max(न्यूनतमX, आधारX - अन्तर), y: आधारY },
          { x: आधारX, y: Math.max(न्यूनतमY, आधारY - अन्तर) },
          { x: आधारX + अन्तर, y: आधारY + अन्तर }
        ];
        for (const वि of विकल्प) {
          const स = this._घटक_सीमा(चयनित, नया, वि.x, वि.y);
          if (स.x >= 40 && स.y >= 40 && !this._अतिव्यापन_परीक्षणम्(स.x, स.y, स.w, स.h, [चयनित])) {
            सुरक्षित = { x: वि.x, y: वि.y, सीमा: स };
            break;
          }
        }
      }
      if (सुरक्षित) {
        चयनित.style.left = `${सुरक्षित.x}px`;
        चयनित.style.top = `${सुरक्षित.y}px`;
        this._कैनवास_विस्तारः(सुरक्षित.सीमा.x + सुरक्षित.सीमा.w, सुरक्षित.सीमा.y + सुरक्षित.सीमा.h);
      }
    }
    this._तारअपडेट([चयनित]);
  }

  async _सङ्कलन_आह्वानम्(संहिता, लक्ष्यम् = 'atmega328p') {
    const एपीआई = this._सङ्कलन_एपीआई_यूआरएल || window.सङ्कलन_एपीआई_यूआरएल || '';
    if (!एपीआई) throw new Error('Compiler API URL not configured');
    const प्रतिक्रिया = await fetch(`${एपीआई}/compile`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ code: संहिता, target: लक्ष्यम् })
    });
    return await प्रतिक्रिया.json();
  }

  _सङ्कलन_त्रुटि_प्रदर्शनम्(त्रुटयः) {
    const सम्पादकः = this.querySelector('#c-code-editor');
    if (!सम्पादकः) return;
    सम्पादकः.classList.toggle('सङ्कलन-त्रुटि', त्रुटयः.length > 0);
    const पूर्व = this.querySelector('.सङ्कलन-त्रुटि-सूचिः');
    if (पूर्व) पूर्व.remove();
    if (त्रुटयः.length === 0) return;
    const सूचिः = document.createElement('div');
    सूचिः.className = 'सङ्कलन-त्रुटि-सूचिः';
    सूचिः.style.cssText = 'color:#ff4444;font-size:12px;padding:4px 8px;max-height:100px;overflow-y:auto;background:#1a0000;border-top:1px solid #ff4444';
    for (const त of त्रुटयः) {
      const पङ्क्तिः = document.createElement('div');
      पङ्क्तिः.textContent = `Line ${त.line}: ${त.message}`;
      सूचिः.appendChild(पङ्क्तिः);
    }
    सम्पादकः.parentNode.insertBefore(सूचिः, सम्पादकः.nextSibling);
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

  _सिमुलेटर_नियन्त्रण_अद्यतनम्() {
    const भारितम् = Boolean(this._फर्मवेयर_भारितम्);
    const जाँच = Boolean(this._जाँच_पूर्णम्);
    const वर्तमानः = this._सिम_स्थिति || 'idle';
    if (!भारितम्) this._सिम_स्थिति_स्थापनम्('idle');
    else if (!जाँच && वर्तमानः !== 'running') this._सिम_स्थिति_स्थापनम्('check');
    else if (जाँच && (वर्तमानः === 'idle' || वर्तमानः === 'check')) this._सिम_स्थिति_स्थापनम्('stopped');
    for (const चयनकः of ['.आरम्भ-बटन्', '.एकपद-बटन्', '.पुनःस्थापन-बटन्', '#speed-select', '#bp-add-btn', '#watch-add-btn']) {
      const तत्व = this.querySelector(चयनकः);
      if (!तत्व) continue;
      तत्व.disabled = !भारितम्;
      तत्व.classList.toggle('जाँच-अपेक्षितम्', भारितम् && !जाँच);
    }
  }

  _सिम_स्थिति_स्थापनम्(अवस्था, विशेष_पाठः = '') {
    this._सिम_स्थिति = अवस्था;
    const चिप् = this.querySelector('#sim-status-chip');
    if (!चिप्) return;
    const लेबलानि = {
      idle: 'No firmware',
      check: 'Check required',
      stopped: 'Ready',
      running: 'Running',
      paused: 'Paused',
      break: 'Breakpoint'
    };
    चिप्.dataset.state = अवस्था;
    const पाठः = चिप्.querySelector('.सिम-स्थिति-पाठः');
    if (पाठः) पाठः.textContent = विशेष_पाठः || लेबलानि[अवस्था] || अवस्था;
  }

  _दोष_मापक_अद्यतनम्(स = {}) {
    const स्थापय = (परिचयः, मानम्) => { const त = this.querySelector(परिचयः); if (त) त.textContent = मानम्; };
    const षोडश_रूपम् = (व, अ) => '0x' + (व || 0).toString(16).toUpperCase().padStart(अ, '0');
    const स्रेग = स.sreg || 0;
    स्थापय('#dbg-pc', षोडश_रूपम्((स.pc || 0) * 2, 4)); // byte address, matches avr-objdump listing
    स्थापय('#dbg-sp', षोडश_रूपम्(स.sp, 4));
    स्थापय('#dbg-sreg', ['I', 'T', 'H', 'S', 'V', 'N', 'Z', 'C'].map((ध, इ) => ((स्रेग >> (7 - इ)) & 1) ? ध : '-').join(''));
    const चक्राः = Number(स.cycles) || 0;
    this._अन्तिम_चक्राः = चक्राः;
    const घड़ी_हर्ट्ज = Number(स.clockHz) || this._घड़ी_हर्ट्ज || 16e6;
    स्थापय('#dbg-cycles', चक्राः.toLocaleString('en-US'));
    स्थापय('#dbg-time', `${(चक्राः / (घड़ी_हर्ट्ज / 1000)).toFixed(3)} ms`);
  }

  _पिन_जाल_अद्यतनम्(पिनाः = {}) {
    const दृश्यम् = this.querySelector('#debug-gpio');
    if (!दृश्यम्) return;
    const पोर्ट_नाम = (अ) => (अ < 8 ? `PD${अ}` : `PB${अ - 8}`);
    दृश्यम्.innerHTML = Array.from({ length: 14 }, (_, अ) => {
      const स्तरः = पिनाः[`D${अ}`] || 'LOW';
      const वर्गः = स्तरः === 'HIGH' ? 'उच्च' : 'निम्न';
      return `<div class="पिन-कोषः ${वर्गः}" role="listitem" title="D${अ} (${पोर्ट_नाम(अ)}): ${स्तरः}"><i class="पिन-सूचक ${वर्गः}"></i><span class="पिन-नाम">D${अ}</span><span class="पिन-पोर्ट">${पोर्ट_नाम(अ)}</span><span class="पिन-मानम्">${स्तरः === 'HIGH' ? '1' : '0'}</span></div>`;
    }).join('');
  }

  _जाँच_आवश्यक_मार्गदर्शनम्() {
    if (this._जाँच_पूर्णम्) return true;
    const परिपथ_पटल_बटन् = this.querySelector('.पटल-बटन्[data-tab="circuit"]');
    if (परिपथ_पटल_बटन्) परिपथ_पटल_बटन्.click();
    const टोस्ट = this.querySelector('#erc-toast');
    if (टोस्ट) {
      टोस्ट.textContent = 'Check required (0 errors) before running simulator.';
      टोस्ट.className = 'सूचना-पट्टिका चेतावनी';
      टोस्ट.hidden = false;
      clearTimeout(this._टोस्ट_समय);
      this._टोस्ट_समय = setTimeout(() => { टोस्ट.hidden = true; }, 10000);
    }
    return false;
  }

  _परिवर्तन_अङ्कनम्() {
    this._जाँच_पूर्णम् = false;
    this._सिमुलेटर_नियन्त्रण_अद्यतनम्();
  }

  _संहिता_दृश्य_अद्यतनम्() {
    const संहिता_दृश्य = this.querySelector('#debug-script-view');
    if (!संहिता_दृश्य) return;
    const cTxt = (this.querySelector('#c-code-editor')?.value || '').trim();
    const aTxt = (this.querySelector('#asm-hex-editor')?.value || '').trim();
    const hTxt = (this.querySelector('#hex-viewer-output')?.value || '').trim();
    const पाठः = cTxt || aTxt || hTxt || '// Load or type Embedded C code in the Firmware tab.';
    const सुरक्षित = (स) => स.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const विरामः = this._पङ्क्ति_विरामबिन्दवः || new Set();
    संहिता_दृश्य.innerHTML = पाठः.split('\n').map((प, अ) => {
      const क्र = अ + 1;
      const सक्रिय = विरामः.has(क्र) ? ' विराम-सक्रिय' : '';
      return `<div class="संहिता-पङ्क्तिः${सक्रिय}" data-line="${क्र}"><span class="पङ्क्ति-संख्या" title="Toggle breakpoint on line ${क्र}">${क्र}</span><span class="पङ्क्ति-पाठः">${सुरक्षित(प)}</span></div>`;
    }).join('');
    this._निगरानी_विकल्प_अद्यतनम्(cTxt);
    this._प्रतीक_सारणी = this._प्रतीक_विश्लेषणम्(aTxt);
  }

  // Parse avr-objdump style labels ("000000b4 <main>:") into a word-address -> name symbol table
  _प्रतीक_विश्लेषणम्(असम्_पाठः = '') {
    const सारणी = [];
    const रेग = /^([0-9a-fA-F]{4,8})\s+<([^>+]+)>:\s*$/gm;
    let म;
    while ((म = रेग.exec(असम्_पाठः)) !== null) {
      const नाम = म[2].trim();
      if (नाम.startsWith('.')) continue;
      सारणी.push({ पता: parseInt(म[1], 16) >> 1, नाम });
    }
    return सारणी.sort((क, ख) => क.पता - ख.पता);
  }

  _प्रतीक_नाम(शब्द_पता, सटीक = false) {
    const सारणी = this._प्रतीक_सारणी || [];
    let उत्तमम् = null;
    for (const प्र of सारणी) {
      if (प्र.पता === शब्द_पता) return प्र.नाम;
      if (प्र.पता < शब्द_पता) उत्तमम् = प्र; else break;
    }
    if (सटीक || !उत्तमम्) return null;
    return उत्तमम्.नाम;
  }

  _आह्वान_स्तम्भ_अद्यतनम्(स्तम्भः = [], pc = 0) {
    const सूचिः = this.querySelector('#call-stack-list');
    const गहनता = this.querySelector('#call-stack-depth');
    if (!सूचिः) return;
    const षोडश = (श) => '0x' + ((श || 0) * 2).toString(16).toUpperCase().padStart(4, '0');
    const सुरक्षित = (स्त) => String(स्त).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const कार्य_नाम = (फ्रेम्, अ) => {
      if (फ्रेम्.isr) return this._प्रतीक_नाम(फ्रेम्.fn, true) || `ISR vector ${फ्रेम्.fn >> 1}`;
      return this._प्रतीक_नाम(फ्रेम्.fn, true) || (अ === 0 ? 'main' : `sub_${षोडश(फ्रेम्.fn)}`);
    };
    // Build frames innermost-first: each frame shows the function and where it is currently executing
    const फ्रेमाः = [];
    for (let अ = स्तम्भः.length - 1; अ >= 0; अ--) {
      const स्थानम् = अ === स्तम्भः.length - 1 ? pc : स्तम्भः[अ + 1].site;
      फ्रेमाः.push({ नाम: कार्य_नाम(स्तम्भः[अ], अ), स्थानम्, isr: स्तम्भः[अ].isr });
    }
    const मूल_स्थानम् = स्तम्भः.length ? स्तम्भः[0].site : pc;
    फ्रेमाः.push({ नाम: this._प्रतीक_नाम(मूल_स्थानम्) || '<reset / startup>', स्थानम्: मूल_स्थानम्, मूलम्: true });
    if (गहनता) गहनता.textContent = `depth ${स्तम्भः.length}`;
    सूचिः.innerHTML = फ्रेमाः.map((फ्र, अ) => {
      const वर्गाः = ['आह्वान-पङ्क्तिः', अ === 0 ? 'वर्तमान-फ्रेम्' : '', फ्र.isr ? 'अवरोध-फ्रेम्' : '', फ्र.मूलम् ? 'मूल-फ्रेम्' : ''].filter(Boolean).join(' ');
      const संकेतः = अ === 0 ? 'PC' : 'at';
      return `<div class="${वर्गाः}" role="listitem" title="#${अ} ${सुरक्षित(फ्र.नाम)} ${संकेतः} ${षोडश(फ्र.स्थानम्)}"><span class="आह्-क्रमः">${अ}</span><span class="आह्-नाम">${अ === 0 ? '▶ ' : ''}${सुरक्षित(फ्र.नाम)}${फ्र.isr ? ' <em>ISR</em>' : ''}</span><span class="आह्-पता">${संकेतः} ${षोडश(फ्र.स्थानम्)}</span></div>`;
    }).join('');
  }

  _निगरानी_विकल्प_अद्यतनम्(संहिता = '') {
    const चयनम् = this.querySelector('#watch-var-dropdown');
    if (!चयनम्) return;
    const ज्ञात_पता = {
      current_digit: { addr: 0x0114, dataType: 'uint8' },
      step_count: { addr: 0x0112, dataType: 'uint16' }
    };
    const चर_सूचिः = [];
    const दृष्टम् = new Set();
    const रेग = /\b(?:volatile\s+)?(uint8_t|uint16_t|int8_t|int16_t|int|char)\s+([A-Za-z_]\w*)\b/g;
    let म;
    let पता_अनुमान = 0x0100;
    while ((म = रेग.exec(संहिता || '')) !== null) {
      const प्रकार_शब्द = म[1], नाम = म[2];
      if (नाम === 'main' || दृष्टम्.has(नाम)) continue;
      दृष्टम्.add(नाम);
      const ज्ञात = ज्ञात_पता[नाम];
      const dataType = ज्ञात ? ज्ञात.dataType : (प्रकार_शब्द.includes('16') || प्रकार_शब्द === 'int' ? 'uint16' : 'uint8');
      const addr = ज्ञात ? ज्ञात.addr : पता_अनुमान;
      if (!ज्ञात) पता_अनुमान += dataType.includes('16') ? 2 : 1;
      चर_सूचिः.push({ name: नाम, addr, dataType });
    }
    this._निगरानी_चर_मानचित्रम् = new Map(चर_सूचिः.map(च => [च.name, च]));
    चयनम्.innerHTML = '<option value="">-- Select variable to watch --</option>' +
      चर_सूचिः.map(च => `<option value="${च.name}">${च.name} (${च.dataType})</option>`).join('');
    if (!चयनम्.dataset.bound) {
      चयनम्.dataset.bound = '1';
      चयनम्.addEventListener('change', () => {
        const नाम = चयनम्.value;
        if (!नाम || !this._कर्मकरः) return;
        const विवरण = this._निगरानी_चर_मानचित्रम्?.get(नाम);
        if (!विवरण) return;
        const फलकः = this.querySelector('#circuit-canvas .कैनवास-घटकम्[data-type="wokwi-arduino-uno"], #circuit-canvas .कैनवास-घटकम्[data-type="arduino-uno"]');
        const परिचयः = (फलकः && फलकः.dataset.id) || 'UNO_1';
        this._कर्मकरः.postMessage({
          type: 'ADD_WATCH',
          boardId: परिचयः,
          name: विवरण.name,
          addr: विवरण.addr,
          dataType: विवरण.dataType
        });
        चयनम्.value = '';
      });
    }
  }

  _हटाओघटक(घटकम्) {
    this._सम्बन्धाः = this._सम्बन्धाः.filter(त => {
      if (त.स्रोतघटकम् === घटकम् || त.लक्ष्यघटकम् === घटकम्) {
        if (त.रेखा._नामपट्टिकाः) {
          त.रेखा._नामपट्टिकाः.forEach(ग => ग.remove());
          त.रेखा._नामपट्टिकाः = [];
        }
        त.रेखा.remove();
        return false;
      }
      return true;
    });
    घटकम्.remove();
    this._सम्पर्क_रेखा_अद्यतन(this.querySelector('#wire-layer'));
    this._परिवर्तन_अङ्कनम्();
  }

  _makeDraggableOnCanvas(घटकम्) {
    let खींच = false, प्रारम्भX = 0, प्रारम्भY = 0, चयनित_सूचि = [];
    घटकम्.addEventListener('dblclick', (घटना) => {
      if (घटकम्.dataset.type === 'custom-protocol') {
        घटना.stopPropagation();
        this._प्रोटोकॉल_संवाद_खोलो(घटकम्);
      }
    });
    घटकम्.addEventListener('mousedown', (घटना) => {
      if (this._तारमोड || this._हटाओमोड) return;
      घटना.preventDefault();
      if (घटना.shiftKey) {
        घटकम्.classList.toggle('चयनित');
      } else {
        this.querySelectorAll('#wire-layer .चयनित-तार').forEach(l => l.classList.remove('चयनित-तार'));
        if (!घटकम्.classList.contains('चयनित')) {
          this.querySelectorAll('.कैनवास-घटकम्').forEach(el => el.classList.remove('चयनित'));
          घटकम्.classList.add('चयनित');
        }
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
      const dx = Math.round(((घटना.clientX - प्रारम्भX) / गुणक) / 20) * 20;
      const dy = Math.round(((घटना.clientY - प्रारम्भY) / गुणक) / 20) * 20;
      const चयनित_तत्त्वानि = चयनित_सूचि.map(म => म.el);
      const प्रस्तावित = चयनित_सूचि.map(मदः => ({
        मदः,
        nx: Math.max(40, Math.round((मदः.x + dx) / 20) * 20),
        ny: Math.max(40, Math.round((मदः.y + dy) / 20) * 20),
        w: parseFloat(मदः.el.getAttribute('width')) || 0,
        h: parseFloat(मदः.el.getAttribute('height')) || 0
      }));
      if (प्रस्तावित.some(प => this._अतिव्यापन_परीक्षणम्(प.nx, प.ny, प.w, प.h, चयनित_तत्त्वानि))) return;
      for (const प of प्रस्तावित) {
        प.मदः.el.style.left = `${प.nx}px`;
        प.मदः.el.style.top = `${प.ny}px`;
      }
      this._तारअपडेट(चयनित_तत्त्वानि);
    });
    document.addEventListener('mouseup', () => { खींच = false; });
  }

  _सिमुलेशन_आरम्भः() {
    this._पिन_अवस्था = {};
    try {
      this._कर्मकरः = new Worker(new URL('../sim/sim_worker.js', import.meta.url), { type: 'module' });
    } catch (_) {
      this._कर्मकरः = null;
      return;
    }

    const आरम्भ = this.querySelector('.आरम्भ-बटन्');
    const विराम = this.querySelector('.विराम-बटन्');
    const रोक = this.querySelector('.रोक-बटन्');
    const एकपद = this.querySelector('.एकपद-बटन्');
    const पुनःस्थापन = this.querySelector('.पुनःस्थापन-बटन्');
    const गति = this.querySelector('#speed-select');

    this._कर्मकरः.onmessage = (घटना) => {
      const स = घटना.data || {};
      if (स.type === 'HEX_LOADED') {
        const अभिलेखः = this.querySelector('#debug-log');
        if (स.ok) {
          if (अभिलेखः) अभिलेखः.textContent += `\n[${स.boardId}] Flash loaded (${स.byteCount} bytes).`;
        } else {
          if (अभिलेखः) अभिलेखः.textContent += `\n[${स.boardId}] HEX Error: ${स.error}`;
        }
      } else if (स.type === 'GPIO_CHANGE') {
        this._पिन_अवस्था[स.boardId] = स.pins || {};
        this._परिपथ_अद्यतनम्();
        this._तरङ्ग_अभिलेखनम्(स.cycles || 0, स.pins || {});
        const अभिलेखः = this.querySelector('#debug-log');
        if (अभिलेखः && स.pins && स.pins.D13) {
          const पङ्क्तयः = अभिलेखः.textContent.split('\n').slice(-20);
          पङ्क्तयः.push(`[${स.cycles} cyc] ${स.boardId} D13: ${स.pins.D13}`);
          अभिलेखः.textContent = पङ्क्तयः.join('\n');
        }
      } else if (स.type === 'STATE_UPDATE') {
        this._दोष_मापक_अद्यतनम्(स);
        if (Array.isArray(स.callStack)) this._आह्वान_स्तम्भ_अद्यतनम्(स.callStack, स.pc || 0);
        const रेज = this.querySelector('#debug-registers');
        if (रेज) {
          const स्रेग = स.sreg || 0;
          const ध्वजाः = ['I','T','H','S','V','N','Z','C'].map((अ, इ) => `${अ}:${(स्रेग >> (7 - इ)) & 1}`).join(' ');
          const pcHex = '0x' + (स.pc || 0).toString(16).padStart(4, '0').toUpperCase();
          const spHex = '0x' + (स.sp || 0).toString(16).padStart(4, '0').toUpperCase();
          const rLine1 = (स.regs || []).slice(0, 16).map((v, i) => `R${i}:${v.toString(16).padStart(2, '0')}`).join(' ');
          const rLine2 = (स.regs || []).slice(16, 32).map((v, i) => `R${i + 16}:${v.toString(16).padStart(2, '0')}`).join(' ');
          रेज.textContent = `PC: ${pcHex}  SP: ${spHex}  SREG: 0x${स्रेग.toString(16).padStart(2, '0')} (${ध्वजाः})  Cycles: ${स.cycles}\n${rLine1}\n${rLine2}`;
        }
        const पिन_दृश्य = this.querySelector('#debug-gpio');
        if (पिन_दृश्य && स.pins) this._पिन_जाल_अद्यतनम्(स.pins);
        const निगरानी_दृश्य = this.querySelector('#watch-list');
        if (निगरानी_दृश्य && Array.isArray(स.watches)) {
          const सुरक्षित = (स्त) => String(स्त).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          const पूर्व_मानानि = this._निगरानी_पूर्व_मानानि || {};
          const नव_मानानि = {};
          निगरानी_दृश्य.innerHTML = स.watches.length
            ? स.watches.map((व) => {
                const द्विबाइट = व.dataType.includes('16');
                const षोडश = '0x' + (व.value & (द्विबाइट ? 0xFFFF : 0xFF)).toString(16).toUpperCase().padStart(द्विबाइट ? 4 : 2, '0');
                const पता = '0x' + (व.addr || 0).toString(16).toUpperCase().padStart(4, '0');
                नव_मानानि[व.name] = व.value;
                const परिवर्तित = व.name in पूर्व_मानानि && पूर्व_मानानि[व.name] !== व.value ? ' परिवर्तित-मानम्' : '';
                return `<div class="निगरानी-पङ्क्तिः${परिवर्तित}" role="listitem" title="${सुरक्षित(व.name)} @ ${पता} (${व.dataType}) = ${व.value}"><span class="निग-नाम">${सुरक्षित(व.name)}</span><span class="निग-प्रकारः">${व.dataType}</span><span class="निग-पता">${पता}</span><span class="निग-मानम्">${व.value} <em>${षोडश}</em></span></div>`;
              }).join('')
            : '<div class="रिक्त-सन्देशः">No watch variables set.</div>';
          this._निगरानी_पूर्व_मानानि = नव_मानानि;
        }
      } else if (स.type === 'BREAKPOINT_HIT') {
        this._सिम_स्थिति_स्थापनम्('break', `Breakpoint @ 0x${(स.pc || 0).toString(16).padStart(4, '0').toUpperCase()}`);
        if (आरम्भ) { आरम्भ.hidden = false; आरम्भ.disabled = false; }
        if (विराम) { विराम.disabled = true; }
        if (रोक) { रोक.disabled = false; }
        const अभिलेखः = this.querySelector('#debug-log');
        if (अभिलेखः) अभिलेखः.textContent += `\n[${स.boardId}] Breakpoint hit at PC=0x${(स.pc || 0).toString(16).padStart(4, '0')}`;
      } else if (स.type === 'SERIAL_OUT') {
        const क्रम_क्षेत्र = this.querySelector('#serial-area');
        const क्रम_निर्गम = this.querySelector('#serial-output');
        if (क्रम_क्षेत्र && क्रम_क्षेत्र.style.display === 'none') क्रम_क्षेत्र.style.display = 'flex';
        if (क्रम_निर्गम) क्रम_निर्गम.textContent += (स.char || '');
      }
    };

    // Serial Monitor Send & Clear buttons (Phase 2)
    const क्रम_निवेश = this.querySelector('#serial-input');
    const क्रम_प्रेषण = this.querySelector('.क्रम-निवेश-पट्टी .छोटा-बटन्');
    const क्रम_स्वच्छ = this.querySelector('.क्रमदर्शक-क्रियाः .छोटा-बटन्[title="Clear"]');
    const नवपङ्क्ति = this.querySelector('#newline-select');
    if (क्रम_प्रेषण && क्रम_निवेश) {
      क्रम_प्रेषण.addEventListener('click', () => {
        if (!this._कर्मकरः) return;
        const अन्त = नवपङ्क्ति ? ({ lf: '\n', cr: '\r', crlf: '\r\n', none: '' }[नवपङ्क्ति.value] || '') : '\n';
        const फलकः = this.querySelector('#circuit-canvas .कैनवास-घटकम्[data-type="wokwi-arduino-uno"], #circuit-canvas .कैनवास-घटकम्[data-type="arduino-uno"]');
        const परिचयः = (फलकः && फलकः.dataset.id) || 'UNO_1';
        this._कर्मकरः.postMessage({ type: 'SERIAL_IN', boardId: परिचयः, text: (क्रम_निवेश.value || '') + अन्त });
        क्रम_निवेश.value = '';
      });
    }
    if (क्रम_स्वच्छ) {
      क्रम_स्वच्छ.addEventListener('click', () => {
        const क्रम_निर्गम = this.querySelector('#serial-output');
        if (क्रम_निर्गम) क्रम_निर्गम.textContent = '';
      });
    }

    // Push Button press/release interaction on canvas (Phase 2)
    const कैनवास_तत्त्व = this.querySelector('#circuit-canvas');
    if (कैनवास_तत्त्व) {
      कैनवास_तत्त्व.addEventListener('mousedown', (घटना) => {
        const बटन् = घटना.target.closest('.कैनवास-घटकम्[data-type="wokwi-pushbutton"], .कैनवास-घटकम्[data-type="push-button"]');
        if (बटन्) { बटन्.dataset.pressed = '1'; this._परिपथ_अद्यतनम्(); }
      });
      document.addEventListener('mouseup', () => {
        const दबाया = कैनवास_तत्त्व.querySelectorAll('.कैनवास-घटकम्[data-pressed="1"]');
        if (दबाया.length > 0) {
          दबाया.forEach(ब => delete ब.dataset.pressed);
          this._परिपथ_अद्यतनम्();
        }
      });
    }

    // Breakpoints UI (SIM-ADR-006)
    this._विराम_सूचिः = new Set();
    const bpInput = this.querySelector('#bp-pc-input');
    const bpAdd = this.querySelector('#bp-add-btn');
    const bpClear = this.querySelector('#bp-clear-btn');
    const bpList = this.querySelector('#bp-list');
    const bpअद्यतनम् = () => {
      if (!bpList) return;
      const pcसूचि = [...this._विराम_सूचिः].map(p => '0x' + p.toString(16).padStart(4, '0').toUpperCase());
      const पङ्क्तिसूचि = [...(this._पङ्क्ति_विरामबिन्दवः || [])].sort((a, b) => a - b).map(l => `main.c:${l}`);
      const कुल = [...pcसूचि, ...पङ्क्तिसूचि];
      bpList.textContent = कुल.length ? कुल.join(', ') : 'No breakpoints set.';
    };
    this._विराम_अद्यतनम् = bpअद्यतनम्;
    if (bpAdd && bpInput) {
      bpAdd.addEventListener('click', () => {
        if (!this._कर्मकरः || !this._जाँच_आवश्यक_मार्गदर्शनम्()) return;
        const pc = parseInt((bpInput.value || '').trim(), 16);
        if (Number.isNaN(pc) || pc < 0) return;
        const फलकः = this.querySelector('#circuit-canvas .कैनवास-घटकम्[data-type="wokwi-arduino-uno"], #circuit-canvas .कैनवास-घटकम्[data-type="arduino-uno"]');
        const परिचयः = (फलकः && फलकः.dataset.id) || 'UNO_1';
        this._विराम_सूचिः.add(pc);
        this._कर्मकरः.postMessage({ type: 'SET_BREAKPOINT', boardId: परिचयः, pc, enabled: true });
        bpअद्यतनम्();
      });
    }
    if (bpClear) {
      bpClear.addEventListener('click', () => {
        if (!this._कर्मकरः) return;
        const फलकः = this.querySelector('#circuit-canvas .कैनवास-घटकम्[data-type="wokwi-arduino-uno"], #circuit-canvas .कैनवास-घटकम्[data-type="arduino-uno"]');
        const परिचयः = (फलकः && फलकः.dataset.id) || 'UNO_1';
        for (const pc of this._विराम_सूचिः) {
          this._कर्मकरः.postMessage({ type: 'SET_BREAKPOINT', boardId: परिचयः, pc, enabled: false });
        }
        this._विराम_सूचिः.clear();
        if (this._पङ्क्ति_विरामबिन्दवः) this._पङ्क्ति_विरामबिन्दवः.clear();
        this.querySelectorAll('#debug-script-view .विराम-सक्रिय').forEach(el => el.classList.remove('विराम-सक्रिय'));
        bpअद्यतनम्();
      });
    }

    const निगरानी_नाम = this.querySelector('#watch-name-input');
    const निगरानी_पता = this.querySelector('#watch-addr-input');
    const निगरानी_प्रकार = this.querySelector('#watch-type-select');
    const निगरानी_योजय = this.querySelector('#watch-add-btn');
    const निगरानी_शोधय = this.querySelector('#watch-clear-btn');
    if (निगरानी_योजय && निगरानी_पता) {
      निगरानी_योजय.addEventListener('click', () => {
        if (!this._कर्मकरः || !this._जाँच_आवश्यक_मार्गदर्शनम्()) return;
        const पता = parseInt((निगरानी_पता.value || '').trim(), 16);
        if (Number.isNaN(पता) || पता < 0) return;
        const फलकः = this.querySelector('#circuit-canvas .कैनवास-घटकम्[data-type="wokwi-arduino-uno"], #circuit-canvas .कैनवास-घटकम्[data-type="arduino-uno"]');
        const परिचयः = (फलकः && फलकः.dataset.id) || 'UNO_1';
        this._कर्मकरः.postMessage({
          type: 'ADD_WATCH',
          boardId: परिचयः,
          name: (निगरानी_नाम?.value || '').trim() || `mem_0x${पता.toString(16)}`,
          addr: पता,
          dataType: निगरानी_प्रकार?.value || 'uint8'
        });
      });
    }
    if (निगरानी_शोधय) {
      निगरानी_शोधय.addEventListener('click', () => {
        if (!this._कर्मकरः) return;
        const फलकः = this.querySelector('#circuit-canvas .कैनवास-घटकम्[data-type="wokwi-arduino-uno"], #circuit-canvas .कैनवास-घटकम्[data-type="arduino-uno"]');
        const परिचयः = (फलकः && फलकः.dataset.id) || 'UNO_1';
        this._कर्मकरः.postMessage({ type: 'CLEAR_WATCH', boardId: परिचयः });
      });
    }

    if (आरम्भ) {
      आरम्भ.addEventListener('click', () => {
        if (!this._कर्मकरः || !this._जाँच_आवश्यक_मार्गदर्शनम्()) return;
        const मानम् = गति ? parseFloat(गति.value) || 1 : 1;
        this._कर्मकरः.postMessage({ type: 'START', speed: मानम् });
        this._सिम_स्थिति_स्थापनम्('running');
        आरम्भ.disabled = true;
        if (विराम) { विराम.hidden = false; विराम.disabled = false; }
        if (रोक) { रोक.hidden = false; रोक.disabled = false; }
      });
    }
    if (विराम) {
      विराम.addEventListener('click', () => {
        if (!this._कर्मकरः) return;
        this._कर्मकरः.postMessage({ type: 'PAUSE' });
        this._सिम_स्थिति_स्थापनम्('paused');
        विराम.disabled = true;
        if (आरम्भ) { आरम्भ.hidden = false; आरम्भ.disabled = false; }
      });
    }
    if (रोक) {
      रोक.addEventListener('click', () => {
        if (!this._कर्मकरः) return;
        this._कर्मकरः.postMessage({ type: 'RESET' });
        this._सिम_स्थिति_स्थापनम्('stopped');
        this._दोष_मापक_अद्यतनम्({ sp: 0x08FF });
        this._आह्वान_स्तम्भ_अद्यतनम्([], 0);
        this._पिन_जाल_अद्यतनम्({});
        रोक.disabled = true;
        if (विराम) { विराम.disabled = true; }
        if (आरम्भ) { आरम्भ.hidden = false; आरम्भ.disabled = false; }
        this._पिन_अवस्था = {};
        this._परिपथ_अद्यतनम्();
      });
    }
    if (एकपद) {
      एकपद.addEventListener('click', () => {
        if (!this._कर्मकरः || !this._जाँच_आवश्यक_मार्गदर्शनम्()) return;
        const फलकः = this.querySelector('#circuit-canvas .कैनवास-घटकम्[data-type="wokwi-arduino-uno"], #circuit-canvas .कैनवास-घटकम्[data-type="arduino-uno"]');
        const परिचयः = (फलकः && फलकः.dataset.id) || 'UNO_1';
        if (विराम) { विराम.disabled = true; }
        if (आरम्भ) { आरम्भ.hidden = false; आरम्भ.disabled = false; }
        this._कर्मकरः.postMessage({ type: 'STEP', boardId: परिचयः });
        this._सिम_स्थिति_स्थापनम्('paused', 'Paused (step)');
      });
    }
    if (पुनःस्थापन) {
      पुनःस्थापन.addEventListener('click', () => {
        if (!this._कर्मकरः || !this._जाँच_आवश्यक_मार्गदर्शनम्()) return;
        this._कर्मकरः.postMessage({ type: 'RESET' });
        this._सिम_स्थिति_स्थापनम्('stopped');
        this._दोष_मापक_अद्यतनम्({ sp: 0x08FF });
        this._आह्वान_स्तम्भ_अद्यतनम्([], 0);
        this._पिन_जाल_अद्यतनम्({});
        if (विराम) { विराम.disabled = true; }
        if (आरम्भ) { आरम्भ.hidden = false; आरम्भ.disabled = false; }
        this._पिन_अवस्था = {};
        this._परिपथ_अद्यतनम्();
      });
    }
    if (गति) {
      गति.addEventListener('change', () => {
        if (this._कर्मकरः) this._कर्मकरः.postMessage({ type: 'SET_SPEED', speed: parseFloat(गति.value) || 1 });
      });
    }

    // Editable MCU clock (MHz)
    this._घड़ी_हर्ट्ज = 16e6;
    const घड़ी_निवेशः = this.querySelector('#sim-clock-mhz');
    if (घड़ी_निवेशः) {
      const घड़ी_अद्यतनम् = () => {
        const मानम् = Math.min(32, Math.max(0.1, parseFloat(घड़ी_निवेशः.value) || 16));
        this._घड़ी_हर्ट्ज = Math.round(मानम् * 1e6);
        const पाठः = `${Number(मानम्.toFixed(2))} MHz`;
        const स्थिति_घड़ी = this.querySelector('#status-clock');
        if (स्थिति_घड़ी) स्थिति_घड़ी.textContent = पाठः;
        const तरङ्ग_घड़ी = this.querySelector('#wave-clock-label');
        if (तरङ्ग_घड़ी) तरङ्ग_घड़ी.textContent = पाठः;
        const समय_तत्त्व = this.querySelector('#dbg-time');
        if (समय_तत्त्व && typeof this._अन्तिम_चक्राः === 'number') {
          समय_तत्त्व.textContent = `${(this._अन्तिम_चक्राः / (this._घड़ी_हर्ट्ज / 1000)).toFixed(3)} ms`;
        }
        if (this._कर्मकरः) this._कर्मकरः.postMessage({ type: 'SET_CLOCK', clockHz: this._घड़ी_हर्ट्ज });
        this._तरङ्ग_चित्रणम्();
      };
      घड़ी_निवेशः.addEventListener('change', घड़ी_अद्यतनम्);
      घड़ी_निवेशः.addEventListener('input', घड़ी_अद्यतनम्);
    }

    this._तरङ्ग_प्रारम्भः();
  }

  // --- .pawfs Waveform Viewer ---
  _तरङ्ग_प्रारम्भः() {
    this._तरङ्ग_अभिलेखः = [];
    this._तरङ्ग_दृश्य_पिनाः = new Set(['D0', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12', 'D13']);
    this._तरङ्ग_ज़ूम = 1;
    const संकेत_पट्टी = this.querySelector('#wave-signal-bar');
    if (संकेत_पट्टी && !संकेत_पट्टी.children.length) {
      संकेत_पट्टी.innerHTML = Array.from({ length: 14 }, (_, अ) => {
        const पि = `D${अ}`;
        return `<label class="तरङ्ग-चिप् सक्रिय"><input type="checkbox" data-sig="${पि}" checked />${पि}</label>`;
      }).join('');
      संकेत_पट्टी.addEventListener('change', (घटना) => {
        const चेक = घटना.target.closest('input[data-sig]');
        if (!चेक) return;
        const पि = चेक.dataset.sig;
        if (चेक.checked) this._तरङ्ग_दृश्य_पिनाः.add(पि);
        else this._तरङ्ग_दृश्य_पिनाः.delete(पि);
        चेक.parentElement.classList.toggle('सक्रिय', चेक.checked);
        this._तरङ्ग_चित्रणम्();
      });
    }
    const योजय = (परिचयः, कार्य) => { const त = this.querySelector(परिचयः); if (त) त.addEventListener('click', कार्य); };
    योजय('#wave-zoom-in', () => { this._तरङ्ग_ज़ूम = Math.min(32, this._तरङ्ग_ज़ूम * 1.5); this._तरङ्ग_चित्रणम्(); });
    योजय('#wave-zoom-out', () => { this._तरङ्ग_ज़ूम = Math.max(0.25, this._तरङ्ग_ज़ूम / 1.5); this._तरङ्ग_चित्रणम्(); });
    योजय('#wave-zoom-fit', () => { this._तरङ्ग_ज़ूम = 1; this._तरङ्ग_चित्रणम्(); });
    योजय('#wave-clear-btn', () => { this._तरङ्ग_अभिलेखः = []; this._तरङ्ग_चित्रणम्(); });
    योजय('#wave-export-btn', () => this._pawfs_निर्यातः());
    const फ़ाइल_निवेशः = this.querySelector('#wave-file-input');
    योजय('#wave-import-btn', () => { if (फ़ाइल_निवेशः) फ़ाइल_निवेशः.click(); });
    if (फ़ाइल_निवेशः) {
      फ़ाइल_निवेशः.addEventListener('change', async () => {
        const सञ्चिका = फ़ाइल_निवेशः.files?.[0];
        if (!सञ्चिका) return;
        const पाठः = await सञ्चिका.text();
        this._pawfs_आयातः(पाठः);
        फ़ाइल_निवेशः.value = '';
      });
    }
    const कैनवास = this.querySelector('#wave-canvas');
    if (कैनवास) {
      कैनवास.addEventListener('mousemove', (घटना) => this._तरङ्ग_सूचक_अद्यतनम्(घटना));
    }
  }

  _तरङ्ग_अभिलेखनम्(चक्राः, पिनाः) {
    if (!this._तरङ्ग_अभिलेखः) this._तरङ्ग_अभिलेखः = [];
    const मानचित्रम् = {};
    for (let अ = 0; अ < 14; अ++) {
      const पि = `D${अ}`;
      मानचित्रम्[पि] = पिनाः[पि] === 'HIGH' ? 1 : 0;
    }
    const घड़ी = this._घड़ी_हर्ट्ज || 16e6;
    this._तरङ्ग_अभिलेखः.push({ cycle: Number(चक्राः) || 0, time_us: Number(((चक्राः || 0) / (घड़ी / 1e6)).toFixed(3)), pins: मानचित्रम् });
    if (this._तरङ्ग_अभिलेखः.length > 20000) this._तरङ्ग_अभिलेखः.splice(0, this._तरङ्ग_अभिलेखः.length - 20000);
    const गणकः = this.querySelector('#wave-sample-count');
    if (गणकः) गणकः.textContent = `${this._तरङ्ग_अभिलेखः.length} transitions`;
    const तरङ्ग_पटल = this.querySelector('#wave-tab-panel');
    if (तरङ्ग_पटल && !तरङ्ग_पटल.hidden) this._तरङ्ग_चित्रणम्();
  }

  _तरङ्ग_चित्रणम्() {
    const कैनवास = this.querySelector('#wave-canvas');
    const आवरणम् = this.querySelector('#wave-canvas-wrap');
    if (!कैनवास || !आवरणम्) return;
    const संकेतसूचिः = Array.from({ length: 14 }, (_, अ) => `D${अ}`).filter((पि) => this._तरङ्ग_दृश्य_पिनाः?.has(पि));
    const पंक्ति_ऊँचाई = 30;
    const शीर्ष_ऊँचाई = 28;
    const गटर_चौड़ाई = 88;
    const आधार_चौड़ाई = Math.max(760, (आवरणम्.clientWidth || 900) - 2);
    const कुल_चौड़ाई = Math.round(आधार_चौड़ाई * (this._तरङ्ग_ज़ूम || 1));
    const कुल_ऊँचाई = Math.max(180, शीर्ष_ऊँचाई + संकेतसूचिः.length * पंक्ति_ऊँचाई + 12);
    कैनवास.width = कुल_चौड़ाई;
    कैनवास.height = कुल_ऊँचाई;
    const स = कैनवास.getContext('2d');
    if (!स) return;

    स.fillStyle = '#0B1220';
    स.fillRect(0, 0, कुल_चौड़ाई, कुल_ऊँचाई);
    स.fillStyle = '#111A2E';
    स.fillRect(0, 0, गटर_चौड़ाई, कुल_ऊँचाई);
    स.fillRect(0, 0, कुल_चौड़ाई, शीर्ष_ऊँचाई);

    const अभिलेखः = this._तरङ्ग_अभिलेखः || [];
    const घड़ी = this._घड़ी_हर्ट्ज || 16e6;
    const गणकः = this.querySelector('#wave-sample-count');
    if (गणकः) गणकः.textContent = `${अभिलेखः.length} transitions`;

    const न्यूनतम_चक्र = अभिलेखः.length ? अभिलेखः[0].cycle : 0;
    const अधिकतम_चक्र = अभिलेखः.length > 1 ? Math.max(अभिलेखः[अभिलेखः.length - 1].cycle, न्यूनतम_चक्र + 1) : न्यूनतम_चक्र + 1000;
    const चित्र_चौड़ाई = कुल_चौड़ाई - गटर_चौड़ाई - 16;
    const x_मान = (चक्र) => गटर_चौड़ाई + ((चक्र - न्यूनतम_चक्र) / (अधिकतम_चक्र - न्यूनतम_चक्र)) * चित्र_चौड़ाई;

    स.strokeStyle = 'rgba(148,163,184,0.16)';
    स.fillStyle = '#94A3B8';
    स.font = '11px Consolas, monospace';
    const विभाजनम् = 8;
    for (let अ = 0; अ <= विभाजनम्; अ++) {
      const x = Math.round(गटर_चौड़ाई + (अ / विभाजनम्) * चित्र_चौड़ाई) + 0.5;
      स.beginPath(); स.moveTo(x, शीर्ष_ऊँचाई); स.lineTo(x, कुल_ऊँचाई); स.stroke();
      const चक्र = न्यूनतम_चक्र + (अ / विभाजनम्) * (अधिकतम_चक्र - न्यूनतम_चक्र);
      const समय_ms = चक्र / (घड़ी / 1000);
      const लेबल = समय_ms >= 1 ? `${समय_ms.toFixed(2)}ms` : `${(समय_ms * 1000).toFixed(0)}µs`;
      स.fillText(लेबल, x + 3, 18);
    }

    संकेतसूचिः.forEach((पि, क्रमः) => {
      const y0 = शीर्ष_ऊँचाई + क्रमः * पंक्ति_ऊँचाई;
      const yउच्च = y0 + 6;
      const yनिम्न = y0 + पंक्ति_ऊँचाई - 6;
      स.strokeStyle = 'rgba(148,163,184,0.12)';
      स.beginPath(); स.moveTo(0, y0 + पंक्ति_ऊँचाई); स.lineTo(कुल_चौड़ाई, y0 + पंक्ति_ऊँचाई); स.stroke();

      स.fillStyle = '#E2E8F0';
      स.font = 'bold 12px Consolas, monospace';
      स.fillText(पि, 12, y0 + 19);
      const पोर्ट = क्रमः < 8 ? `PD${क्रमः}` : `PB${क्रमः - 8}`;
      स.fillStyle = '#64748B';
      स.font = '10.5px Consolas, monospace';
      स.fillText(पोर्ट, 46, y0 + 19);

      if (!अभिलेखः.length) return;
      स.strokeStyle = पि === 'D13' ? '#22C55E' : '#00D4FF';
      स.lineWidth = 1.75;
      स.beginPath();
      let पूर्व_मान = अभिलेखः[0].pins[पि] ? 1 : 0;
      स.moveTo(गटर_चौड़ाई, पूर्व_मान ? yउच्च : yनिम्न);
      for (let अ = 1; अ < अभिलेखः.length; अ++) {
        const x = x_मान(अभिलेखः[अ].cycle);
        const नव_मान = अभिलेखः[अ].pins[पि] ? 1 : 0;
        स.lineTo(x, पूर्व_मान ? yउच्च : yनिम्न);
        if (नव_मान !== पूर्व_मान) {
          स.lineTo(x, नव_मान ? yउच्च : yनिम्न);
          पूर्व_मान = नव_मान;
        }
      }
      स.lineTo(गटर_चौड़ाई + चित्र_चौड़ाई, पूर्व_मान ? yउच्च : yनिम्न);
      स.stroke();
      स.lineWidth = 1;
    });

    if (!अभिलेखः.length) {
      स.fillStyle = '#94A3B8';
      स.font = '13px Segoe UI, sans-serif';
      स.fillText('No waveform transitions recorded yet. Start or Step the simulator, or click Import .pawfs.', गटर_चौड़ाई + 24, शीर्ष_ऊँचाई + 40);
    }
  }

  _तरङ्ग_सूचक_अद्यतनम्(घटना) {
    const कैनवास = this.querySelector('#wave-canvas');
    const सूचना = this.querySelector('#wave-cursor-info');
    const अभिलेखः = this._तरङ्ग_अभिलेखः || [];
    if (!कैनवास || !सूचना || !अभिलेखः.length) return;
    const आयत = कैनवास.getBoundingClientRect();
    const x = घटना.clientX - आयत.left;
    const गटर = 88;
    const चित्र_चौड़ाई = कैनवास.width - गटर - 16;
    if (x < गटर || चित्र_चौड़ाई <= 0) return;
    const अनुपात = Math.min(1, Math.max(0, (x - गटर) / चित्र_चौड़ाई));
    const न्यूनतम = अभिलेखः[0].cycle;
    const अधिकतम = Math.max(अभिलेखः[अभिलेखः.length - 1].cycle, न्यूनतम + 1);
    const लक्ष्य_चक्र = Math.round(न्यूनतम + अनुपात * (अधिकतम - न्यूनतम));
    let नमूना = अभिलेखः[0];
    for (let अ = 0; अ < अभिलेखः.length; अ++) {
      if (अभिलेखः[अ].cycle <= लक्ष्य_चक्र) नमूना = अभिलेखः[अ]; else break;
    }
    const घड़ी = this._घड़ी_हर्ट्ज || 16e6;
    const समय_ms = (लक्ष्य_चक्र / (घड़ी / 1000)).toFixed(3);
    const उच्च_पिनाः = Object.entries(नमूना.pins).filter(([, व]) => व === 1).map(([क]) => क).join(', ') || 'none';
    सूचना.textContent = `Cycle: ${लक्ष्य_चक्र.toLocaleString('en-US')}  |  Time: ${समय_ms} ms  |  HIGH: ${उच्च_पिनाः}`;
  }

  _pawfs_निर्यातः() {
    const नाम_तत्त्व = this.querySelector('.योजना-नाम');
    const आधार = ((नाम_तत्त्व?.textContent || 'waveform').replace(/\.ped$/i, '').replace(/[^a-zA-Z0-9_-]+/g, '_') || 'waveform');
    const दत्तः = {
      format: 'pawfs',
      version: '1.0',
      metadata: { name: आधार, created_at: new Date().toISOString() },
      clock_hz: this._घड़ी_हर्ट्ज || 16e6,
      signals: Array.from({ length: 14 }, (_, अ) => `D${अ}`),
      transitions: this._तरङ्ग_अभिलेखः || []
    };
    const खण्ड = new Blob([JSON.stringify(दत्तः, null, 2)], { type: 'application/json' });
    const कडी = document.createElement('a');
    कडी.href = URL.createObjectURL(खण्ड);
    कडी.download = `${आधार}.pawfs`;
    कडी.click();
    setTimeout(() => URL.revokeObjectURL(कडी.href), 1000);
  }

  _pawfs_आयातः(पाठः) {
    try {
      const दत्तः = JSON.parse(पाठः);
      if (!दत्तः || दत्तः.format !== 'pawfs' || !Array.isArray(दत्तः.transitions)) {
        throw new Error('Invalid .pawfs file');
      }
      this._तरङ्ग_अभिलेखः = दत्तः.transitions;
      if (Number(दत्तः.clock_hz) >= 100000) {
        this._घड़ी_हर्ट्ज = Number(दत्तः.clock_hz);
        const घड़ी_निवेशः = this.querySelector('#sim-clock-mhz');
        if (घड़ी_निवेशः) घड़ी_निवेशः.value = Number((this._घड़ी_हर्ट्ज / 1e6).toFixed(2));
        const पाठ_घड़ी = `${Number((this._घड़ी_हर्ट्ज / 1e6).toFixed(2))} MHz`;
        const स्थ = this.querySelector('#status-clock'); if (स्थ) स्थ.textContent = पाठ_घड़ी;
        const तर = this.querySelector('#wave-clock-label'); if (तर) तर.textContent = पाठ_घड़ी;
      }
      this._तरङ्ग_चित्रणम्();
    } catch (त्रुटिः) {
      alert(`Could not load .pawfs file: ${त्रुटिः.message}`);
    }
  }

  _हेक्स_भारणम्(हेक्स_पाठः) {
    if (!this._कर्मकरः || !हेक्स_पाठः) return;
    this._फर्मवेयर_भारितम् = true;
    this._सिमुलेटर_नियन्त्रण_अद्यतनम्();
    const फलकः = this.querySelector('#circuit-canvas .कैनवास-घटकम्[data-type="wokwi-arduino-uno"], #circuit-canvas .कैनवास-घटकम्[data-type="arduino-uno"]');
    const परिचयः = (फलकः && फलकः.dataset.id) || 'UNO_1';
    this._कर्मकरः.postMessage({ type: 'LOAD_HEX', boardId: परिचयः, hexText: हेक्स_पाठः });
  }

  _परिपथ_अद्यतनम्() {
    const कैनवास = this.querySelector('#circuit-canvas');
    const तारपरत = this.querySelector('#wire-layer');
    if (!कैनवास || !तारपरत) return;
    const सीमा = कैनवास.getBoundingClientRect();
    const गुणक = this._ज़ूमस्तर || 1;
    const घटकानि = [...कैनवास.querySelectorAll('.कैनवास-घटकम्')].map((घ) => {
      const pins = [...घ.querySelectorAll('.पिन')].map((पि) => {
        const पसी = पि.getBoundingClientRect();
        const नाम = (पि.dataset.pin || '').replace(/^(RX|TX)\//, '').replace(/~$/, '');
        return {
          name: नाम,
          x: (पसी.left + पसी.width / 2 - सीमा.left) / गुणक,
          y: (पसी.top + पसी.height / 2 - सीमा.top) / गुणक
        };
      });
      return {
        id: घ.dataset.id || '',
        type: घ.dataset.type || '',
        voltage: parseFloat(घ.dataset.voltage || '5'),
        pressed: घ.dataset.pressed === '1',
        pins
      };
    });
    const ताराः = [...तारपरत.querySelectorAll('polyline:not(.तार-पूर्वावलोकन)')].map((र) => ({
      id: र.dataset.wireId || '',
      label: र.dataset.label || '',
      points: (र.getAttribute('points') || '').trim().split(/\s+/).filter(Boolean).map(p => p.split(',').map(Number))
    }));
    const { एलईडी_फलम्, खण्ड_फलम्, इनपुट_पिन_फलम् } = परिपथ_जालकम्.मूल्याङ्कनम्({
      घटकानि,
      ताराः,
      पिन_स्थितिः: this._पिन_अवस्था || {}
    });
    for (const घ of कैनवास.querySelectorAll('.कैनवास-घटकम्[data-type="wokwi-led"], .कैनवास-घटकम्[data-type="led"]')) {
      घ.classList.toggle('प्रकाशित', !!एलईडी_फलम्[घ.dataset.id]);
    }
    if (खण्ड_फलम्) {
      for (const घ of कैनवास.querySelectorAll('.कैनवास-घटकम्[data-type="wokwi-7segment"]')) {
        const मानम् = खण्ड_फलम्[घ.dataset.id] || {};
        for (const ख of घ.querySelectorAll('[data-seg]')) {
          ख.classList.toggle('प्रकाशित-खण्ड', !!मानम्[ख.dataset.seg]);
        }
      }
    }
    if (this._कर्मकरः && इनपुट_पिन_फलम्) {
      for (const [फलक_परिचयः, पिन_मानम्] of Object.entries(इनपुट_पिन_फलम्)) {
        for (const [पिन, स्तरः] of Object.entries(पिन_मानम्)) {
          if (स्तरः === 'HIGH' || स्तरः === 'LOW') {
            this._कर्मकरः.postMessage({ type: 'SET_PIN', boardId: फलक_परिचयः, pin: पिन, level: स्तरः });
          }
        }
      }
    }
  }
}

customElements.define('app-shell', अनुप्रयोगकवचम्);
