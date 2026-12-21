
mcu-private\examples\seg8_counter\seg8_counter.elf:     file format elf32-avr


Disassembly of section .text:

00000000 <__vectors>:
   0:	0c 94 34 00 	jmp	0x68	; 0x68 <__ctors_end>
   4:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
   8:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
   c:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  10:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  14:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  18:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  1c:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  20:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  24:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  28:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  2c:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  30:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  34:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  38:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  3c:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  40:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  44:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  48:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  4c:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  50:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  54:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  58:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  5c:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  60:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>
  64:	0c 94 51 00 	jmp	0xa2	; 0xa2 <__bad_interrupt>

00000068 <__ctors_end>:
  68:	11 24       	eor	r1, r1
  6a:	1f be       	out	0x3f, r1	; 63
  6c:	cf ef       	ldi	r28, 0xFF	; 255
  6e:	d8 e0       	ldi	r29, 0x08	; 8
  70:	de bf       	out	0x3e, r29	; 62
  72:	cd bf       	out	0x3d, r28	; 61

00000074 <__do_copy_data>:
  74:	11 e0       	ldi	r17, 0x01	; 1
  76:	a0 e0       	ldi	r26, 0x00	; 0
  78:	b1 e0       	ldi	r27, 0x01	; 1
  7a:	ec ed       	ldi	r30, 0xDC	; 220
  7c:	f1 e0       	ldi	r31, 0x01	; 1
  7e:	02 c0       	rjmp	.+4      	; 0x84 <__do_copy_data+0x10>
  80:	05 90       	lpm	r0, Z+
  82:	0d 92       	st	X+, r0
  84:	a2 31       	cpi	r26, 0x12	; 18
  86:	b1 07       	cpc	r27, r17
  88:	d9 f7       	brne	.-10     	; 0x80 <__do_copy_data+0xc>

0000008a <__do_clear_bss>:
  8a:	21 e0       	ldi	r18, 0x01	; 1
  8c:	a2 e1       	ldi	r26, 0x12	; 18
  8e:	b1 e0       	ldi	r27, 0x01	; 1
  90:	01 c0       	rjmp	.+2      	; 0x94 <.do_clear_bss_start>

00000092 <.do_clear_bss_loop>:
  92:	1d 92       	st	X+, r1

00000094 <.do_clear_bss_start>:
  94:	a5 31       	cpi	r26, 0x15	; 21
  96:	b2 07       	cpc	r27, r18
  98:	e1 f7       	brne	.-8      	; 0x92 <.do_clear_bss_loop>
  9a:	0e 94 5a 00 	call	0xb4	; 0xb4 <main>
  9e:	0c 94 ec 00 	jmp	0x1d8	; 0x1d8 <_exit>

000000a2 <__bad_interrupt>:
  a2:	0c 94 00 00 	jmp	0	; 0x0 <__vectors>

000000a6 <uart_tx>:
    UCSR0B = (1 << TXEN0) | (1 << RXEN0);
    UCSR0C = (1 << UCSZ01) | (1 << UCSZ00); /* 8N1 */
}

static void uart_tx(char c) {
    while (!(UCSR0A & (1 << UDRE0))) { }
  a6:	90 91 c0 00 	lds	r25, 0x00C0	; 0x8000c0 <__DATA_REGION_ORIGIN__+0x60>
  aa:	95 ff       	sbrs	r25, 5
  ac:	fc cf       	rjmp	.-8      	; 0xa6 <uart_tx>
    UDR0 = (uint8_t)c;
  ae:	80 93 c6 00 	sts	0x00C6, r24	; 0x8000c6 <__DATA_REGION_ORIGIN__+0x66>
}
  b2:	08 95       	ret

000000b4 <main>:
    for (volatile uint32_t t = 0; t < 60000; t++) {
        __asm__ volatile ("nop");
    }
}

