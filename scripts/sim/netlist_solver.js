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
    return मान === 'pushbutton' ? 'push-button' : मान;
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
      const नाम = (ताराः[अ].label || '').trim();
      if (!नाम) continue;
      if (नाम_जालम्.has(नाम)) मेलनम्(नाम_जालम्.get(नाम), अ);
      else नाम_जालम्.set(नाम, अ);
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
    const जाल_चिह्नम् = (नोड, स्तरः) => {
      if (स्तरः === 'FLOATING') return;
      const म = मूलम्(नोड);
      const पूर्व = जाल_स्थितिः.get(म);
      // LOW (GND) or HIGH driven cleanly
      if (!पूर्व || पूर्व === 'FLOATING') जाल_स्थितिः.set(म, स्तरः);
      else if (पूर्व !== स्तरः) जाल_स्थितिः.set(म, 'HIGH'); // active drive
    };

    for (let प = 0; प < पिन_सूचिः.length; प++) {
      const पि = पिन_सूचिः[प];
      const नोड = तार_संख्या + प;
      if (पि.प्रकारः === 'gnd') {
        जाल_चिह्नम्(नोड, 'LOW');
      } else if (पि.प्रकारः === 'voltage-source') {
        if (पि.पिनः === '+' && Number(पि.वोल्टता) > 0) जाल_चिह्नम्(नोड, 'HIGH');
        if (पि.पिनः === '-') जाल_चिह्नम्(नोड, 'LOW');
      } else if (पि.प्रकारः === 'arduino-uno') {
        if (पि.पिनः === 'GND' || पि.पिनः === 'GND1' || पि.पिनः === 'GND2') {
          जाल_चिह्नम्(नोड, 'LOW');
        } else if (पि.पिनः === '5V' || पि.पिनः === '3.3V') {
          जाल_चिह्नम्(नोड, 'HIGH');
        } else {
          const फलक_पिन = पिन_स्थितिः[पि.घटक_परिचयः];
          if (फलक_पिन && फलक_पिन[पि.पिनः]) {
            जाल_चिह्नम्(नोड, फलक_पिन[पि.पिनः]);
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
        const comLow = पिन_स्तरः.COM === 'LOW' || पिन_स्तरः.COM2 === 'LOW';
        खण्ड_फलम्[घ.id] = {};
        for (const ख of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'DP']) {
          खण्ड_फलम्[घ.id][ख] = (comLow && पिन_स्तरः[ख] === 'HIGH');
        }
      } else if (घ.type === 'arduino-uno') {
        इनपुट_पिन_फलम्[घ.id] = {};
        for (let प = 0; प < पिन_सूचिः.length; प++) {
          const पि = पिन_सूचिः[प];
          if (पि.घटक_परिचयः !== घ.id) continue;
          if (/^(D\d+|A\d+)$/.test(पि.पिनः)) {
            इनपुट_पिन_फलम्[घ.id][पि.पिनः] = जाल_स्थितिः.get(मूलम्(तार_संख्या + प)) || 'FLOATING';
          }
        }
      }
    }

    return { एलईडी_फलम्, खण्ड_फलम्, इनपुट_पिन_फलम् };
  }
}
