/* 4-LED Running Light Chaser on D8..D11 (PB0..PB3) */
#include <avr/io.h>
#include <stdint.h>

int main(void) {
    DDRB |= 0x0F; /* PB0..PB3 outputs */
    uint8_t mask = 0x01;
    while (1) {
        PORTB = mask;
        for (volatile uint16_t i = 0; i < 65000; i++) { }
        mask <<= 1;
        if (mask == 0x10) mask = 0x01;
    }
}
