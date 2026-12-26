'use strict';

// Unit tests for Zoho Catalyst NoSQL Auth Service (catalyst_auth/index.js)
const assert = require('assert');
process.env.AUTH_TOKEN_SECRET = 'test-secret-key-for-unit-tests-only-1234567890';
process.env.ALLOWED_ORIGINS = 'https://embedded.pivotvlsi.in,http://localhost:8080';

const { Readable } = require('stream');
const {
  अनुरोध_प्रबन्धनम्,
  कूटशब्द_निर्माणम्,
  कूटशब्द_सत्यापनम्,
  टोकन_निर्माणम्,
  टोकन_सत्यापनम्,
  पंक्ति_निष्कर्षणम्,
  स्ट्रैटस_कुञ्जी,
  धारा_पठनम्
} = require('./index.js');

function नकली_भण्डारः() {
  const तालिका = new Map();
  const परियोजनाः = new Map();
  return {
    async उपयोगकर्ता_प्राप्तिः(ईमेल) {
      return तालिका.get(ईमेल) || null;
    },
    async उपयोगकर्ता_संग्रहः(विवरणम्) {
      तालिका.set(विवरणम्.email, विवरणम्);
    },
    async उपयोगकर्ता_अद्यतनम_(ईमेल, क्षेत्राणि) {
      const उ = तालिका.get(ईमेल);
      if (उ) Object.assign(उ, क्षेत्राणि);
    },
    async परियोजना_सूचिः(ईमेल) {
      return [...परियोजनाः.values()].filter(प => प.email === ईमेल).map(प => ({ id: प.id, name: प.name, updated_at: प.updated_at }));
    },
    async परियोजना_संग्रहः(ईमेल, आईडी, दत्तः) {
      परियोजनाः.set(`${ईमेल}:${आईडी}`, { email: ईमेल, id: आईडी, name: दत्तः.meta?.name || 'Untitled', ped_data: JSON.stringify(दत्तः), updated_at: new Date().toISOString() });
    },
    async परियोजना_प्राप्तिः(ईमेल, आईडी) {
      const प = परियोजनाः.get(`${ईमेल}:${आईडी}`);
      return प ? JSON.parse(प.ped_data) : null;
    },
    async परियोजना_अद्यतनम्(ईमेल, आईडी, दत्तः) {
      const कुञ्जी = `${ईमेल}:${आईडी}`;
      if (परियोजनाः.has(कुञ्जी)) {
        const प = परियोजनाः.get(कुञ्जी);
        प.ped_data = JSON.stringify(दत्तः);
        प.name = दत्तः.meta?.name || प.name;
        प.updated_at = new Date().toISOString();
      }
    },
    async परियोजना_विलोपनम्(ईमेल, आईडी) {
      परियोजनाः.delete(`${ईमेल}:${आईडी}`);
    }
  };
}

function नकली_प्रतिक्रिया() {
  const उत्तरम् = { status: 0, headers: {}, body: null };
  return {
    writeHead(स्थितिः, शीर्षकाणि) { उत्तरम्.status = स्थितिः; उत्तरम्.headers = शीर्षकाणि; },
    end(पाठः) { उत्तरम्.body = पाठः ? JSON.parse(पाठः) : null; },
    उत्तरम्
  };
}

