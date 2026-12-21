// Fully Digital Netlist & Phase 1 LED Solver (परिपथ_जालकम्) — SIM-ADR-004
// Builds electrical nets from components, wires, junctions, and case-sensitive labels

export class परिपथ_जालकम् {
  static _बिन्दु_रेखा_दूरी(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  static _तार_स्पर्शः(px, py, बिन्दवः, सहिष्णुता = 8) {
    for (let अ = 0; अ < बिन्दवः.length; अ++) {
      if (Math.hypot(px - बिन्दवः[अ][0], py - बिन्दवः[अ][1]) <= सहिष्णुता) return true;
      if (अ > 0 && this._बिन्दु_रेखा_दूरी(px, py, बिन्दवः[अ - 1][0], बिन्दवः[अ - 1][1], बिन्दवः[अ][0], बिन्दवः[अ][1]) <= सहिष्णुता) {
        return true;
      }
    }
    return false;
  }

  static _प्रकार_मानकम्(प्रकारः) {
    const मान = (प्रकारः || '').replace(/^wokwi-/, '');
    if (मान === 'pushbutton') return 'push-button';
    if (मान === 'vcc') return 'voltage-source';
    return मान;
  }

  static मूल्याङ्कनम्({ घटकानि = [], ताराः = [], पिन_स्थितिः = {} }) {
    const मानक_घटकानि = घटकानि.map(घ => ({ ...घ, type: this._प्रकार_मानकम्(घ.type) }));
    // Union-Find over nodes: 0..W-1 = wires, W..W+P-1 = component pins
    const तार_संख्या = ताराः.length;
    const पिन_सूचिः = [];
    for (const घ of मानक_घटकानि) {
      for (const पि of (घ.pins || [])) {
        पिन_सूचिः.push({ घटक_परिचयः: घ.id, प्रकारः: घ.type, वोल्टता: घ.voltage ?? 5, पिनः: पि.name, x: पि.x, y: पि.y });
      }
    }
    const कुल = तार_संख्या + पिन_सूचिः.length;
    const जनकः = Array.from({ length: कुल }, (_, अ) => अ);
    const मूलम् = (अ) => (जनकः[अ] === अ ? अ : (जनकः[अ] = मूलम्(जनकः[अ])));
    const मेलनम् = (अ, ब) => {
      const म1 = मूलम्(अ), म2 = मूलम्(ब);
      if (म1 !== म2) जनकः[म1] = म2;
    };

    // 1. Connect wires touching each other at endpoints/segments
    for (let अ = 0; अ < तार_संख्या; अ++) {
      const बि1 = ताराः[अ].points || [];
      for (let ब = अ + 1; ब < तार_संख्या; ब++) {
        const बि2 = ताराः[ब].points || [];
        let युक्तम् = false;
        for (const [x, y] of बि1) {
          if (this._तार_स्पर्शः(x, y, बि2, 6)) { युक्तम् = true; break; }
        }
        if (!युक्तम्) {
          for (const [x, y] of बि2) {
            if (this._तार_स्पर्शः(x, y, बि1, 6)) { युक्तम् = true; break; }
          }
        }
        if (युक्तम्) मेलनम्(अ, ब);
      }
    }

    // 2. Connect wires sharing the same case-sensitive label
    const नाम_जालम् = new Map();
    for (let अ = 0; अ < तार_संख्या; अ++) {
      const सूचिः = Array.isArray(ताराः[अ].labels) && ताराः[अ].labels.length
        ? ताराः[अ].labels
        : (ताराः[अ].label ? [ताराः[अ].label] : []);
      for (const कच्चा of सूचिः) {
        const नाम = (कच्चा || '').trim();
        if (!नाम) continue;
        if (नाम_जालम्.has(नाम)) मेलनम्(नाम_जालम्.get(नाम), अ);
        else नाम_जालम्.set(नाम, अ);
      }
    }

    // 3. Connect component pins to wires (and directly touching pins)
    for (let प = 0; प < पिन_सूचिः.length; प++) {
      const पि = पिन_सूचिः[प];
      const नोड = तार_संख्या + प;
      for (let त = 0; त < तार_संख्या; त++) {
        if (this._तार_स्पर्शः(पि.x, पि.y, ताराः[त].points || [], 8)) {
          मेलनम्(नोड, त);
        }
      }
      for (let प2 = प + 1; प2 < पिन_सूचिः.length; प2++) {
        if (Math.hypot(पि.x - पिन_सूचिः[प2].x, पि.y - पिन_सूचिः[प2].y) <= 6) {
          मेलनम्(नोड, तार_संख्या + प2);
        }
      }
    }

    // 3b. Bridge pins 1 and 2 of any pressed Push Button (Phase 2)
    for (const घ of मानक_घटकानि) {
      if (घ.type !== 'push-button' || !घ.pressed) continue;
      let नोड1 = -1, नोड2 = -1;
      for (let प = 0; प < पिन_सूचिः.length; प++) {
        if (पिन_सूचिः[प].घटक_परिचयः !== घ.id) continue;
        if (पिन_सूचिः[प].पिनः === '1') नोड1 = तार_संख्या + प;
        if (पिन_सूचिः[प].पिनः === '2') नोड2 = तार_संख्या + प;
      }
      if (नोड1 >= 0 && नोड2 >= 0) मेलनम्(नोड1, नोड2);
    }

    // 4. Resolve digital logic level per net (HIGH / LOW / FLOATING)
    const जाल_स्थितिः = new Map();
    const जाल_वोल्टता = new Map();
    const लघुपथ_जालानि = new Set();
    const जाल_चिह्नम् = (नोड, स्तरः) => {
      if (स्तरः === 'FLOATING') return;
      const म = मूलम्(नोड);
      const पूर्व = जाल_स्थितिः.get(म);
      // LOW (GND) or HIGH driven cleanly
      if (!पूर्व || पूर्व === 'FLOATING') जाल_स्थितिः.set(म, स्तरः);
      else if (पूर्व !== स्तरः) {
        लघुपथ_जालानि.add(म);
        जाल_स्थितिः.set(म, 'HIGH'); // active drive
      }
    };

    for (let प = 0; प < पिन_सूचिः.length; प++) {
      const पि = पिन_सूचिः[प];
      const नोड = तार_संख्या + प;
      if (पि.प्रकारः === 'gnd') {
        जाल_चिह्नम्(नोड, 'LOW');
      } else if (पि.प्रकारः === 'voltage-source') {
        if (पि.पिनः === '+' && Number(पि.वोल्टता) > 0) {
          जाल_चिह्नम्(नोड, 'HIGH');
          const म = मूलम्(नोड);
          if (!जाल_वोल्टता.has(म)) जाल_वोल्टता.set(म, new Set());
          जाल_वोल्टता.get(म).add(Number(पि.वोल्टता));
        }
        if (पि.पिनः === '-') जाल_चिह्नम्(नोड, 'LOW');
      } else if (पि.प्रकारः === 'arduino-uno') {
        if (पि.पिनः === 'GND' || पि.पिनः === 'GND1' || पि.पिनः === 'GND2') {
          जाल_चिह्नम्(नोड, 'LOW');
        } else if (पि.पिनः === '5V' || पि.पिनः === '3.3V') {
          जाल_चिह्नम्(नोड, 'HIGH');
        } else {
          const मानक_पिन = (पि.पिनः || '').replace(/^(?:RX|TX)\//, '').replace(/~$/, '');
          const फलक_पिन = पिन_स्थितिः[पि.घटक_परिचयः];
          if (फलक_पिन && फलक_पिन[मानक_पिन]) {
            जाल_चिह्नम्(नोड, फलक_पिन[मानक_पिन]);
          }
        }
      }
    }

    // 5. Evaluate Phase 1 LEDs, 8-Segment Displays, and Arduino Inputs
    const एलईडी_फलम् = {};
    const खण्ड_फलम् = {};
    const इनपुट_पिन_फलम् = {};
    for (const घ of मानक_घटकानि) {
      if (घ.type === 'led') {
        let स्थितिA = 'FLOATING', स्थितिK = 'FLOATING';
        for (let प = 0; प < पिन_सूचिः.length; प++) {
          const पि = पिन_सूचिः[प];
          if (पि.घटक_परिचयः !== घ.id) continue;
          const स्तरः = जाल_स्थितिः.get(मूलम्(तार_संख्या + प)) || 'FLOATING';
          if (पि.पिनः === 'A') स्थितिA = स्तरः;
          if (पि.पिनः === 'K') स्थितिK = स्तरः;
        }
        एलईडी_फलम्[घ.id] = (स्थितिA === 'HIGH' && स्थितिK === 'LOW');
      } else if (घ.type === '7segment') {
        const पिन_स्तरः = {};
        for (let प = 0; प < पिन_सूचिः.length; प++) {
          const पि = पिन_सूचिः[प];
          if (पि.घटक_परिचयः !== घ.id) continue;
          पिन_स्तरः[पि.पिनः] = जाल_स्थितिः.get(मूलम्(तार_संख्या + प)) || 'FLOATING';
        }
        const सामान्य_निम्न = पिन_स्तरः.COM === 'LOW' || पिन_स्तरः.COM2 === 'LOW';
        खण्ड_फलम्[घ.id] = {};
        for (const ख of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'DP']) {
          खण्ड_फलम्[घ.id][ख] = (सामान्य_निम्न && पिन_स्तरः[ख] === 'HIGH');
        }
      } else if (घ.type === 'arduino-uno') {
        इनपुट_पिन_फलम्[घ.id] = {};
        for (let प = 0; प < पिन_सूचिः.length; प++) {
          const पि = पिन_सूचिः[प];
          if (पि.घटक_परिचयः !== घ.id) continue;
          const मानक_पिन = (पि.पिनः || '').replace(/^(?:RX|TX)\//, '').replace(/~$/, '');
          if (/^(D\d+|A\d+)$/.test(मानक_पिन)) {
            इनपुट_पिन_फलम्[घ.id][मानक_पिन] = जाल_स्थितिः.get(मूलम्(तार_संख्या + प)) || 'FLOATING';
          }
        }
      }
    }

    const जाल_समूहः = new Set();
    for (let अ = 0; अ < तार_संख्या; अ++) जाल_समूहः.add(मूलम्(अ));

    // 6. Electrical Rule Checks (GUI-ADR-025: ERC-001 .. ERC-006)
    const नियम_त्रुटयः = [];
    const नियम_चेतावन्यः = [];

    // ERC-001: Power / Driver short-circuit
    for (const म of लघुपथ_जालानि) {
      नियम_त्रुटयः.push({ code: 'ERC-001', severity: 'error', message: `ERC-001: Short-circuit detected on net #${म} (conflicting HIGH and LOW drivers)` });
    }

    // ERC-002: Conflicting case-sensitive labels on same wire / net
    const जाल_नामानि = new Map();
    for (let अ = 0; अ < तार_संख्या; अ++) {
      const म = मूलम्(अ);
      const सूचिः = Array.isArray(ताराः[अ].labels) && ताराः[अ].labels.length
        ? ताराः[अ].labels
        : (ताराः[अ].label ? [ताराः[अ].label] : []);
      for (const कच्चा of सूचिः) {
        const नाम = (कच्चा || '').trim();
        if (!नाम) continue;
        if (!जाल_नामानि.has(म)) जाल_नामानि.set(म, new Set());
        जाल_नामानि.get(म).add(नाम);
      }
    }
    for (const [, नाम_समूहः] of जाल_नामानि.entries()) {
      if (नाम_समूहः.size > 1) {
        नियम_त्रुटयः.push({ code: 'ERC-002', severity: 'error', message: `ERC-002: Conflicting labels on same wire/net (${[...नाम_समूहः].join(', ')})` });
      }
    }

    // Track node counts per net root for connectivity checks (ERC-003, 004, 006)
    const जाल_पिन_संख्या = new Map();
    const जाल_नोड_संख्या = new Map();
    for (let अ = 0; अ < कुल; अ++) {
      const म = मूलम्(अ);
      जाल_नोड_संख्या.set(म, (जाल_नोड_संख्या.get(म) || 0) + 1);
      if (अ >= तार_संख्या) जाल_पिन_संख्या.set(म, (जाल_पिन_संख्या.get(म) || 0) + 1);
    }

    // ERC-003: Floating / unconnected wire
    for (let अ = 0; अ < तार_संख्या; अ++) {
      if ((जाल_पिन_संख्या.get(मूलम्(अ)) || 0) === 0) {
        नियम_चेतावन्यः.push({ code: 'ERC-003', severity: 'warning', message: `ERC-003: Floating wire (${ताराः[अ].id || `w${अ + 1}`}) is not connected to any component pin` });
      }
    }

    // ERC-004 (LED), ERC-005 (8-Segment), ERC-006 (Power/GND)
    for (const घ of मानक_घटकानि) {
      if (घ.type === 'led') {
        let नोडA = -1, नोडK = -1;
        for (let प = 0; प < पिन_सूचिः.length; प++) {
          if (पिन_सूचिः[प].घटक_परिचयः !== घ.id) continue;
          if (पिन_सूचिः[प].पिनः === 'A') नोडA = तार_संख्या + प;
          if (पिन_सूचिः[प].पिनः === 'K') नोडK = तार_संख्या + प;
        }
        const अयुक्तA = नोडA < 0 || (जाल_नोड_संख्या.get(मूलम्(नोडA)) || 0) <= 1;
        const अयुक्तK = नोडK < 0 || (जाल_नोड_संख्या.get(मूलम्(नोडK)) || 0) <= 1;
        const लघुपथ = नोडA >= 0 && नोडK >= 0 && मूलम्(नोडA) === मूलम्(नोडK);
        if (लघुपथ || अयुक्तA || अयुक्तK) {
          नियम_त्रुटयः.push({ code: 'ERC-004', severity: 'error', message: `ERC-004: LED (${घ.id}) has ${लघुपथ ? 'shorted A/K pins' : 'unconnected pin(s)'}` });
        }
      } else if (घ.type === '7segment') {
        let सामान्य_निम्न = false;
        for (let प = 0; प < पिन_सूचिः.length; प++) {
          if (पिन_सूचिः[प].घटक_परिचयः !== घ.id) continue;
          if (पिन_सूचिः[प].पिनः === 'COM' || पिन_सूचिः[प].पिनः === 'COM2') {
            if (जाल_स्थितिः.get(मूलम्(तार_संख्या + प)) === 'LOW') सामान्य_निम्न = true;
          }
        }
        if (!सामान्य_निम्न) {
          नियम_त्रुटयः.push({ code: 'ERC-005', severity: 'error', message: `ERC-005: 8-Segment (${घ.id}) missing common ground (COM/COM2 not connected to GND)` });
        }
      } else if (घ.type === 'gnd') {
        let युक्तः = false;
        for (let प = 0; प < पिन_सूचिः.length; प++) {
          if (पिन_सूचिः[प].घटक_परिचयः !== घ.id) continue;
          if ((जाल_नोड_संख्या.get(मूलम्(तार_संख्या + प)) || 0) > 1) युक्तः = true;
        }
        if (!युक्तः) {
          नियम_त्रुटयः.push({ code: 'ERC-006', severity: 'error', message: `ERC-006: Ground (${घ.id}) is not connected to any net` });
        }
      } else if (घ.type === 'voltage-source') {
        let नोडPlus = -1, नोडMinus = -1;
        for (let प = 0; प < पिन_सूचिः.length; प++) {
          if (पिन_सूचिः[प].घटक_परिचयः !== घ.id) continue;
          if (पिन_सूचिः[प].पिनः === '+') नोडPlus = तार_संख्या + प;
          if (पिन_सूचिः[प].पिनः === '-') नोडMinus = तार_संख्या + प;
        }
        const अयुक्तPlus = नोडPlus < 0 || (जाल_नोड_संख्या.get(मूलम्(नोडPlus)) || 0) <= 1;
        const अयुक्तMinus = नोडMinus < 0 || (जाल_नोड_संख्या.get(मूलम्(नोडMinus)) || 0) <= 1;
        const लघुपथ = नोडPlus >= 0 && नोडMinus >= 0 && मूलम्(नोडPlus) === मूलम्(नोडMinus);
        if (लघुपथ) {
          नियम_त्रुटयः.push({ code: 'ERC-001', severity: 'error', message: `ERC-001: Voltage Source (${घ.id}) '+' and '-' terminals are shorted together` });
        } else if (अयुक्तPlus || अयुक्तMinus) {
          नियम_त्रुटयः.push({ code: 'ERC-006', severity: 'error', message: `ERC-006: Voltage Source (${घ.id}) has unconnected ${अयुक्तPlus && अयुक्तMinus ? "'+' and '-'" : (अयुक्तPlus ? "'+'" : "'-'")} terminal` });
        }
      } else if (घ.type === 'arduino-uno') {
        const अयुक्त_पिनः = [];
        for (let प = 0; प < पिन_सूचिः.length; प++) {
          if (पिन_सूचिः[प].घटक_परिचयः !== घ.id) continue;
          const नाम = पिन_सूचिः[प].पिनः;
          const म = मूलम्(तार_संख्या + प);
          const युक्तम् = (जाल_नोड_संख्या.get(म) || 0) > 1;
          const स्तरः = जाल_स्थितिः.get(म);
          const वोल्टः = जाल_वोल्टता.get(म) || new Set();
          if (नाम === '3.3V') {
            if (!युक्तम् || स्तरः !== 'HIGH') अयुक्त_पिनः.push(नाम);
            else if (![...वोल्टः].some(v => Math.abs(v - 3.3) <= 0.15)) {
              नियम_त्रुटयः.push({ code: 'ERC-008', severity: 'error', message: `ERC-008: Arduino (${घ.id}) 3.3V pin must be connected to a 3.3V source` });
            }
          } else if (नाम === '5V') {
            if (!युक्तम् || स्तरः !== 'HIGH') अयुक्त_पिनः.push(नाम);
            else if (![...वोल्टः].some(v => Math.abs(v - 5.0) <= 0.2)) {
              नियम_त्रुटयः.push({ code: 'ERC-008', severity: 'error', message: `ERC-008: Arduino (${घ.id}) 5V pin must be connected to a 5V source` });
            }
          } else if (नाम === 'VIN') {
            if (!युक्तम् || स्तरः !== 'HIGH') अयुक्त_पिनः.push(नाम);
            else if (![...वोल्टः].some(v => v >= 5.0)) {
              नियम_त्रुटयः.push({ code: 'ERC-008', severity: 'error', message: `ERC-008: Arduino (${घ.id}) VIN pin requires >= 5V source` });
            }
          } else if (नाम === 'GND' || नाम === 'GND1' || नाम === 'GND2') {
            if (!युक्तम् || स्तरः !== 'LOW') अयुक्त_पिनः.push(नाम);
          }
        }
        if (अयुक्त_पिनः.length > 0) {
          नियम_त्रुटयः.push({ code: 'ERC-007', severity: 'error', message: `ERC-007: Arduino (${घ.id}) has unconnected power/GND pin(s): ${अयुक्त_पिनः.join(', ')}` });
        }
      }
    }

    return { एलईडी_फलम्, खण्ड_फलम्, इनपुट_पिन_फलम्, जाल_संख्या: जाल_समूहः.size, लघुपथः: लघुपथ_जालानि.size, नियम_त्रुटयः, नियम_चेतावन्यः };
  }
}
