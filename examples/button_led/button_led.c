/* Push Button (D2 / PD2) -> LED (D13 / PB5) */
#include <avr/io.h>

int main(void) {
    DDRB |= (1 << PB5);   /* D13 output */
    DDRD &= ~(1 << PD2);  /* D2 input */
    while (1) {
        if (PIND & (1 << PD2)) {
            PORTB |= (1 << PB5);
        } else {
            PORTB &= ~(1 << PB5);
        }
    }
}
