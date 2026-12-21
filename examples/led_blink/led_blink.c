/* LED Blink on D13 (PB5) — ATmega328P / Arduino Uno */
#include <avr/io.h>
#include <stdint.h>

int main(void) {
    DDRB |= (1 << PB5);
    while (1) {
        PORTB ^= (1 << PB5);
        for (volatile uint16_t i = 0; i < 65000; i++) { }
    }
}
