# Embedded C to AVR Intel `.hex` Compiler Architecture

> **Governance**: All architecture and design documentation is written in **English**. All internal C++ variable, function, class, and identifier names follow [AGENTS.md](../../AGENTS.md) and are written in **Sanskrit Devanagari script** (UTF-8 source files, supported by C++17/C++20 in GCC/Clang/MSVC).

---

## 1. Overview

This document defines the architecture of our from-scratch **C++ Embedded C Compiler & AVR Assembler** targeting the **ATmega328P (Arduino Uno)**. It compiles Embedded C source files (`.c`) into ATmega328P Assembly (`.s`), encodes them into little-endian AVR machine code, and outputs standard **Intel `.hex`** files ready for our browser Web Worker simulator ([backend_arch.md](../backend_arch/backend_arch.md)).

---

## 2. Compilation Pipeline

```mermaid
flowchart TD
    SRC["Embedded C Source (.c)"]
    PRE["1. Preprocessor (पूर्वसंसाधकः)<br/>#define, #include, comments"]
    LEX["2. Lexer (शब्दविश्लेषकः)<br/>Token stream + line numbers"]
    PAR["3. Parser (वाक्यविश्लेषकः)<br/>Recursive-descent AST"]
    SEM["4. Semantic Analyzer (अर्थविश्लेषकः)<br/>Types, scopes, constant folding"]
    IR["5. IR & Register Allocator (मध्यरूप_निर्माता)<br/>Three-address IR -> R0-R31"]
    GEN["6. AVR Code Generator (संकेत_उत्पादकः)<br/>ATmega328P Assembly (.s)"]
    ASM["7. Two-Pass AVR Assembler (संकलकः)<br/>Label resolution -> 16/32-bit opcodes"]
    HEX["8. Intel HEX & Debug Map (हेक्स_लेखकः)<br/>.hex + .map.json (C line <-> PC)"]

    SRC --> PRE --> LEX --> PAR --> SEM --> IR --> GEN --> ASM --> HEX
```

---

## 3. Architecture Decision Records (ADRs)

### CMP-ADR-001: From-Scratch C++17/20 Implementation
- **Decision**: Build the compiler as a standalone **C++17/20** CLI tool with zero third-party compiler dependencies (`avr-gcc` not required).
- **Rationale**: Exact fixed-width integer types (`uint8_t`, `int16_t`, `uint16_t`, `uint32_t`), strong compile-time type safety for deep AST/IR trees, fast local execution, and a clean future path to **WebAssembly (Emscripten)** if in-browser compilation is desired later.

### CMP-ADR-002: Target Architecture — ATmega328P (AVR5)
- **Flash**: 32 KB (`16,384` × 16-bit instruction words, word-addressed `0x0000–0x3FFF`, byte-addressed `0x0000–0x7FFF` in Intel `.hex`).
- **SRAM**: 2 KB (`0x0100–0x08FF`); startup prologue initializes `SP` (`SPH:SPL`) to `RAMEND` (`0x08FF`) and clears `R1` to `0`.
- **I/O Space**: Standard I/O `0x00–0x3F` (data-space `0x20–0x5F`) including `DDRB/C/D`, `PORTB/C/D`, `PINB/C/D`, `SREG`, `SPL`, `SPH`.
- **Core Instruction Set (Phase 1)**:
  - Data transfer: `LDI`, `MOV`, `MOVW`, `LD`, `ST`, `LDS`, `STS`, `IN`, `OUT`, `PUSH`, `POP`
  - Bit / I/O: `SBI`, `CBI`, `SBIC`, `SBIS`
  - ALU: `ADD`, `ADC`, `SUB`, `SUBI`, `SBC`, `AND`, `ANDI`, `OR`, `ORI`, `EOR`, `COM`, `NEG`, `INC`, `DEC`, `LSL`, `LSR`, `ASR`, `CP`, `CPI`, `CPC`
  - Control flow: `RJMP`, `JMP`, `RCALL`, `CALL`, `RET`, `RETI`, `BREQ`, `BRNE`, `BRLT`, `BRGE`, `BRSH`, `BRLO`, `NOP`

### CMP-ADR-003: Two-Stage Backend (AVR Assembly `.s` → Two-Pass Assembler → `.hex`)
- **Decision**: Always emit human-readable ATmega328P Assembly (`.s`) as an explicit intermediate artifact, then assemble it with our own Two-Pass Assembler (`संकलकः`).
- **Rationale**:
  - Makes debugging code generation transparent (users and tests can inspect `.s` directly).
  - Allows testing the Assembler independently before the full C front end is complete.
  - **Pass 1**: Computes exact Flash word address for every label and instruction (`1` word for 16-bit opcodes, `2` words for 32-bit `LDS`/`STS`/`JMP`/`CALL`).
  - **Pass 2**: Resolves relative branch/jump offsets (`RJMP`, `RCALL`, `BRxx`) and encodes each instruction into little-endian bytes, then writes standard Intel `.hex` (`:LLAAAATT[DD...]CC` + `:00000001FF`).

