/* Traffic Light Controller: D8=Red (PB0), D9=Yellow (PB1), D10=Green (PB2) */
#include <avr/io.h>
#include <stdint.h>

static void delay_step(void) {
    for (volatile uint16_t i = 0; i < 65000; i++) { }
}

int main(void) {
    DDRB |= 0x07; /* PB0..PB2 outputs */
    while (1) {
        PORTB = 0x01; /* Red */
        delay_step();
        PORTB = 0x04; /* Green */
        delay_step();
        PORTB = 0x02; /* Yellow */
        delay_step();
    }
}
