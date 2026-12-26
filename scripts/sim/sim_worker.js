// Multi-Board Web Worker Simulation Engine (सिमुलेशन_कर्मकरः) — SIM-ADR-002, 003, 005, 006
// Wraps MIT-licensed avr8js inside a non-blocking Web Worker

import {
  CPU,
  avrInstruction,
  AVRIOPort,
  AVRTimer,
  AVRUSART,
  portBConfig,
  portCConfig,
  portDConfig,
  timer0Config,
  usart0Config,
  PinState
} from './vendor/avr8js.mjs';
import { हेक्स_भारकः } from './hex_loader.js';

const पिन_नाम_B = ['D8', 'D9', 'D10', 'D11', 'D12', 'D13'];
const पिन_नाम_C = ['A0', 'A1', 'A2', 'A3', 'A4', 'A5'];
const पिन_नाम_D = ['D0', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'];

function पिन_अवस्था_नाम(अवस्था) {
  if (अवस्था === PinState.High) return 'HIGH';
  if (अवस्था === PinState.Low) return 'LOW';
  return 'FLOATING';
}

export class सिमुलेशन_कर्मकरः {
  constructor(सन्देश_प्रेषकः) {
    this._प्रेषकः = सन्देश_प्रेषकः;
    this._फलकानि = new Map();
    this._सक्रियः = false;
    this._गतिः = 1;
    this._घड़ी_हर्ट्ज = 16e6;
    this._चक्र_अन्तरालः = null;
  }

  _पिन_अद्यतनम्(फलक_परिचयः, पोर्टः, नाम_सूचिः) {
    const स्थितिः = this._फलकानि.get(फलक_परिचयः);
    if (!स्थितिः) return;
    let परिवर्तितम् = false;
    for (let अ = 0; अ < नाम_सूचिः.length; अ++) {
      const नाम = नाम_सूचिः[अ];
      const नव = पिन_अवस्था_नाम(पोर्टः.pinState(अ));
      if (स्थितिः.पिन_स्थितिः[नाम] !== नव) {
        स्थितिः.पिन_स्थितिः[नाम] = नव;
        परिवर्तितम् = true;
      }
    }
    if (परिवर्तितम्) {
      this._प्रेषकः({
        type: 'GPIO_CHANGE',
        boardId: फलक_परिचयः,
        cycles: स्थितिः.सीपीयू.cycles,
        pins: { ...स्थितिः.पिन_स्थितिः }
      });
    }
  }

  _स्थिति_प्रेषणम्(फलक_परिचयः) {
    const स्थितिः = this._फलकानि.get(फलक_परिचयः);
    if (!स्थितिः) return;
    const सी = स्थितिः.सीपीयू;
    const निगरानी_फलम् = (स्थितिः.निगरानी_सूचिः || []).map((व) => {
      const पता = व.addr & 0xFFFF;
      const निम्न = सी.data[पता] ?? 0;
      const उच्च = सी.data[पता + 1] ?? 0;
      let मानम् = निम्न;
      if (व.dataType === 'uint16') मानम् = (उच्च << 8) | निम्न;
      else if (व.dataType === 'int8') मानम् = निम्न > 127 ? निम्न - 256 : निम्न;
      else if (व.dataType === 'int16') {
        const अचिह्न16 = (उच्च << 8) | निम्न;
        मानम् = अचिह्न16 > 32767 ? अचिह्न16 - 65536 : अचिह्न16;
      }
      return { name: व.name, addr: पता, dataType: व.dataType, value: मानम् };
    });
    this._प्रेषकः({
      type: 'STATE_UPDATE',
      boardId: फलक_परिचयः,
      pc: सी.pc,
      sp: सी.SP,
      sreg: सी.SREG,
      cycles: सी.cycles,
      clockHz: this._घड़ी_हर्ट्ज,
      regs: Array.from(सी.data.slice(0, 32)),
      pins: { ...स्थितिः.पिन_स्थितिः },
      watches: निगरानी_फलम्,
      callStack: (स्थितिः.आह्वान_स्तम्भः || []).map(फ => ({ fn: फ.fn, ret: फ.ret, site: फ.site, isr: फ.isr }))
    });
  }

  // Shadow call stack (SIM-ADR-007): track CALL/RCALL/ICALL/EICALL, interrupts, and RET/RETI
  // Frames are pruned whenever SP rises above the SP captured right after the call pushed its return address.
  _निर्देश_निष्पादनम्(स्थितिः) {
    const सी = स्थितिः.सीपीयू;
    const स्तम्भः = स्थितिः.आह्वान_स्तम्भः;
    const पूर्व_pc = सी.pc;
    const शब्दः = सी.progMem[पूर्व_pc];
    let आकारः = 0;
    if ((शब्दः & 0xFE0E) === 0x940E) आकारः = 2;            // CALL k (32-bit)
    else if ((शब्दः & 0xF000) === 0xD000) आकारः = 1;       // RCALL k
    else if (शब्दः === 0x9509 || शब्दः === 0x9519) आकारः = 1; // ICALL / EICALL
    avrInstruction(सी);
    if (आकारः && सी.pc !== पूर्व_pc + आकारः) {
      स्तम्भः.push({ fn: सी.pc, ret: पूर्व_pc + आकारः, site: पूर्व_pc, sp: सी.SP, isr: false });
    }
    const तिक्_पूर्व_sp = सी.SP;
    const तिक्_पूर्व_pc = सी.pc;
    सी.tick();
    if (सी.SP === तिक्_पूर्व_sp - 2 && सी.pc !== तिक्_पूर्व_pc) {
      स्तम्भः.push({ fn: सी.pc, ret: तिक्_पूर्व_pc, site: तिक्_पूर्व_pc, sp: सी.SP, isr: true });
    }
    while (स्तम्भः.length && सी.SP > स्तम्भः[स्तम्भः.length - 1].sp) स्तम्भः.pop();
    if (स्तम्भः.length > 256) स्तम्भः.splice(0, स्तम्भः.length - 256);
  }

  सन्देश_प्रबन्धनम्(सन्देशः) {
    const { type, boardId } = सन्देशः || {};
    if (type === 'LOAD_HEX') {
      const फलम् = हेक्स_भारकः.विश्लेषणम्(सन्देशः.hexText);
      if (!फलम्.सफलः) {
        this._प्रेषकः({ type: 'HEX_LOADED', boardId, ok: false, error: फलम्.त्रुटिः });
        return;
      }
      const सीपीयू = new CPU(फलम्.शब्द_स्मृतिः);
      const पोर्टB = new AVRIOPort(सीपीयू, portBConfig);
      const पोर्टC = new AVRIOPort(सीपीयू, portCConfig);
      const पोर्टD = new AVRIOPort(सीपीयू, portDConfig);
      const कालगणक0 = new AVRTimer(सीपीयू, timer0Config);
      const क्रम_सञ्चारः = new AVRUSART(सीपीयू, usart0Config, this._घड़ी_हर्ट्ज);
      क्रम_सञ्चारः.onByteTransmit = (बाइटः) => {
        this._प्रेषकः({ type: 'SERIAL_OUT', boardId, char: String.fromCharCode(बाइटः) });
      };
      const पूर्व_निगरानी = this._फलकानि.get(boardId)?.निगरानी_सूचिः || [];
      const स्थितिः = {
        हेक्स_पाठः: सन्देशः.hexText,
        सीपीयू,
        पोर्टB,
        पोर्टC,
        पोर्टD,
        कालगणक0,
        क्रम_सञ्चारः,
        पिन_स्थितिः: {},
        विरामबिन्दवः: new Set(),
        आह्वान_स्तम्भः: [],
        निगरानी_सूचिः: [...पूर्व_निगरानी]
      };
      this._फलकानि.set(boardId, स्थितिः);
      पोर्टB.addListener(() => this._पिन_अद्यतनम्(boardId, पोर्टB, पिन_नाम_B));
      पोर्टC.addListener(() => this._पिन_अद्यतनम्(boardId, पोर्टC, पिन_नाम_C));
      पोर्टD.addListener(() => this._पिन_अद्यतनम्(boardId, पोर्टD, पिन_नाम_D));
      this._प्रेषकः({ type: 'HEX_LOADED', boardId, ok: true, byteCount: फलम्.बाइट_संख्या });
      this._स्थिति_प्रेषणम्(boardId);
    } else if (type === 'START') {
      if (सन्देशः.speed) this._गतिः = Number(सन्देशः.speed) || 1;
      this._सक्रियः = true;
      if (!this._चक्र_अन्तरालः) {
        this._चक्र_अन्तरालः = setInterval(() => this._एक_खण्डम्(), 16);
      }
    } else if (type === 'PAUSE') {
      this._विरामः();
      for (const परिचयः of this._फलकानि.keys()) this._स्थिति_प्रेषणम्(परिचयः);
    } else if (type === 'STEP') {
      this._विरामः();
      const लक्ष्यः = boardId || this._फलकानि.keys().next().value;
      const स्थितिः = this._फलकानि.get(लक्ष्यः);
      if (स्थितिः) {
        this._निर्देश_निष्पादनम्(स्थितिः);
        this._स्थिति_प्रेषणम्(लक्ष्यः);
      }
    } else if (type === 'RESET') {
      this._विरामः();
      const सूचिः = boardId ? [boardId] : [...this._फलकानि.keys()];
      for (const परिचयः of सूचिः) {
        const पुरातन = this._फलकानि.get(परिचयः);
        if (पुरातन) {
          this.सन्देश_प्रबन्धनम्({ type: 'LOAD_HEX', boardId: परिचयः, hexText: पुरातन.हेक्स_पाठः });
        }
      }
    } else if (type === 'SET_SPEED') {
      this._गतिः = Number(सन्देशः.speed) || 1;
    } else if (type === 'SET_CLOCK') {
      const नव_हर्ट्ज = Number(सन्देशः.clockHz);
      if (Number.isFinite(नव_हर्ट्ज) && नव_हर्ट्ज >= 100000 && नव_हर्ट्ज <= 64000000) {
        this._घड़ी_हर्ट्ज = नव_हर्ट्ज;
        for (const [परिचयः, स्थितिः] of this._फलकानि.entries()) {
          if (स्थितिः.क्रम_सञ्चारः) स्थितिः.क्रम_सञ्चारः.freqCPU = नव_हर्ट्ज;
          this._स्थिति_प्रेषणम्(परिचयः);
        }
      }
    } else if (type === 'SET_BREAKPOINT') {
      const स्थितिः = this._फलकानि.get(boardId);
      if (स्थितिः) {
        if (सन्देशः.enabled) स्थितिः.विरामबिन्दवः.add(सन्देशः.pc);
        else स्थितिः.विरामबिन्दवः.delete(सन्देशः.pc);
      }
    } else if (type === 'ADD_WATCH') {
      const लक्ष्यः = boardId || this._फलकानि.keys().next().value;
      const स्थितिः = this._फलकानि.get(लक्ष्यः);
      if (स्थितिः && typeof सन्देशः.addr === 'number' && सन्देशः.addr >= 0) {
        const नाम = (सन्देशः.name || `mem_0x${सन्देशः.addr.toString(16)}`).trim();
        const प्रकारः = सन्देशः.dataType || 'uint8';
        स्थितिः.निगरानी_सूचिः = स्थितिः.निगरानी_सूचिः.filter(व => व.name !== नाम && व.addr !== सन्देशः.addr);
        स्थितिः.निगरानी_सूचिः.push({ name: नाम, addr: सन्देशः.addr, dataType: प्रकारः });
        this._स्थिति_प्रेषणम्(लक्ष्यः);
      }
    } else if (type === 'CLEAR_WATCH') {
      const लक्ष्यः = boardId || this._फलकानि.keys().next().value;
      const स्थितिः = this._फलकानि.get(लक्ष्यः);
      if (स्थितिः) {
        स्थितिः.निगरानी_सूचिः = [];
        this._स्थिति_प्रेषणम्(लक्ष्यः);
      }
    } else if (type === 'SET_PIN') {
      const स्थितिः = this._फलकानि.get(boardId);
      if (स्थितिः && सन्देशः.pin) {
        const उच्च = सन्देशः.level === 'HIGH';
        let अ = पिन_नाम_B.indexOf(सन्देशः.pin);
        if (अ >= 0) स्थितिः.पोर्टB.setPin(अ, उच्च);
        else if ((अ = पिन_नाम_C.indexOf(सन्देशः.pin)) >= 0) स्थितिः.पोर्टC.setPin(अ, उच्च);
        else if ((अ = पिन_नाम_D.indexOf(सन्देशः.pin)) >= 0) स्थितिः.पोर्टD.setPin(अ, उच्च);
      }
    } else if (type === 'SERIAL_IN') {
      const स्थितिः = this._फलकानि.get(boardId || this._फलकानि.keys().next().value);
      if (स्थितिः && स्थितिः.क्रम_सञ्चारः && typeof सन्देशः.text === 'string') {
        for (let अ = 0; अ < सन्देशः.text.length; अ++) {
          स्थितिः.क्रम_सञ्चारः.writeByte(सन्देशः.text.charCodeAt(अ) & 0xFF);
        }
      }
    }
  }

  _विरामः() {
    this._सक्रियः = false;
    if (this._चक्र_अन्तरालः) {
      clearInterval(this._चक्र_अन्तरालः);
      this._चक्र_अन्तरालः = null;
    }
  }

  _एक_खण्डम्() {
    if (!this._सक्रियः) return;
    // Scale cycles per 16ms frame (base 16MHz / 60fps ~= 266,667 cycles, capped for responsive UI)
    const लक्ष्य_चक्राणि = Math.max(1000, Math.round(80000 * this._गतिः));
    for (const [परिचयः, स्थितिः] of this._फलकानि.entries()) {
      const सी = स्थितिः.सीपीयू;
      const सीमा = सी.cycles + लक्ष्य_चक्राणि;
      while (सी.cycles < सीमा) {
        if (स्थितिः.विरामबिन्दवः.has(सी.pc)) {
          this._विरामः();
          this._प्रेषकः({ type: 'BREAKPOINT_HIT', boardId: परिचयः, pc: सी.pc });
          this._स्थिति_प्रेषणम्(परिचयः);
          return;
        }
        this._निर्देश_निष्पादनम्(स्थितिः);
      }
      this._स्थिति_प्रेषणम्(परिचयः);
    }
  }
}

// Web Worker bootstrap (safe when imported in Node.js unit tests)
if (typeof self !== 'undefined' && typeof self.postMessage === 'function') {
  const कर्मकरः = new सिमुलेशन_कर्मकरः((सन्देशः) => self.postMessage(सन्देशः));
  self.onmessage = (घटना) => कर्मकरः.सन्देश_प्रबन्धनम्(घटना.data);
}