### CMP-ADR-004: Register Allocation & Calling Convention
- `R1`: Always `0` (zero register).
- `R0`: Temporary scratch register.
- `R18–R25`: Caller-saved working registers; function arguments and return values pass in `R24:R25` (16-bit) / `R24` (8-bit), `R22:R23`, `R20:R21`.
- `R2–R17`: Callee-saved registers.
- `R26:R27` (`X`), `R28:R29` (`Y` — frame pointer), `R30:R31` (`Z` — indirect/flash pointer).

### CMP-ADR-005: Source-Level Debug Map (`.map.json`)
- **Decision**: Alongside `.hex`, `हेक्स_लेखकः` optionally emits a JSON map linking each C source line number to its starting Flash `PC` address.
- **Rationale**: Integrates directly with `SIM-ADR-006` in [backend_arch.md](../backend_arch/backend_arch.md) so the browser Debug tab can support C-line breakpoints and current-line highlighting.

### CMP-ADR-006: Test-Driven Validation
- **Assembler Tests**: Golden instruction-to-opcode and `.hex` checksum tests.
- **C Compiler Tests**: Incremental pass rate against the 220 open-source tests in [tests/compiler/c-testsuite](../../tests/compiler/c-testsuite/tests/single-exec) plus Embedded AVR LED Blink / GPIO register tests (`DDRB`, `PORTB`, delay loops).

---

## 4. Planned Directory & Module Layout (`compiler/`)

| File | Primary Class / Component (Devanagari) | Responsibility |
| :--- | :--- | :--- |
| `compiler/src/preprocessor.hpp/.cpp` | `पूर्वसंसाधकः` | `#define`, `#include`, comment stripping |
| `compiler/src/lexer.hpp/.cpp` | `शब्दविश्लेषकः`, `टोकनम्` | Tokenization with file/line tracking |
| `compiler/src/ast.hpp` | `वृक्ष_ग्रन्थिः` | AST node hierarchy |
| `compiler/src/parser.hpp/.cpp` | `वाक्यविश्लेषकः` | Recursive-descent C parser |
| `compiler/src/sema.hpp/.cpp` | `अर्थविश्लेषकः` | Symbol table, type checking, constant folding |
| `compiler/src/ir.hpp/.cpp` | `मध्यरूप_निर्माता` | Three-address IR & register allocation |
| `compiler/src/codegen_avr.hpp/.cpp` | `संकेत_उत्पादकः` | IR → ATmega328P Assembly (`.s`) |
| `compiler/src/assembler_avr.hpp/.cpp` | `संकलकः` | Two-pass AVR Assembler → machine code bytes |
| `compiler/src/hex_writer.hpp/.cpp` | `हेक्स_लेखकः` | Intel `.hex` formatter & `.map.json` emitter |
| `compiler/src/main.cpp` | `मुख्यम्` (CLI entry) | CLI driver (`-S`, `-o`, `--map`) |

---

## 5. Phased Implementation Plan

- **Phase 1 (AVR Assembler + Minimal Embedded C for LED Blink)**:
  - Build `संकलकः` (Two-Pass AVR Assembler) + `हेक्स_लेखकः` (Intel `.hex` writer) with unit tests.
  - Build minimal `पूर्वसंसाधकः`, `शब्दविश्लेषकः`, `वाक्यविश्लेषकः`, `संकेत_उत्पादकः` supporting `int`/`uint8_t`, `volatile` memory-mapped I/O (`DDRB`, `PORTB`), `while`/`for`/`if`, bitwise ops (`|=`, `&=`, `^=`, `<<`), and functions — enough to compile a real **Arduino Uno LED Blink** program to `.hex`.
- **Phase 2 (Core C Language & `c-testsuite`)**:
  - Local/global variables, pointers, arrays, recursion, `switch`, `break`/`continue`, signed/unsigned 8-bit & 16-bit arithmetic.
  - Run automated regression against `tests/compiler/c-testsuite/`.
- **Phase 3 (Advanced C & Optimizations)**:
  - `struct`/`union`/`enum`, `typedef`, function pointers, peephole AVR optimizations (`SBI`/`CBI`), and optional Emscripten WASM build.

---

## 6. User Prompts Log

| # | Date / Time | User Prompt (Verbatim) | Resulting Architecture Decision |
| :---: | :--- | :--- | :--- |
| 1 | 2026-12-20 09:34 | `first we shall create compiler. create a seperate doc for that arch` | Created `docs/compiler_arch/compiler_arch.md` (`CMP-ADR-001`–`006`, pipeline, module layout, and 3-phase plan). |
