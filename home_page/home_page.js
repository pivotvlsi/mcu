// PivotVLSI Embedded Systems Course Home Page (पाठ्यक्रम_अनुप्रयोगः)

const पाठ्यक्रम_खण्डाः = [
  { id: 'm1', क्रमः: 'Module 01', शीर्षम्: 'AVR Architecture & GPIO', विवरणम्: 'Understand ATmega328P ports (DDRB/DDRD, PORTB/PORTD), pin directions, and driving digital outputs.' },
  { id: 'm2', क्रमः: 'Module 02', शीर्षम्: 'Digital Inputs & Push Buttons', विवरणम्: 'Read switches with PIND/PINB, wire pull-up/5V paths, and control LEDs dynamically in Embedded C.' },
  { id: 'm3', क्रमः: 'Module 03', शीर्षम्: '7/8-Segment LED Displays', विवरणम्: 'Map segment bitmaps (A–G + DP) to PORTD and build a 0–9 decimal counter with common-cathode wiring.' },
  { id: 'm4', क्रमः: 'Module 04', शीर्षम्: 'Power Rails & ERC/DRC', विवरणम्: 'Wire 3.3V, 5V, VIN, and GND properly and catch shorts, floating wires, and voltage mismatches.' },
  { id: 'm5', क्रमः: 'Module 05', शीर्षम्: 'UART Serial Communication', विवरणम्: 'Configure UBRR0, UCSR0B/C for 9600 baud 8N1 and stream live telemetry to the Serial Monitor.' },
  { id: 'm6', क्रमः: 'Module 06', शीर्षम्: 'Live Debugging & SRAM Watch', विवरणम्: 'Use single-stepping, source-line breakpoints, and SRAM watch variables to verify firmware behavior.' }
];

const प्रयोग_सूचिः = [
  { नाम: 'LED Blink (D13)', स्तरः: 'beginner', विवरणम्: 'Toggle D13 (PB5) in an infinite loop with an external LED and GND return.', ped: 'examples/led_blink/led_blink.ped', c: 'examples/led_blink/led_blink.c' },
  { नाम: 'Push Button → LED', स्तरः: 'beginner', विवरणम्: 'Read a 5V push button on D2 (PD2) and mirror its state onto an LED on D13.', ped: 'examples/button_led/button_led.ped', c: 'examples/button_led/button_led.c' },
  { नाम: 'Traffic Light Controller', स्तरः: 'beginner', विवरणम्: 'Cycle Red (D8), Green (D10), and Yellow (D9) LEDs using PORTB bitmasks.', ped: 'examples/traffic_light/traffic_light.ped', c: 'examples/traffic_light/traffic_light.c' },
  { नाम: '4-Bit Binary Counter', स्तरः: 'intermediate', विवरणम्: 'Count 0x0 to 0xF across four LEDs wired to D8–D11 (PB0–PB3).', ped: 'examples/binary_counter_4bit/binary_counter_4bit.ped', c: 'examples/binary_counter_4bit/binary_counter_4bit.c' },
  { नाम: '4-LED Running Chaser', स्तरः: 'intermediate', विवरणम्: 'Shift an active bit across D8–D11 to create a classic running-light chaser.', ped: 'examples/led_chaser/led_chaser.ped', c: 'examples/led_chaser/led_chaser.c' },
  { नाम: '8-Segment Counter (0–9)', स्तरः: 'intermediate', विवरणम्: 'Drive segments A–G + DP on PORTD with UART0 logging and SRAM watch variables.', ped: 'examples/seg8_counter/seg8_counter.ped', c: 'examples/seg8_counter/seg8_counter.c' }
];

const संचय_कुञ्जी = 'pivotvlsi_embedded_progress';

function पूर्ण_सूचि_प्राप्तिः() {
  try {
    return new Set(JSON.parse(localStorage.getItem(संचय_कुञ्जी) || '[]'));
  } catch (_) {
    return new Set();
  }
}

function पूर्ण_सूचि_संग्रहः(समूहः) {
  try {
    localStorage.setItem(संचय_कुञ्जी, JSON.stringify([...समूहः]));
  } catch (_) { }
}

function पाठ्यक्रम_प्रदर्शनम्() {
  const पात्रम् = document.getElementById('पाठ्यक्रम-सूचिः');
  const सूचकः = document.getElementById('प्रगति-सूचकः');
  if (!पात्रम्) return;
  const पूर्णम् = पूर्ण_सूचि_प्राप्तिः();
  if (सूचकः) सूचकः.textContent = `${पूर्णम्.size} / ${पाठ्यक्रम_खण्डाः.length} Completed`;
  पात्रम्.innerHTML = पाठ्यक्रम_खण्डाः.map((ख) => {
    const चिह्नम् = पूर्णम्.has(ख.id);
    return `
      <article class="पाठ-कार्ड ${चिह्नम् ? 'पूर्णम्' : ''}" data-id="${ख.id}">
        <div class="कार्ड-शीर्षम्">
          <span>${ख.क्रमः}</span>
          <span>${चिह्नम् ? '✓ Completed' : 'Mark complete'}</span>
        </div>
        <h3>${ख.शीर्षम्}</h3>
        <p>${ख.विवरणम्}</p>
      </article>
    `;
  }).join('');
  पात्रम्.querySelectorAll('.पाठ-कार्ड').forEach((कार्ड) => {
    कार्ड.addEventListener('click', () => {
      const परिचयः = कार्ड.dataset.id;
      const नव = पूर्ण_सूचि_प्राप्तिः();
      if (नव.has(परिचयः)) नव.delete(परिचयः);
      else नव.add(परिचयः);
      पूर्ण_सूचि_संग्रहः(नव);
      पाठ्यक्रम_प्रदर्शनम्();
    });
  });
}

function प्रयोग_प्रदर्शनम्(स्तर_छाननम् = 'all') {
  const पात्रम् = document.getElementById('प्रयोग-सूचिः');
  if (!पात्रम्) return;
  const चयनितम् = स्तर_छाननम् === 'all'
    ? प्रयोग_सूचिः
    : प्रयोग_सूचिः.filter((प्र) => प्र.स्तरः === स्तर_छाननम्);
  पात्रम्.innerHTML = चयनितम्.map((प्र) => `
    <article class="प्रयोग-कार्ड">
      <div class="कार्ड-शीर्षम्">
        <span>Arduino Uno</span>
        <span class="स्तर-पट्टिका">${प्र.स्तरः}</span>
      </div>
      <h3>${प्र.नाम}</h3>
      <p>${प्र.विवरणम्}</p>
      <div class="प्रयोग-क्रियाः">
        <a href="scripts/gui/mcu_gui.html">Open Simulator</a>
        <a href="${प्र.ped}" download>Download .ped</a>
        <a href="${प्र.c}" target="_blank">View C</a>
      </div>
    </article>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  पाठ्यक्रम_प्रदर्शनम्();
  प्रयोग_प्रदर्शनम्('all');
  document.querySelectorAll('.छानन-बटन्').forEach((बटन्) => {
    बटन्.addEventListener('click', () => {
      document.querySelectorAll('.छानन-बटन्').forEach((ख) => ख.classList.remove('सक्रिय-छाननम्'));
      बटन्.classList.add('सक्रिय-छाननम्');
      प्रयोग_प्रदर्शनम्(बटन्.dataset.level || 'all');
    });
  });
});
