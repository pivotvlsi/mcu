// Intel HEX Loader (हेक्स_भारकः) — SIM-ADR-001
// Parses standard Intel .hex records into 32 KB ATmega328P Flash (Uint16Array)

export class हेक्स_भारकः {
  static विश्लेषणम्(हेक्स_पाठः, स्मृति_आकारः = 32768) {
    const स्मृतिः = new Uint8Array(स्मृति_आकारः);
    स्मृतिः.fill(0xFF);
    if (!हेक्स_पाठः || typeof हेक्स_पाठः !== 'string') {
      return { सफलः: false, त्रुटिः: 'Empty or invalid Intel HEX input' };
    }

    const पङ्क्तयः = हेक्स_पाठः.split(/\r?\n/);
    let उच्च_आधारः = 0;
    let बाइट_संख्या = 0;
    let समाप्ति_दृष्टा = false;

    for (let क्रमः = 0; क्रमः < पङ्क्तयः.length; क्रमः++) {
      const पङ्क्तिः = पङ्क्तयः[क्रमः].trim();
      if (!पङ्क्तिः) continue;
      if (पङ्क्तिः[0] !== ':' || पङ्क्तिः.length < 11) {
        return { सफलः: false, त्रुटिः: `Line ${क्रमः + 1}: Malformed Intel HEX record` };
      }

      const दैर्घ्यम् = parseInt(पङ्क्तिः.slice(1, 3), 16);
      const पता = parseInt(पङ्क्तिः.slice(3, 7), 16);
      const प्रकारः = parseInt(पङ्क्तिः.slice(7, 9), 16);
      const अपेक्षित_लम्बाई = 11 + दैर्घ्यम् * 2;
      if (Number.isNaN(दैर्घ्यम्) || Number.isNaN(पता) || Number.isNaN(प्रकारः) || पङ्क्तिः.length !== अपेक्षित_लम्बाई) {
        return { सफलः: false, त्रुटिः: `Line ${क्रमः + 1}: Invalid record length or hex digits` };
      }

      let योगः = दैर्घ्यम् + ((पता >> 8) & 0xFF) + (पता & 0xFF) + प्रकारः;
      const दत्तांशः = new Uint8Array(दैर्घ्यम्);
      for (let अ = 0; अ < दैर्घ्यम्; अ++) {
        const मानम् = parseInt(पङ्क्तिः.slice(9 + अ * 2, 11 + अ * 2), 16);
        if (Number.isNaN(मानम्)) {
          return { सफलः: false, त्रुटिः: `Line ${क्रमः + 1}: Invalid hex byte` };
        }
        दत्तांशः[अ] = मानम्;
        योगः += मानम्;
      }
      const जाँच_अङ्कः = parseInt(पङ्क्तिः.slice(9 + दैर्घ्यम् * 2, 11 + दैर्घ्यम् * 2), 16);
      if (((योगः + जाँच_अङ्कः) & 0xFF) !== 0) {
        return { सफलः: false, त्रुटिः: `Line ${क्रमः + 1}: Checksum mismatch` };
      }

      if (प्रकारः === 0x00) {
        const लक्ष्यः = उच्च_आधारः + पता;
        for (let अ = 0; अ < दैर्घ्यम्; अ++) {
          if (लक्ष्यः + अ < स्मृति_आकारः) {
            स्मृतिः[लक्ष्यः + अ] = दत्तांशः[अ];
            बाइट_संख्या++;
          }
        }
      } else if (प्रकारः === 0x01) {
        समाप्ति_दृष्टा = true;
        break;
      } else if (प्रकारः === 0x02 && दैर्घ्यम् === 2) {
        उच्च_आधारः = ((दत्तांशः[0] << 8) | दत्तांशः[1]) << 4;
      } else if (प्रकारः === 0x04 && दैर्घ्यम् === 2) {
        उच्च_आधारः = ((दत्तांशः[0] << 8) | दत्तांशः[1]) << 16;
      }
    }

    if (!समाप्ति_दृष्टा) {
      return { सफलः: false, त्रुटिः: 'Missing Intel HEX EOF record (:00000001FF)' };
    }

    return {
      सफलः: true,
      बाइट_संख्या,
      स्मृतिः,
      शब्द_स्मृतिः: new Uint16Array(स्मृतिः.buffer)
    };
  }
}