async function परीक्षा_चालनम्() {
  // 1. Password hashing & timing-safe verification
  const { लवणम्, सारांशः } = कूटशब्द_निर्माणम्('SuperSecret123');
  assert.strictEqual(कूटशब्द_सत्यापनम्('SuperSecret123', लवणम्, सारांशः), true, 'Valid password must verify');
  assert.strictEqual(कूटशब्द_सत्यापनम्('WrongPassword', लवणम्, सारांशः), false, 'Wrong password must fail');

  // 2. Token signing & tamper detection
  const टोकन = टोकन_निर्माणम्({ email: 'student@pivotvlsi.in', name: 'Asha' });
  const विवरणम् = टोकन_सत्यापनम्(टोकन);
  assert.strictEqual(विवरणम्.email, 'student@pivotvlsi.in');
  assert.strictEqual(टोकन_सत्यापनम्(टोकन + 'x'), null, 'Tampered token must be rejected');

  // 3. Zoho NoSQL typed attribute unwrapping
  const पंक्तिः = पंक्ति_निष्कर्षणम्({
    get: [{ email: { S: 'a@b.com' }, name: { S: 'Ravi' }, password_hash: { S: 'h' }, password_salt: { S: 's' } }]
  });
  assert.strictEqual(पंक्तिः.email, 'a@b.com');
  assert.strictEqual(पंक्तिः.name, 'Ravi');

  const भण्डारः = नकली_भण्डारः();

  // 4. CORS preflight
  let प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'OPTIONS', url: '/login', headers: { origin: 'https://embedded.pivotvlsi.in' } }, प्र, { भण्डारः });
  assert.strictEqual(प्र.उत्तरम्.status, 204);
  assert.strictEqual(प्र.उत्तरम्.headers['Access-Control-Allow-Origin'], 'https://embedded.pivotvlsi.in');

  // 5. Signup validation (short password -> 400)
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'POST', url: '/signup', headers: {} }, प्र, {
    भण्डारः, शरीरम्: { name: 'Asha', email: 'asha@pivotvlsi.in', password: '123' }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 400);

  // 6. Successful signup -> 201 + token
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'POST', url: '/signup', headers: { origin: 'http://localhost:8080' } }, प्र, {
    भण्डारः, शरीरम्: { name: 'Asha', email: 'Asha@PivotVLSI.in', password: 'Password123' }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 201);
  assert.strictEqual(प्र.उत्तरम्.body.ok, true);
  assert.strictEqual(प्र.उत्तरम्.body.user.email, 'asha@pivotvlsi.in');
  assert.ok(प्र.उत्तरम्.body.token);

  // 7. Duplicate signup -> 409
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'POST', url: '/signup', headers: {} }, प्र, {
    भण्डारः, शरीरम्: { name: 'Asha', email: 'asha@pivotvlsi.in', password: 'Password123' }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 409);

  // 8. Login wrong password -> 401
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'POST', url: '/login', headers: {} }, प्र, {
    भण्डारः, शरीरम्: { email: 'asha@pivotvlsi.in', password: 'WrongPassword' }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 401);

  // 9. Login correct password -> 200 + token
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'POST', url: '/login', headers: {} }, प्र, {
    भण्डारः, शरीरम्: { email: 'asha@pivotvlsi.in', password: 'Password123' }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 200);
  const सत्र_टोकन = प्र.उत्तरम्.body.token;

  // 10. GET /me with valid Bearer token -> 200
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'GET', url: '/me', headers: { authorization: `Bearer ${सत्र_टोकन}` } }, प्र, { भण्डारः });
  assert.strictEqual(प्र.उत्तरम्.status, 200);
  assert.strictEqual(प्र.उत्तरम्.body.user.name, 'Asha');

  // 11. GET /me without token -> 401
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'GET', url: '/me', headers: {} }, प्र, { भण्डारः });
  assert.strictEqual(प्र.उत्तरम्.status, 401);

  // 12. Signup returns plan: 'community'
  assert.strictEqual(प्र.उत्तरम्.body.ok, false); // just 401 from above
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'POST', url: '/signup', headers: {} }, प्र, {
    भण्डारः, शरीरम्: { name: 'Ravi', email: 'ravi@pivotvlsi.in', password: 'Password456' }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 201);
  assert.strictEqual(प्र.उत्तरम्.body.user.plan, 'community');

  // 13. Login returns plan field
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'POST', url: '/login', headers: {} }, प्र, {
    भण्डारः, शरीरम्: { email: 'ravi@pivotvlsi.in', password: 'Password456' }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 200);
  assert.strictEqual(प्र.उत्तरम्.body.user.plan, 'community');
  const रवि_टोकन = प्र.उत्तरम्.body.token;

  // 14. Subscribe to hobbyist plan
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'POST', url: '/subscribe', headers: { authorization: `Bearer ${रवि_टोकन}` } }, प्र, {
    भण्डारः, शरीरम्: { plan: 'hobbyist' }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 200);
  assert.strictEqual(प्र.उत्तरम्.body.plan, 'hobbyist');
  assert.ok(प्र.उत्तरम्.body.plan_expires_at);

  // 15. /me returns updated plan
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'GET', url: '/me', headers: { authorization: `Bearer ${रवि_टोकन}` } }, प्र, { भण्डारः });
  assert.strictEqual(प्र.उत्तरम्.status, 200);
  assert.strictEqual(प्र.उत्तरम्.body.user.plan, 'hobbyist');

  // 16. Subscribe with invalid plan -> 400
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'POST', url: '/subscribe', headers: { authorization: `Bearer ${रवि_टोकन}` } }, प्र, {
    भण्डारः, शरीरम्: { plan: 'enterprise' }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 400);

  // 17. POST /projects (cloud save)
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'POST', url: '/projects', headers: { authorization: `Bearer ${रवि_टोकन}` } }, प्र, {
    भण्डारः, शरीरम्: { format: 'ped', meta: { name: 'test_circuit' }, objects: [], wires: [] }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 201);
  assert.ok(प्र.उत्तरम्.body.id);
  const परियोजना_आईडी = प्र.उत्तरम्.body.id;

  // 18. GET /projects (list)
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'GET', url: '/projects', headers: { authorization: `Bearer ${रवि_टोकन}` } }, प्र, { भण्डारः });
  assert.strictEqual(प्र.उत्तरम्.status, 200);
  assert.strictEqual(प्र.उत्तरम्.body.projects.length, 1);

  // 19. GET /projects/:id
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'GET', url: `/projects/${परियोजना_आईडी}`, headers: { authorization: `Bearer ${रवि_टोकन}` } }, प्र, { भण्डारः });
  assert.strictEqual(प्र.उत्तरम्.status, 200);
  assert.strictEqual(प्र.उत्तरम्.body.project.meta.name, 'test_circuit');

  // 20. PUT /projects/:id (update)
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'PUT', url: `/projects/${परियोजना_आईडी}`, headers: { authorization: `Bearer ${रवि_टोकन}` } }, प्र, {
    भण्डारः, शरीरम्: { format: 'ped', meta: { name: 'updated_circuit' }, objects: [{ id: 'uno1' }], wires: [] }
  });
  assert.strictEqual(प्र.उत्तरम्.status, 200);

  // 21. DELETE /projects/:id
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'DELETE', url: `/projects/${परियोजना_आईडी}`, headers: { authorization: `Bearer ${रवि_टोकन}` } }, प्र, { भण्डारः });
  assert.strictEqual(प्र.उत्तरम्.status, 200);

  // 22. Projects without auth -> 401
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'GET', url: '/projects', headers: {} }, प्र, { भण्डारः });
  assert.strictEqual(प्र.उत्तरम्.status, 401);

  // 23. Stratus object key format & stream reader
  const कुञ्जी = स्ट्रैटस_कुञ्जी('Ravi@PivotVLSI.in', 'proj_42');
  assert.ok(/^projects\/[0-9a-f]{16}\/proj_42\.ped$/.test(कुञ्जी), `Unexpected Stratus key: ${कुञ्जी}`);
  const पठितम् = await धारा_पठनम्(Readable.from([Buffer.from('{"format":"ped"}')]));
  assert.strictEqual(पठितम्, '{"format":"ped"}');

  // 24. GET /health exposes configured Stratus bucket
  प्र = नकली_प्रतिक्रिया();
  await अनुरोध_प्रबन्धनम्({ method: 'GET', url: '/health', headers: {} }, प्र, { भण्डारः });
  assert.strictEqual(प्र.उत्तरम्.status, 200);
  assert.strictEqual(प्र.उत्तरम्.body.stratus_bucket, 'pivotvlsi-ped-projects');

  console.log('ALL 24 Zoho Catalyst NoSQL + Stratus tests passed.');
}

परीक्षा_चालनम्().catch((त्रुटिः) => {
  console.error(त्रुटिः);
  process.exit(1);
});
