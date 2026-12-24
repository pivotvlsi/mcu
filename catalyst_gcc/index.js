'use strict';

// AVR GCC Compilation Service (संहिता_सङ्कलकः) — GUI-ADR-029
// Runs avr-gcc inside a Catalyst AppSail Docker container.
// POST /compile  { code: "<C source>", target: "atmega328p" }
// Returns { success, hex, asm, errors, warnings }

const http = require('http');
const { execFile } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const पोर्ट = parseInt(process.env.PORT || '9000', 10);
const अनुमत_लक्ष्याणि = ['atmega328p', 'atmega2560', 'atmega32u4', 'attiny85'];
const संकलन_समयावधि = 15000;

function अनुमत_मूलम्(मूलम्) {
  if (!मूलम्) return '*';
  const सूचिः = (process.env.ALLOWED_ORIGINS || 'https://embedded.pivotvlsi.in,http://localhost:8080,http://127.0.0.1:8080,http://localhost:8081')
    .split(',').map((स) => स.trim()).filter(Boolean);
  return सूचिः.includes(मूलम्) ? मूलम् : '*';
}

function शरीर_पठनम्(अनुरोधः) {
  return new Promise((समाधानम्, अस्वीकृतिः) => {
    let दत्तः = '';
    अनुरोधः.on('data', (खण्डः) => {
      दत्तः += खण्डः;
      if (दत्तः.length > 256 * 1024) अस्वीकृतिः(new Error('Request body too large'));
    });
    अनुरोधः.on('end', () => {
      try { समाधानम्(JSON.parse(दत्तः || '{}')); } catch (_) { अस्वीकृतिः(new Error('Invalid JSON')); }
    });
    अनुरोधः.on('error', अस्वीकृतिः);
  });
}

function आदेश_चालनम्(कार्यक्रमः, तर्काः, विकल्पाः = {}) {
  return new Promise((समाधानम्) => {
    execFile(कार्यक्रमः, तर्काः, { timeout: संकलन_समयावधि, ...विकल्पाः }, (त्रुटिः, stdout, stderr) => {
      समाधानम्({ कूटः: त्रुटिः ? (त्रुटिः.code || 1) : 0, stdout: stdout || '', stderr: stderr || '' });
    });
  });
}

function त्रुटि_विश्लेषणम्(stderr_पाठः) {
  const त्रुटयः = [];
  const चेतावन्यः = [];
  const पङ्क्तयः = stderr_पाठः.split('\n');
  for (const पङ्क्तिः of पङ्क्तयः) {
    const मैच = पङ्क्तिः.match(/^[^:]+:(\d+):\d+:\s*(error|warning):\s*(.+)$/);
    if (मैच) {
      const वस्तु = { line: parseInt(मैच[1], 10), message: मैच[3].trim() };
      if (मैच[2] === 'error') त्रुटयः.push(वस्तु);
      else चेतावन्यः.push(वस्तु);
    }
  }
  return { त्रुटयः, चेतावन्यः };
}

async function सङ्कलन_प्रक्रिया(संहिता, लक्ष्यम्) {
  const कार्य_निर्देशिका = fs.mkdtempSync(path.join(os.tmpdir(), 'avr-'));
  const स्रोत_पथः = path.join(कार्य_निर्देशिका, 'main.c');
  const elf_पथः = path.join(कार्य_निर्देशिका, 'main.elf');
  const hex_पथः = path.join(कार्य_निर्देशिका, 'main.hex');

  try {
    fs.writeFileSync(स्रोत_पथः, संहिता, 'utf8');

    const संकलन = await आदेश_चालनम्('avr-gcc', [
      '-mmcu=' + लक्ष्यम्,
      '-Os', '-Wall', '-Wextra',
      '-DF_CPU=16000000UL',
      '-o', elf_पथः,
      स्रोत_पथः
    ]);

    const { त्रुटयः, चेतावन्यः } = त्रुटि_विश्लेषणम्(संकलन.stderr);

    if (संकलन.कूटः !== 0) {
      return { success: false, hex: null, asm: null, errors: त्रुटयः, warnings: चेतावन्यः, raw_stderr: संकलन.stderr };
    }

    const hex_फलम् = await आदेश_चालनम्('avr-objcopy', ['-O', 'ihex', elf_पथः, hex_पथः]);
    if (hex_फलम्.कूटः !== 0) {
      return { success: false, hex: null, asm: null, errors: [{ line: 0, message: 'objcopy failed: ' + hex_फलम्.stderr }], warnings: चेतावन्यः };
    }

    const hex_दत्तः = fs.readFileSync(hex_पथः, 'utf8');

    const asm_फलम् = await आदेश_चालनम्('avr-objdump', ['-d', '-S', elf_पथः]);
    const asm_दत्तः = asm_फलम्.stdout || '';

    return { success: true, hex: hex_दत्तः, asm: asm_दत्तः, errors: [], warnings: चेतावन्यः };
  } finally {
    try { fs.rmSync(कार्य_निर्देशिका, { recursive: true, force: true }); } catch (_) {}
  }
}

const सर्वरः = http.createServer(async (अनुरोधः, प्रतिक्रिया) => {
  const मूलम् = अनुमत_मूलम्(अनुरोधः.headers?.origin);
  const शीर्षकाणि = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (मूलम्) {
    शीर्षकाणि['Access-Control-Allow-Origin'] = मूलम्;
    शीर्षकाणि['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
    शीर्षकाणि['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    शीर्षकाणि['Vary'] = 'Origin';
  }

  const उत्तर = (स्थितिः, दत्तः) => {
    प्रतिक्रिया.writeHead(स्थितिः, शीर्षकाणि);
    प्रतिक्रिया.end(JSON.stringify(दत्तः));
  };

  if (अनुरोधः.method === 'OPTIONS') return उत्तर(204, {});

  const मार्गः = (अनुरोधः.url || '/').split('?')[0].replace(/\/+$/, '') || '/';

  if (अनुरोधः.method === 'GET' && मार्गः.endsWith('/health')) {
    return उत्तर(200, { ok: true, service: 'pivotvlsi-mcu-gcc' });
  }

  if (अनुरोधः.method === 'POST' && मार्गः.endsWith('/compile')) {
    try {
      const शरीरम् = await शरीर_पठनम्(अनुरोधः);
      const संहिता = String(शरीरम्.code || '');
      const लक्ष्यम् = String(शरीरम्.target || 'atmega328p');

      if (!संहिता.trim()) return उत्तर(400, { success: false, error: 'No source code provided.' });
      if (!अनुमत_लक्ष्याणि.includes(लक्ष्यम्)) {
        return उत्तर(400, { success: false, error: `Unsupported target: ${लक्ष्यम्}. Supported: ${अनुमत_लक्ष्याणि.join(', ')}` });
      }

      const फलम् = await सङ्कलन_प्रक्रिया(संहिता, लक्ष्यम्);
      return उत्तर(फलम्.success ? 200 : 422, फलम्);
    } catch (त्रुटिः) {
      return उत्तर(500, { success: false, error: त्रुटिः.message || 'Internal error' });
    }
  }

  return उत्तर(404, { error: 'Not found.' });
});

if (require.main === module) {
  सर्वरः.listen(पोर्ट, () => {
    console.log(`AVR GCC Compilation Service running on port ${पोर्ट}`);
  });
}

module.exports = { सङ्कलन_प्रक्रिया, त्रुटि_विश्लेषणम् };