int main(void) {
  b4:	cf 93       	push	r28
  b6:	df 93       	push	r29
  b8:	00 d0       	rcall	.+0      	; 0xba <main+0x6>
  ba:	00 d0       	rcall	.+0      	; 0xbc <main+0x8>
  bc:	cd b7       	in	r28, 0x3d	; 61
  be:	de b7       	in	r29, 0x3e	; 62
    DDRD = 0xFF;        /* D0..D7 as outputs for 8-segment (A..G + DP) */
  c0:	8f ef       	ldi	r24, 0xFF	; 255
  c2:	8a b9       	out	0x0a, r24	; 10
    DDRB |= (1 << PB5); /* D13 heartbeat LED output */
  c4:	25 9a       	sbi	0x04, 5	; 4
/* Debug-inspectable global state in SRAM */
volatile uint8_t  current_digit = 0;
volatile uint16_t step_count    = 0;

static void uart_init(void) {
    UBRR0H = 0;
  c6:	10 92 c5 00 	sts	0x00C5, r1	; 0x8000c5 <__DATA_REGION_ORIGIN__+0x65>
    UBRR0L = 103;                       /* 9600 baud @ 16 MHz */
  ca:	87 e6       	ldi	r24, 0x67	; 103
  cc:	80 93 c4 00 	sts	0x00C4, r24	; 0x8000c4 <__DATA_REGION_ORIGIN__+0x64>
    UCSR0B = (1 << TXEN0) | (1 << RXEN0);
  d0:	88 e1       	ldi	r24, 0x18	; 24
  d2:	80 93 c1 00 	sts	0x00C1, r24	; 0x8000c1 <__DATA_REGION_ORIGIN__+0x61>
    UCSR0C = (1 << UCSZ01) | (1 << UCSZ00); /* 8N1 */
  d6:	86 e0       	ldi	r24, 0x06	; 6
  d8:	80 93 c2 00 	sts	0x00C2, r24	; 0x8000c2 <__DATA_REGION_ORIGIN__+0x62>

    while (1) {
        uint8_t d = current_digit;
        /* Light segments A..G, plus DP (bit 7) on odd digits */
        PORTD = SEG_DIGITS[d] | ((d & 1) ? 0x80 : 0x00);
        PORTB ^= (1 << PB5);            /* Toggle D13 heartbeat */
  dc:	20 e2       	ldi	r18, 0x20	; 32
  de:	d2 2e       	mov	r13, r18
        uart_print_digit(d);            /* Log to Serial Monitor */

        step_count++;
        current_digit = (d + 1) % 10;
  e0:	3a e0       	ldi	r19, 0x0A	; 10
  e2:	e3 2e       	mov	r14, r19
  e4:	f1 2c       	mov	r15, r1
    DDRD = 0xFF;        /* D0..D7 as outputs for 8-segment (A..G + DP) */
    DDRB |= (1 << PB5); /* D13 heartbeat LED output */
    uart_init();

    while (1) {
        uint8_t d = current_digit;
  e6:	c0 90 14 01 	lds	r12, 0x0114	; 0x800114 <current_digit>
        /* Light segments A..G, plus DP (bit 7) on odd digits */
        PORTD = SEG_DIGITS[d] | ((d & 1) ? 0x80 : 0x00);
  ea:	0c 2d       	mov	r16, r12
  ec:	10 e0       	ldi	r17, 0x00	; 0
  ee:	f8 01       	movw	r30, r16
  f0:	e0 50       	subi	r30, 0x00	; 0
  f2:	ff 4f       	sbci	r31, 0xFF	; 255
  f4:	98 01       	movw	r18, r16
  f6:	36 95       	lsr	r19
  f8:	32 2f       	mov	r19, r18
  fa:	22 27       	eor	r18, r18
  fc:	37 95       	ror	r19
  fe:	27 95       	ror	r18
 100:	80 81       	ld	r24, Z
 102:	82 2b       	or	r24, r18
 104:	8b b9       	out	0x0b, r24	; 11
        PORTB ^= (1 << PB5);            /* Toggle D13 heartbeat */
 106:	85 b1       	in	r24, 0x05	; 5
 108:	8d 25       	eor	r24, r13
 10a:	85 b9       	out	0x05, r24	; 5
 10c:	9a e0       	ldi	r25, 0x0A	; 10
 10e:	a9 2e       	mov	r10, r25
 110:	91 e0       	ldi	r25, 0x01	; 1
 112:	b9 2e       	mov	r11, r25
    UDR0 = (uint8_t)c;
}

static void uart_print_digit(uint8_t d) {
    const char *prefix = "Digit: ";
    while (*prefix) {
 114:	f5 01       	movw	r30, r10
 116:	81 91       	ld	r24, Z+
 118:	5f 01       	movw	r10, r30
 11a:	81 11       	cpse	r24, r1
 11c:	32 c0       	rjmp	.+100    	; 0x182 <main+0xce>
        uart_tx(*prefix++);
    }
    uart_tx((char)('0' + d));
 11e:	80 e3       	ldi	r24, 0x30	; 48
 120:	8c 0d       	add	r24, r12
 122:	0e 94 53 00 	call	0xa6	; 0xa6 <uart_tx>
    uart_tx('\n');
 126:	8a e0       	ldi	r24, 0x0A	; 10
 128:	0e 94 53 00 	call	0xa6	; 0xa6 <uart_tx>
        /* Light segments A..G, plus DP (bit 7) on odd digits */
        PORTD = SEG_DIGITS[d] | ((d & 1) ? 0x80 : 0x00);
        PORTB ^= (1 << PB5);            /* Toggle D13 heartbeat */
        uart_print_digit(d);            /* Log to Serial Monitor */

        step_count++;
 12c:	80 91 12 01 	lds	r24, 0x0112	; 0x800112 <__data_end>
 130:	90 91 13 01 	lds	r25, 0x0113	; 0x800113 <__data_end+0x1>
 134:	01 96       	adiw	r24, 0x01	; 1
 136:	90 93 13 01 	sts	0x0113, r25	; 0x800113 <__data_end+0x1>
 13a:	80 93 12 01 	sts	0x0112, r24	; 0x800112 <__data_end>
        current_digit = (d + 1) % 10;
 13e:	c8 01       	movw	r24, r16
 140:	01 96       	adiw	r24, 0x01	; 1
 142:	b7 01       	movw	r22, r14
 144:	0e 94 c4 00 	call	0x188	; 0x188 <__divmodhi4>
 148:	80 93 14 01 	sts	0x0114, r24	; 0x800114 <current_digit>
    uart_tx((char)('0' + d));
    uart_tx('\n');
}

static void delay_loop(void) {
    for (volatile uint32_t t = 0; t < 60000; t++) {
 14c:	19 82       	std	Y+1, r1	; 0x01
 14e:	1a 82       	std	Y+2, r1	; 0x02
 150:	1b 82       	std	Y+3, r1	; 0x03
 152:	1c 82       	std	Y+4, r1	; 0x04
 154:	89 81       	ldd	r24, Y+1	; 0x01
 156:	9a 81       	ldd	r25, Y+2	; 0x02
 158:	ab 81       	ldd	r26, Y+3	; 0x03
 15a:	bc 81       	ldd	r27, Y+4	; 0x04
 15c:	80 36       	cpi	r24, 0x60	; 96
 15e:	9a 4e       	sbci	r25, 0xEA	; 234
 160:	a1 05       	cpc	r26, r1
 162:	b1 05       	cpc	r27, r1
 164:	08 f0       	brcs	.+2      	; 0x168 <main+0xb4>
 166:	bf cf       	rjmp	.-130    	; 0xe6 <main+0x32>
        __asm__ volatile ("nop");
 168:	00 00       	nop
    uart_tx((char)('0' + d));
    uart_tx('\n');
}

static void delay_loop(void) {
    for (volatile uint32_t t = 0; t < 60000; t++) {
 16a:	89 81       	ldd	r24, Y+1	; 0x01
 16c:	9a 81       	ldd	r25, Y+2	; 0x02
 16e:	ab 81       	ldd	r26, Y+3	; 0x03
 170:	bc 81       	ldd	r27, Y+4	; 0x04
 172:	01 96       	adiw	r24, 0x01	; 1
 174:	a1 1d       	adc	r26, r1
 176:	b1 1d       	adc	r27, r1
 178:	89 83       	std	Y+1, r24	; 0x01
 17a:	9a 83       	std	Y+2, r25	; 0x02
 17c:	ab 83       	std	Y+3, r26	; 0x03
 17e:	bc 83       	std	Y+4, r27	; 0x04
 180:	e9 cf       	rjmp	.-46     	; 0x154 <main+0xa0>
}

static void uart_print_digit(uint8_t d) {
    const char *prefix = "Digit: ";
    while (*prefix) {
        uart_tx(*prefix++);
 182:	0e 94 53 00 	call	0xa6	; 0xa6 <uart_tx>
 186:	c6 cf       	rjmp	.-116    	; 0x114 <main+0x60>

00000188 <__divmodhi4>:
 188:	97 fb       	bst	r25, 7
 18a:	07 2e       	mov	r0, r23
 18c:	16 f4       	brtc	.+4      	; 0x192 <__divmodhi4+0xa>
 18e:	00 94       	com	r0
 190:	07 d0       	rcall	.+14     	; 0x1a0 <__divmodhi4_neg1>
 192:	77 fd       	sbrc	r23, 7
 194:	09 d0       	rcall	.+18     	; 0x1a8 <__divmodhi4_neg2>
 196:	0e 94 d8 00 	call	0x1b0	; 0x1b0 <__udivmodhi4>
 19a:	07 fc       	sbrc	r0, 7
 19c:	05 d0       	rcall	.+10     	; 0x1a8 <__divmodhi4_neg2>
 19e:	3e f4       	brtc	.+14     	; 0x1ae <__divmodhi4_exit>

000001a0 <__divmodhi4_neg1>:
 1a0:	90 95       	com	r25
 1a2:	81 95       	neg	r24
 1a4:	9f 4f       	sbci	r25, 0xFF	; 255
 1a6:	08 95       	ret

000001a8 <__divmodhi4_neg2>:
 1a8:	70 95       	com	r23
 1aa:	61 95       	neg	r22
 1ac:	7f 4f       	sbci	r23, 0xFF	; 255

000001ae <__divmodhi4_exit>:
 1ae:	08 95       	ret

000001b0 <__udivmodhi4>:
 1b0:	aa 1b       	sub	r26, r26
 1b2:	bb 1b       	sub	r27, r27
 1b4:	51 e1       	ldi	r21, 0x11	; 17
 1b6:	07 c0       	rjmp	.+14     	; 0x1c6 <__udivmodhi4_ep>

000001b8 <__udivmodhi4_loop>:
 1b8:	aa 1f       	adc	r26, r26
 1ba:	bb 1f       	adc	r27, r27
 1bc:	a6 17       	cp	r26, r22
 1be:	b7 07       	cpc	r27, r23
 1c0:	10 f0       	brcs	.+4      	; 0x1c6 <__udivmodhi4_ep>
 1c2:	a6 1b       	sub	r26, r22
 1c4:	b7 0b       	sbc	r27, r23

000001c6 <__udivmodhi4_ep>:
 1c6:	88 1f       	adc	r24, r24
 1c8:	99 1f       	adc	r25, r25
 1ca:	5a 95       	dec	r21
 1cc:	a9 f7       	brne	.-22     	; 0x1b8 <__udivmodhi4_loop>
 1ce:	80 95       	com	r24
 1d0:	90 95       	com	r25
 1d2:	bc 01       	movw	r22, r24
 1d4:	cd 01       	movw	r24, r26
 1d6:	08 95       	ret

000001d8 <_exit>:
 1d8:	f8 94       	cli

000001da <__stop_program>:
 1da:	ff cf       	rjmp	.-2      	; 0x1da <__stop_program>
