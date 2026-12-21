/*
 * 8-Segment LED Display 0-9 Counter (ATmega328P / Arduino Uno)
 *
 * Wiring (matches the built-in "Examples -> 8-Segment Counter (0-9)" circuit):
 *   D0..D6 (PD0..PD6) -> 8-Segment pins A, B, C, D, E, F, G
 *   D7     (PD7)      -> 8-Segment pin DP (decimal point, lights on odd digits)
 *   COM / COM2        -> GND
 *   D13    (PB5)      -> On-board heartbeat LED (toggles each count)
 *
 * Features:
 *   - Cycles digits 0..9 on a common-cathode 8-segment display
 *   - Logs "Digit: X\n" over UART0 (9600 baud, 8N1) to the Serial Monitor
 *   - Keeps volatile globals `current_digit` and `step_count` in SRAM for debugging
 */

#include <avr/io.h>
#include <stdint.h>

/* Common-cathode 7-segment bitmaps (bit0=A .. bit6=G) */
static const uint8_t SEG_DIGITS[10] = {
    0x3F, /* 0: A B C D E F     */
    0x06, /* 1:   B C           */
    0x5B, /* 2: A B   D E   G   */
    0x4F, /* 3: A B C D     G   */
    0x66, /* 4:   B C     F G   */
    0x6D, /* 5: A   C D   F G   */
    0x7D, /* 6: A   C D E F G   */
    0x07, /* 7: A B C           */
    0x7F, /* 8: A B C D E F G   */
    0x6F  /* 9: A B C D   F G   */
};

/* Debug-inspectable global state in SRAM */
volatile uint8_t  current_digit = 0;
volatile uint16_t step_count    = 0;

static void uart_init(void) {
    UBRR0H = 0;
    UBRR0L = 103;                           /* 9600 baud @ 16 MHz */
    UCSR0B = (1 << TXEN0) | (1 << RXEN0);
    UCSR0C = (1 << UCSZ01) | (1 << UCSZ00); /* 8N1 */
}

static void uart_tx(char c) {
    while (!(UCSR0A & (1 << UDRE0))) { }
    UDR0 = (uint8_t)c;
}

static void uart_print_digit(uint8_t d) {
    const char *prefix = "Digit: ";
    while (*prefix) {
        uart_tx(*prefix++);
    }
    uart_tx((char)('0' + d));
    uart_tx('\n');
}

static void delay_loop(void) {
    for (volatile uint32_t t = 0; t < 60000; t++) {
        __asm__ volatile ("nop");
    }
}

int main(void) {
    DDRD = 0xFF;        /* D0..D7 as outputs for 8-segment (A..G + DP) */
    DDRB |= (1 << PB5); /* D13 heartbeat LED output */
    uart_init();

    while (1) {
        uint8_t d = current_digit;
        /* Light segments A..G, plus DP (bit 7) on odd digits */
        PORTD = SEG_DIGITS[d] | ((d & 1) ? 0x80 : 0x00);
        PORTB ^= (1 << PB5);            /* Toggle D13 heartbeat */
        uart_print_digit(d);            /* Log to Serial Monitor */

        step_count++;
        current_digit = (d + 1) % 10;
        delay_loop();
    }
}
