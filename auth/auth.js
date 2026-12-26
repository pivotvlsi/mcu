// PIVOT VLSI Embedded — Frontend Auth Helper & Login Page Controller (प्रमाणीकरण_नियन्त्रकः)
// Talks to the Zoho Catalyst Advanced I/O function backed by Catalyst NoSQL (`catalyst_auth/`).

(function () {
  // Set your deployed Zoho Catalyst Advanced I/O function URL here (no trailing slash), e.g.:
  // 'https://pivotvlsi-123456.catalystserverless.in/server/pivotvlsi_mcu_auth'
  const पूर्वनिर्धारित_एपीआई = 'https://pasupathi-vlsi-60087793496.development.catalystserverless.in/server/pivotvlsi_mcu_auth';
  const सत्र_कुञ्जी = 'pivotvlsi_auth_session';
  const एपीआई_कुञ्जी = 'pivotvlsi_auth_api';

  function एपीआई_आधारः() {
    const स्थानीय = (typeof localStorage !== 'undefined' && localStorage.getItem(एपीआई_कुञ्जी)) || '';
    return String(स्थानीय || पूर्वनिर्धारित_एपीआई).trim().replace(/\/+$/, '');
  }

  function सत्र_प्राप्तिः() {
    try {
      const कच्चा = localStorage.getItem(सत्र_कुञ्जी);
      if (!कच्चा) return null;
      const सत्रम् = JSON.parse(कच्चा);
      if (!सत्रम् || !सत्रम्.token || !सत्रम्.user || !सत्रम्.user.email) return null;
      return सत्रम्;
    } catch (_) {
      return null;
    }
  }

  function सत्र_संग्रहः(टोकन, उपयोगकर्ता) {
    try {
      localStorage.setItem(सत्र_कुञ्जी, JSON.stringify({ token: टोकन, user: उपयोगकर्ता }));
    } catch (_) { }
  }

  function सत्र_निर्गमनम्() {
    try {
      localStorage.removeItem(सत्र_कुञ्जी);
    } catch (_) { }
  }

  function सुरक्षित_पाठः(स) {
    return String(स || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function प्रवेश_मार्गः(आधार_कडी) {
    const वर्तमानम् = window.location.pathname + window.location.search;
    const गन्तव्यम् = आधार_कडी || 'auth/login.html';
    return `${गन्तव्यम्}?next=${encodeURIComponent(वर्तमानम्)}`;
  }

  function शीर्ष_पट्टिका_अद्यतनम्() {
    const स्थानानि = document.querySelectorAll('[data-auth-slot]');
    if (!स्थानानि.length) return;
    const सत्रम् = सत्र_प्राप्तिः();
    स्थानानि.forEach((स्थानम्) => {
      const कडी = स्थानम्.getAttribute('data-login-href') || 'auth/login.html';
      if (सत्रम्) {
        const नाम = सुरक्षित_पाठः(सत्रम्.user.name || सत्रम्.user.email);
        स्थानम्.innerHTML =
          `<span class="प्रयोक्ता-चिह्नम्" title="${सुरक्षित_पाठः(सत्रम्.user.email)}">${नाम}</span>` +
          `<button type="button" class="निर्गमन-बटन्" data-auth-logout>Sign Out</button>`;
        const ब = स्थानम्.querySelector('[data-auth-logout]');
        if (ब) {
          ब.addEventListener('click', () => {
            सत्र_निर्गमनम्();
            शीर्ष_पट्टिका_अद्यतनम्();
          });
        }
      } else {
        स्थानम्.innerHTML = `<a href="${प्रवेश_मार्गः(कडी)}" class="प्रवेश-शीर्ष-कडी">Sign In</a>`;
      }
    });
  }

  async function एपीआई_आह्वानम्(मार्गः, दत्तः) {
    const आधारः = एपीआई_आधारः();
    if (!आधारः) {
      throw new Error('Zoho Catalyst API URL is not configured yet. Deploy catalyst_auth/ and set पूर्वनिर्धारित_एपीआई in auth/auth.js.');
    }
    const उत्तरम् = await fetch(`${आधारः}${मार्गः}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(दत्तः)
    });
    const फलम् = await उत्तरम्.json().catch(() => ({}));
    if (!उत्तरम्.ok || !फलम्.ok) {
      throw new Error(फलम्.error || `Request failed (${उत्तरम्.status})`);
    }
    return फलम्;
  }

  function प्रवेश_पृष्ठ_आरम्भः() {
    const लॉगिन_प्रपत्रम् = document.getElementById('लॉगिन-प्रपत्रम्');
    const पञ्जीकरण_प्रपत्रम् = document.getElementById('पञ्जीकरण-प्रपत्रम्');
    if (!लॉगिन_प्रपत्रम् || !पञ्जीकरण_प्रपत्रम्) return;

    const सन्देशः = document.getElementById('प्रवेश-सन्देशः');
    const शीर्षकम् = document.getElementById('प्रवेश-शीर्षकम्');
    const उपशीर्षकम् = document.getElementById('प्रवेश-उपशीर्षकम्');
    const पटल_बटनानि = document.querySelectorAll('.प्रवेश-पटल-बटन्');

    const सन्देश_प्रदर्शनम् = (पाठः, प्रकारः = 'त्रुटिः') => {
      if (!सन्देशः) return;
      सन्देशः.textContent = पाठः;
      सन्देशः.className = `प्रवेश-सन्देशः ${प्रकारः}`;
      सन्देशः.hidden = !पाठः;
    };

    const पटल_परिवर्तनम् = (मोड) => {
      const लॉगिन = मोड === 'login';
      लॉगिन_प्रपत्रम्.hidden = !लॉगिन;
      पञ्जीकरण_प्रपत्रम्.hidden = लॉगिन;
      पटल_बटनानि.forEach((ब) => {
        const सक्रिय = ब.dataset.mode === मोड;
        ब.classList.toggle('सक्रिय-पटलम्', सक्रिय);
        ब.setAttribute('aria-selected', String(सक्रिय));
      });
      if (शीर्षकम्) शीर्षकम्.textContent = लॉगिन ? 'Welcome Back' : 'Create Account';
      if (उपशीर्षकम्) {
        उपशीर्षकम्.textContent = लॉगिन
          ? 'Sign in to sync your PIVOT VLSI Embedded profile, or continue using the simulator as a guest.'
          : 'Create your free PIVOT VLSI Embedded account backed by Zoho Catalyst NoSQL.';
      }
      सन्देश_प्रदर्शनम्('');
    };

    पटल_बटनानि.forEach((ब) => ब.addEventListener('click', () => पटल_परिवर्तनम्(ब.dataset.mode || 'login')));

    document.querySelectorAll('.कूटशब्द-दर्शकः').forEach((ब) => {
      ब.addEventListener('click', () => {
        const निवेशः = document.getElementById(ब.dataset.target);
        if (!निवेशः) return;
        const गुप्तम् = निवेशः.type === 'password';
        निवेशः.type = गुप्तम् ? 'text' : 'password';
        ब.textContent = गुप्तम् ? 'Hide' : 'Show';
      });
    });

    const गन्तव्यम्_प्राप्तिः = () => {
      const पैरा = new URLSearchParams(window.location.search).get('next') || '';
      if (पैरा && पैरा.startsWith('/') && !पैरा.startsWith('//')) return पैरा;
      return '../index.html';
    };

    लॉगिन_प्रपत्रम्.addEventListener('submit', async (घटना) => {
      घटना.preventDefault();
      सन्देश_प्रदर्शनम्('');
      const ईमेल = (document.getElementById('लॉगिन-ईमेल')?.value || '').trim();
      const कूटशब्दः = document.getElementById('लॉगिन-कूटशब्दः')?.value || '';
      if (!ईमेल || !कूटशब्दः) {
        return सन्देश_प्रदर्शनम्('Please enter both your email and password.');
      }
      const बटन् = document.getElementById('लॉगिन-प्रेषण-बटन्');
      if (बटन्) { बटन्.disabled = true; बटन्.textContent = 'Signing In...'; }
      try {
        const फलम् = await एपीआई_आह्वानम्('/login', { email: ईमेल, password: कूटशब्दः });
        सत्र_संग्रहः(फलम्.token, फलम्.user);
        सन्देश_प्रदर्शनम्(`Signed in as ${फलम्.user.name}. Redirecting...`, 'सफलता');
        setTimeout(() => { window.location.href = गन्तव्यम्_प्राप्तिः(); }, 600);
      } catch (त्रुटिः) {
        सन्देश_प्रदर्शनम्(त्रुटिः.message || 'Sign in failed.');
      } finally {
        if (बटन्) { बटन्.disabled = false; बटन्.textContent = 'Sign In'; }
      }
    });

    पञ्जीकरण_प्रपत्रम्.addEventListener('submit', async (घटना) => {
      घटना.preventDefault();
      सन्देश_प्रदर्शनम्('');
      const नाम = (document.getElementById('पञ्जीकरण-नाम')?.value || '').trim();
      const ईमेल = (document.getElementById('पञ्जीकरण-ईमेल')?.value || '').trim();
      const कूटशब्दः = document.getElementById('पञ्जीकरण-कूटशब्दः')?.value || '';
      const पुष्टिः = document.getElementById('पञ्जीकरण-पुष्टिः')?.value || '';
      if (नाम.length < 2) return सन्देश_प्रदर्शनम्('Please enter your name (at least 2 characters).');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ईमेल)) return सन्देश_प्रदर्शनम्('Please enter a valid email address.');
      if (कूटशब्दः.length < 8) return सन्देश_प्रदर्शनम्('Password must be at least 8 characters.');
      if (कूटशब्दः !== पुष्टिः) return सन्देश_प्रदर्शनम्('Passwords do not match.');

      const बटन् = document.getElementById('पञ्जीकरण-प्रेषण-बटन्');
      if (बटन्) { बटन्.disabled = true; बटन्.textContent = 'Creating Account...'; }
      try {
        const फलम् = await एपीआई_आह्वानम्('/signup', { name: नाम, email: ईमेल, password: कूटशब्दः });
        सत्र_संग्रहः(फलम्.token, फलम्.user);
        सन्देश_प्रदर्शनम्(`Account created for ${फलम्.user.name}. Redirecting...`, 'सफलता');
        setTimeout(() => { window.location.href = गन्तव्यम्_प्राप्तिः(); }, 600);
      } catch (त्रुटिः) {
        सन्देश_प्रदर्शनम्(त्रुटिः.message || 'Could not create account.');
      } finally {
        if (बटन्) { बटन्.disabled = false; बटन्.textContent = 'Create Account'; }
      }
    });

    // Forgot Password flow
    const विस्मृति_प्रपत्रम् = document.getElementById('विस्मृति-प्रपत्रम्');
    const विस्मृति_बटन् = document.getElementById('कूटशब्द-विस्मृति-बटन्');
    const विस्मृति_वापसी = document.getElementById('विस्मृति-वापसी-बटन्');
    const विस्मृति_प्रेषण = document.getElementById('विस्मृति-प्रेषण-बटन्');
    const विस्मृति_निर्देशः = document.getElementById('विस्मृति-निर्देशः');
    const ओटीपी_क्षेत्रम् = document.getElementById('विस्मृति-ओटीपी-क्षेत्रम्');
    const नव_कूट_क्षेत्रम् = document.getElementById('विस्मृति-नव-कूटशब्द-क्षेत्रम्');
    const पटल_सूचिः = document.querySelector('.प्रवेश-पटल-सूचिः');
    let विस्मृति_चरणम् = 'email';

    const विस्मृति_दृश्यम् = () => {
      लॉगिन_प्रपत्रम्.hidden = true;
      पञ्जीकरण_प्रपत्रम्.hidden = true;
      विस्मृति_प्रपत्रम्.hidden = false;
      if (पटल_सूचिः) पटल_सूचिः.hidden = true;
      if (शीर्षकम्) शीर्षकम्.textContent = 'Reset Password';
      if (उपशीर्षकम्) उपशीर्षकम्.textContent = 'We will send a 6-digit OTP to your email.';
      सन्देश_प्रदर्शनम्('');
      विस्मृति_चरणम् = 'email';
      ओटीपी_क्षेत्रम्.hidden = true;
      नव_कूट_क्षेत्रम्.hidden = true;
      विस्मृति_प्रेषण.textContent = 'Send OTP';
      विस्मृति_निर्देशः.textContent = 'Enter your email to receive a one-time password (OTP).';
    };

    if (विस्मृति_बटन्) {
      विस्मृति_बटन्.addEventListener('click', (e) => { e.preventDefault(); विस्मृति_दृश्यम्(); });
    }
    if (विस्मृति_वापसी) {
      विस्मृति_वापसी.addEventListener('click', (e) => {
        e.preventDefault();
        विस्मृति_प्रपत्रम्.hidden = true;
        if (पटल_सूचिः) पटल_सूचिः.hidden = false;
        पटल_परिवर्तनम्('login');
      });
    }

    if (विस्मृति_प्रपत्रम्) {
      विस्मृति_प्रपत्रम्.addEventListener('submit', async (घटना) => {
        घटना.preventDefault();
        सन्देश_प्रदर्शनम्('');
        const ईमेल = (document.getElementById('विस्मृति-ईमेल')?.value || '').trim();

        if (विस्मृति_चरणम् === 'email') {
          if (!ईमेल) return सन्देश_प्रदर्शनम्('Please enter your email address.');
          विस्मृति_प्रेषण.disabled = true;
          विस्मृति_प्रेषण.textContent = 'Sending...';
          try {
            await एपीआई_आह्वानम्('/forgot-password', { email: ईमेल });
            सन्देश_प्रदर्शनम्('OTP sent to your email. Check your inbox.', 'सफलता');
            विस्मृति_चरणम् = 'otp';
            ओटीपी_क्षेत्रम्.hidden = false;
            नव_कूट_क्षेत्रम्.hidden = false;
            विस्मृति_प्रेषण.textContent = 'Reset Password';
            विस्मृति_निर्देशः.textContent = 'Enter the OTP sent to your email and your new password.';
          } catch (त्रुटिः) {
            सन्देश_प्रदर्शनम्(त्रुटिः.message || 'Could not send OTP.');
          } finally {
            विस्मृति_प्रेषण.disabled = false;
            if (विस्मृति_चरणम् === 'email') विस्मृति_प्रेषण.textContent = 'Send OTP';
          }
        } else {
          const ओटीपी = (document.getElementById('विस्मृति-ओटीपी')?.value || '').trim();
          const नव_कूट = document.getElementById('विस्मृति-नव-कूटशब्दः')?.value || '';
          if (!ओटीपी || ओटीपी.length !== 6) return सन्देश_प्रदर्शनम्('Please enter the 6-digit OTP.');
          if (नव_कूट.length < 8) return सन्देश_प्रदर्शनम्('New password must be at least 8 characters.');
          विस्मृति_प्रेषण.disabled = true;
          विस्मृति_प्रेषण.textContent = 'Resetting...';
          try {
            const फलम् = await एपीआई_आह्वानम्('/reset-password', { email: ईमेल, otp: ओटीपी, password: नव_कूट });
            सन्देश_प्रदर्शनम्(फलम्.message || 'Password has been reset. You can now sign in.', 'सफलता');
            setTimeout(() => {
              विस्मृति_प्रपत्रम्.hidden = true;
              if (पटल_सूचिः) पटल_सूचिः.hidden = false;
              पटल_परिवर्तनम्('login');
            }, 2000);
          } catch (त्रुटिः) {
            सन्देश_प्रदर्शनम्(त्रुटिः.message || 'Could not reset password.');
          } finally {
            विस्मृति_प्रेषण.disabled = false;
            विस्मृति_प्रेषण.textContent = 'Reset Password';
          }
        }
      });
    }

    const मोड_पैरा = new URLSearchParams(window.location.search).get('mode');
    if (मोड_पैरा === 'signup') पटल_परिवर्तनम्('signup');
    if (मोड_पैरा === 'forgot') विस्मृति_दृश्यम्();
  }

  window.पीवोट_प्रमाणीकरणम् = {
    सत्र_प्राप्तिः,
    सत्र_संग्रहः,
    सत्र_निर्गमनम्,
    शीर्ष_पट्टिका_अद्यतनम्,
    एपीआई_आधारः
  };

  document.addEventListener('DOMContentLoaded', () => {
    शीर्ष_पट्टिका_अद्यतनम्();
    प्रवेश_पृष्ठ_आरम्भः();
  });
})();
