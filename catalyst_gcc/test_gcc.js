'use strict';

// Test cases for AVR GCC Compilation Service (GUI-ADR-029)

const assert = require('assert');
const { त्रुटि_विश्लेषणम् } = require('./index');

let पास = 0;
let असफल = 0;

function परीक्षणम्(नाम, कार्यम्) {
  try {
    कार्यम्();
    पास++;
    console.log(`  ✓ ${नाम}`);
  } catch (त्रुटिः) {
    असफल++;
    console.error(`  ✗ ${नाम}: ${त्रुटिः.message}`);
  }
}

console.log('AVR GCC Compilation Service Tests');
console.log('==================================');

// GCC-TC-001: Error parsing from stderr
परीक्षणम्('GCC-TC-001: Parse compilation errors', () => {
  const { त्रुटयः, चेतावन्यः } = त्रुटि_विश्लेषणम्(
    'main.c:5:3: error: expected \';\' before \'}\' token\n' +
    'main.c:10:7: warning: unused variable \'x\' [-Wunused-variable]\n'
  );
  assert.strictEqual(त्रुटयः.length, 1);
  assert.strictEqual(त्रुटयः[0].line, 5);
  assert.strictEqual(चेतावन्यः.length, 1);
  assert.strictEqual(चेतावन्यः[0].line, 10);
});

// GCC-TC-002: Empty stderr
परीक्षणम्('GCC-TC-002: Empty stderr returns no errors', () => {
  const { त्रुटयः, चेतावन्यः } = त्रुटि_विश्लेषणम्('');
  assert.strictEqual(त्रुटयः.length, 0);
  assert.strictEqual(चेतावन्यः.length, 0);
});

// GCC-TC-003: Multiple errors
परीक्षणम्('GCC-TC-003: Multiple errors parsed correctly', () => {
  const { त्रुटयः } = त्रुटि_विश्लेषणम्(
    'main.c:1:1: error: unknown type name \'foo\'\n' +
    'main.c:2:1: error: expected declaration\n' +
    'main.c:3:5: error: undeclared identifier\n'
  );
  assert.strictEqual(त्रुटयः.length, 3);
  assert.deepStrictEqual(त्रुटयः.map(त => त.line), [1, 2, 3]);
});

// GCC-TC-004: Warnings only
परीक्षणम्('GCC-TC-004: Warnings only, no errors', () => {
  const { त्रुटयः, चेतावन्यः } = त्रुटि_विश्लेषणम्(
    'main.c:7:3: warning: implicit declaration of function \'delay\'\n'
  );
  assert.strictEqual(त्रुटयः.length, 0);
  assert.strictEqual(चेतावन्यः.length, 1);
});

// GCC-TC-005: Non-matching lines ignored
परीक्षणम्('GCC-TC-005: Non-matching lines ignored', () => {
  const { त्रुटयः, चेतावन्यः } = त्रुटि_विश्लेषणम्(
    'In file included from main.c:1:\n' +
    '/usr/include/avr/io.h: some note\n' +
    'main.c:5:3: error: bad thing\n'
  );
  assert.strictEqual(त्रुटयः.length, 1);
  assert.strictEqual(चेतावन्यः.length, 0);
});

console.log(`\n${पास}/${पास + असफल} tests passed.`);
if (असफल > 0) process.exit(1);
