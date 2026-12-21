/* 4-Bit Binary Counter on D8..D11 (PB0..PB3) */
#include <avr/io.h>
#include <stdint.h>

int main(void) {
    DDRB |= 0x0F; /* PB0..PB3 outputs */
    uint8_t count = 0;
    while (1) {
        PORTB = count & 0x0F;
        count = (count + 1) & 0x0F;
        for (volatile uint16_t i = 0; i < 65000; i++) { }
    }
}
