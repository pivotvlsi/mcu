'use strict';

// Zoho Catalyst Advanced I/O Authentication Service (प्रमाणीकरण_सेवा)
// Backed by Zoho Catalyst NoSQL table (`users`, partition key: `email` [String]).
// Security: per-user random salt + scrypt password hashing, HMAC-SHA256 signed tokens.

const crypto = require('crypto');

const सारणी_नाम = () => process.env.NOSQL_USERS_TABLE || 'users';
const परियोजना_सारणी_नाम = () => process.env.NOSQL_PROJECTS_TABLE || 'projects';
const स्ट्रैटस_बाल्टी_नाम = () => process.env.STRATUS_PED_BUCKET || 'pivotvlsi-ped-projects';
const टोकन_अवधि_सेकण्ड = 7 * 24 * 60 * 60; // 7 days
const अधिकतम_शरीर_बाइट = 1024 * 1024; // 1 MB max (.ped with full ASM/HEX)

function स्ट्रैटस_कुञ्जी(ईमेल, आईडी) {
  const संक्षेपः = crypto.createHash('sha256').update(ईमेल_सामान्यीकरणम्(ईमेल)).digest('hex').slice(0, 16);
  const शुद्ध_आईडी = String(आईडी || '').replace(/[^a-zA-Z0-9_-]/g, '');
  return `projects/${संक्षेपः}/${शुद्ध_आईडी}.ped`;
}

function धारा_पठनम्(धारा) {
  if (typeof धारा === 'string') return Promise.resolve(धारा);
  if (Buffer.isBuffer(धारा)) return Promise.resolve(धारा.toString('utf8'));
  return new Promise((समाधानम्, अस्वीकृतिः) => {
    const खण्डाः = [];
    धारा.on('data', (ख) => खण्डाः.push(Buffer.isBuffer(ख) ? ख : Buffer.from(ख)));
    धारा.on('end', () => समाधानम्(Buffer.concat(खण्डाः).toString('utf8')));
    धारा.on('error', अस्वीकृतिः);
  });
}

function गुप्त_कुञ्जी() {
  const कुञ्जी = process.env.AUTH_TOKEN_SECRET || '';
  if (!कुञ्जी || कुञ्जी === 'REPLACE_WITH_LONG_RANDOM_SECRET') {
    throw new Error('AUTH_TOKEN_SECRET environment variable is not configured');
  }
  return कुञ्जी;
}

function अनुमत_मूलम्(मूलम्) {
  if (!मूलम्) return '';
  const सूचिः = (process.env.ALLOWED_ORIGINS || 'https://embedded.pivotvlsi.in,http://localhost:8080,http://127.0.0.1:8080')
    .split(',')
    .map((स) => स.trim())
    .filter(Boolean);
  return सूचिः.includes(मूलम्) ? मूलम् : '';
}

function कूटशब्द_निर्माणम्(कूटशब्दः) {
  const लवणम् = crypto.randomBytes(16).toString('hex');
  const सारांशः = crypto.scryptSync(कूटशब्दः, लवणम्, 64).toString('hex');
  return { लवणम्, सारांशः };
}

function कूटशब्द_सत्यापनम्(कूटशब्दः, लवणम्, संग्रहित_सारांशः) {
  if (!कूटशब्दः || !लवणम् || !संग्रहित_सारांशः) return false;
  const प्रदत्त = crypto.scryptSync(कूटशब्दः, लवणम्, 64);
  const अपेक्षित = Buffer.from(संग्रहित_सारांशः, 'hex');
  if (प्रदत्त.length !== अपेक्षित.length) return false;
  return crypto.timingSafeEqual(प्रदत्त, अपेक्षित);
}

function टोकन_निर्माणम्(विवरणम्) {
  const आधार = Buffer.from(JSON.stringify({
    email: विवरणम्.email,
    name: विवरणम्.name,
    exp: Math.floor(Date.now() / 1000) + टोकन_अवधि_सेकण्ड
  })).toString('base64url');
  const हस्ताक्षरम् = crypto.createHmac('sha256', गुप्त_कुञ्जी()).update(आधार).digest('base64url');
  return `${आधार}.${हस्ताक्षरम्}`;
}

function टोकन_सत्यापनम्(टोकन) {
  if (!टोकन || typeof टोकन !== 'string') return null;
  const भागाः = टोकन.split('.');
  if (भागाः.length !== 2) return null;
  const [आधार, प्रदत्त_हस्ताक्षरम्] = भागाः;
  const अपेक्षित = crypto.createHmac('sha256', गुप्त_कुञ्जी()).update(आधार).digest();
  let प्रदत्त;
  try {
    प्रदत्त = Buffer.from(प्रदत्त_हस्ताक्षरम्, 'base64url');
  } catch (_) {
    return null;
  }
  if (प्रदत्त.length !== अपेक्षित.length || !crypto.timingSafeEqual(प्रदत्त, अपेक्षित)) return null;
  try {
    const विवरणम् = JSON.parse(Buffer.from(आधार, 'base64url').toString('utf8'));
    if (!विवरणम्.exp || विवरणम्.exp < Math.floor(Date.now() / 1000)) return null;
    return विवरणम्;
  } catch (_) {
    return null;
  }
}

function ईमेल_सामान्यीकरणम्(ईमेल) {
  return String(ईमेल || '').trim().toLowerCase();
}

function ईमेल_वैधम्(ईमेल) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ईमेल);
}

// Unwrap either plain JS values or Zoho NoSQL typed attribute wrappers ({ S: '...' })
function गुण_मानम्(वस्तु, कुञ्जी) {
  if (!वस्तु || typeof वस्तु !== 'object') return '';
  const मानम् = वस्तु[कुञ्जी];
  if (मानम् && typeof मानम् === 'object') {
    if ('S' in मानम्) return String(मानम्.S);
    if ('N' in मानम्) return String(मानम्.N);
  }
  return मानम् == null ? '' : String(मानम्);
}

function पंक्ति_निष्कर्षणम्(फलम्) {
  if (!फलम्) return null;
  const वस्तु = Array.isArray(फलम्.get) ? फलम्.get[0]
    : Array.isArray(फलम्.items) ? फलम्.items[0]
    : फलम्.item || null;
  if (!वस्तु || typeof वस्तु !== 'object' || Object.keys(वस्तु).length === 0) return null;
  return {
    email: गुण_मानम्(वस्तु, 'email'),
    name: गुण_मानम्(वस्तु, 'name'),
    password_hash: गुण_मानम्(वस्तु, 'password_hash'),
    password_salt: गुण_मानम्(वस्तु, 'password_salt'),
    created_at: गुण_मानम्(वस्तु, 'created_at'),
    plan: गुण_मानम्(वस्तु, 'plan') || 'community',
    plan_started_at: गुण_मानम्(वस्तु, 'plan_started_at') || '',
    plan_expires_at: गुण_मानम्(वस्तु, 'plan_expires_at') || '',
    reset_otp: गुण_मानम्(वस्तु, 'reset_otp') || '',
    reset_otp_expires: गुण_मानम्(वस्तु, 'reset_otp_expires') || ''
  };
}

function शरीर_पठनम्(अनुरोधः) {
  return new Promise((समाधानम्, अस्वीकृतिः) => {
    let दत्तः = '';
    अनुरोधः.on('data', (खण्डः) => {
      दत्तः += खण्डः;
      if (दत्तः.length > अधिकतम_शरीर_बाइट) अस्वीकृतिः(new Error('Request body too large'));
    });
    अनुरोधः.on('end', () => {
      if (!दत्तः) return समाधानम्({});
      try {
        समाधानम्(JSON.parse(दत्तः));
      } catch (_) {
        अस्वीकृतिः(new Error('Invalid JSON body'));
      }
    });
    अनुरोधः.on('error', अस्वीकृतिः);
  });
}

function उत्तर_प्रेषणम्(प्रतिक्रिया, स्थितिः, दत्तः, मूलम्) {
  const शीर्षकाणि = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };
  if (मूलम्) {
    शीर्षकाणि['Access-Control-Allow-Origin'] = मूलम्;
    शीर्षकाणि['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
    शीर्षकाणि['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS';
    शीर्षकाणि['Vary'] = 'Origin';
  }
  प्रतिक्रिया.writeHead(स्थितिः, शीर्षकाणि);
  प्रतिक्रिया.end(JSON.stringify(दत्तः));
}

function कैटलिस्ट_सारणी_प्राप्तिः(अनुरोधः) {
  const catalyst = require('zcatalyst-sdk-node');
  const { NoSQLItem, NoSQLEnum, NoSQLMarshall } = require('zcatalyst-sdk-node/lib/no-sql');
  const NoSQLReturnValue = NoSQLEnum.NoSQLReturnValue;
  const NoSQLOperator = NoSQLEnum.NoSQLOperator;
  const अनुप्रयोगः = catalyst.initialize(अनुरोधः);
  const सारणी = अनुप्रयोगः.nosql().table(सारणी_नाम());
  return {
    async उपयोगकर्ता_प्राप्तिः(ईमेल) {
      const फलम् = await सारणी.fetchItem({
        keys: [new NoSQLItem().addString('email', ईमेल)],
        consistent_read: true
      });
      return पंक्ति_निष्कर्षणम्(फलम्);
    },
    async उपयोगकर्ता_संग्रहः(विवरणम्) {
      await सारणी.insertItems({
        item: NoSQLItem.from(विवरणम्),
        return: NoSQLReturnValue.NEW
      });
    },
    async उपयोगकर्ता_अद्यतनम_(ईमेल, क्षेत्राणि) {
      const वस्तु = new NoSQLItem().addString('email', ईमेल);
      for (const [कुञ्जी, मानम्] of Object.entries(क्षेत्राणि)) {
        वस्तु.addString(कुञ्जी, String(मानम्));
      }
      await सारणी.updateItem({ item: वस्तु, return: NoSQLReturnValue.NEW });
    },
    async ईमेल_प्रेषणम्(प्राप्तकर्ता, विषयः, विषयवस्तु) {
      await अनुप्रयोगः.email().sendMail({
        from_email: process.env.ZOHO_MAIL_FROM || 'noreply@pivotvlsi.in',
        to_email: प्राप्तकर्ता,
        subject: विषयः,
        content: विषयवस्तु
      });
    },
    async परियोजना_सूचिः(ईमेल) {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(परियोजना_सारणी_नाम());
      const फलम् = await परियोजना_सारणी.queryTable({
        select_columns: ['id', 'name', 'updated_at'],
        table_query: {
          hash_column: { column_name: 'email', value: ईमेल }
        }
      });
      const पङ्क्तयः = फलम्?.get || फलम्?.getResponseData?.() || [];
      return पङ्क्तयः.map((व) => ({
        id: गुण_मानम्(व, 'id') || व?.id,
        name: गुण_मानम्(व, 'name') || व?.name,
        updated_at: गुण_मानम्(व, 'updated_at') || व?.updated_at
      }));
    },
    async सर्व_परियोजना_सूचिः() {
      const सूची_सारणी = अनुप्रयोगः.nosql().table(परियोजना_सारणी_नाम());
      const सार्वजनिक_ईमेल = 'demo@pivotvlsi.in';
      try {
        const फलम् = await सूची_सारणी.queryTable({
          key_condition: {
            attribute: ['email'],
            operator: NoSQLOperator.EQUALS,
            value: NoSQLMarshall.makeString(सार्वजनिक_ईमेल)
          }
        });
        const पङ्क्तयः = फलम्?.get || फलम्?.items || [];
        return पङ्क्तयः.map((व) => {
          const द = व?.item || व;
          const मान = (क) => (typeof द?.getString === 'function' ? द.getString(क) : '') || गुण_मानम्(द, क);
          return {
            id: मान('id'),
            name: मान('name'),
            author: सार्वजनिक_ईमेल,
            updated_at: मान('updated_at')
          };
        });
      } catch (_) {
        return [];
      }
    },
    async परियोजना_संग्रहः(ईमेल, आईडी, दत्तः) {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(परियोजना_सारणी_नाम());
      const अभी = new Date().toISOString();
      const कुञ्जी = स्ट्रैटस_कुञ्जी(ईमेल, आईडी);
      const बाल्टी = अनुप्रयोगः.stratus().bucket(स्ट्रैटस_बाल्टी_नाम());
      await बाल्टी.putObject(कुञ्जी, JSON.stringify(दत्तः), { overwrite: true });
      await परियोजना_सारणी.insertItems({
        item: new NoSQLItem()
          .addString('email', ईमेल)
          .addString('id', आईडी)
          .addString('name', दत्तः?.metadata?.name || दत्तः?.meta?.name || 'Untitled')
          .addString('stratus_path', कुञ्जी)
          .addString('created_at', अभी)
          .addString('updated_at', अभी)
      });
    },
    async परियोजना_प्राप्तिः(ईमेल, आईडी) {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(परियोजना_सारणी_नाम());
      const फलम् = await परियोजना_सारणी.fetchItem({
        keys: [new NoSQLItem().addString('email', ईमेल).addString('id', आईडी)],
        consistent_read: true
      });
      const वस्तु = Array.isArray(फलम्?.get) ? फलम्.get[0]
        : Array.isArray(फलम्?.items) ? फलम्.items[0]
        : फलम्?.item || null;
      if (!वस्तु) return null;
      const कुञ्जी = गुण_मानम्(वस्तु, 'stratus_path') || स्ट्रैटस_कुञ्जी(ईमेल, आईडी);
      if (!कुञ्जी) {
        const ped_str = गुण_मानम्(वस्तु, 'ped_data');
        try { return JSON.parse(ped_str); } catch (_) { return null; }
      }
      const बाल्टी = अनुप्रयोगः.stratus().bucket(स्ट्रैटस_बाल्टी_नाम());
      const धारा = await बाल्टी.getObject(कुञ्जी);
      const पाठः = await धारा_पठनम्(धारा);
      try { return JSON.parse(पाठः); } catch (_) { return null; }
    },
    async परियोजना_अद्यतनम्(ईमेल, आईडी, दत्तः) {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(परियोजना_सारणी_नाम());
      const कुञ्जी = स्ट्रैटस_कुञ्जी(ईमेल, आईडी);
      const बाल्टी = अनुप्रयोगः.stratus().bucket(स्ट्रैटस_बाल्टी_नाम());
      await बाल्टी.putObject(कुञ्जी, JSON.stringify(दत्तः), { overwrite: true });
      const वस्तु = new NoSQLItem()
        .addString('email', ईमेल)
        .addString('id', आईडी)
        .addString('name', दत्तः?.metadata?.name || दत्तः?.meta?.name || 'Untitled')
        .addString('stratus_path', कुञ्जी)
        .addString('updated_at', new Date().toISOString());
      await परियोजना_सारणी.updateItems({ item: वस्तु });
    },
    async परियोजना_विलोपनम्(ईमेल, आईडी) {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(परियोजना_सारणी_नाम());
      try {
        const कुञ्जी = स्ट्रैटस_कुञ्जी(ईमेल, आईडी);
        const बाल्टी = अनुप्रयोगः.stratus().bucket(स्ट्रैटस_बाल्टी_नाम());
        await बाल्टी.deleteObject(कुञ्जी);
      } catch (_) {}
      await परियोजना_सारणी.deleteItem({
        keys: [new NoSQLItem().addString('email', ईमेल).addString('id', आईडी)]
      });
    }
  };
}

async function अनुरोध_प्रबन्धनम्(अनुरोधः, प्रतिक्रिया, विकल्पः = {}) {
  const मूलम् = अनुमत_मूलम्(अनुरोधः.headers && अनुरोधः.headers.origin);
  if (अनुरोधः.method === 'OPTIONS') {
    return उत्तर_प्रेषणम्(प्रतिक्रिया, 204, {}, मूलम्);
  }

  const मार्गः = (अनुरोधः.url || '/').split('?')[0].replace(/\/+$/, '') || '/';
  let _भण्डारः = विकल्पः.भण्डारः || null;
  const भण्डारः_प्राप्तिः = () => (_भण्डारः || (_भण्डारः = कैटलिस्ट_सारणी_प्राप्तिः(अनुरोधः)));

  try {
    if (अनुरोधः.method === 'GET' && मार्गः.endsWith('/health')) {
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, service: 'pivotvlsi-mcu-auth', stratus_bucket: स्ट्रैटस_बाल्टी_नाम() }, मूलम्);
    }

    if (अनुरोधः.method === 'GET' && मार्गः.endsWith('/seed')) {
      const catalyst = require('zcatalyst-sdk-node');
      const { NoSQLItem, NoSQLEnum } = require('zcatalyst-sdk-node/lib/no-sql');
      const अनुप्रयोगः = catalyst.initialize(अनुरोधः);
      const परिणामः = { steps: [] };
      const ईमेल = 'demo@pivotvlsi.in';
      const आईडी = 'led-blink-demo';
      const कुञ्जी = स्ट्रैटस_कुञ्जी(ईमेल, आईडी);
      const परीक्षा_दत्तम् = {
        metadata: { name: 'LED Blink Demo', version: '1.0' },
        circuit: {
          components: [
            { type: 'arduino_uno', id: 'U1', x: 300, y: 200 },
            { type: 'led', id: 'D1', x: 500, y: 200, color: 'red' },
            { type: 'resistor', id: 'R1', x: 450, y: 200, value: 220 }
          ],
          wires: [
            { from: 'U1.D13', to: 'R1.1' },
            { from: 'R1.2', to: 'D1.anode' },
            { from: 'D1.cathode', to: 'U1.GND' }
          ]
        },
        firmware: {
          source: 'void setup(){pinMode(13,OUTPUT);}void loop(){digitalWrite(13,HIGH);delay(1000);digitalWrite(13,LOW);delay(1000);}',
          language: 'arduino'
        }
      };
      try {
        const बाल्टी = अनुप्रयोगः.stratus().bucket(स्ट्रैटस_बाल्टी_नाम());
        await बाल्टी.putObject(कुञ्जी, JSON.stringify(परीक्षा_दत्तम्));
        परिणामः.steps.push({ step: 'stratus_upload', ok: true, key: कुञ्जी });
      } catch (e) {
        परिणामः.steps.push({ step: 'stratus_upload', ok: false, error: e.message });
      }
      try {
        const सारणी = अनुप्रयोगः.nosql().table(परियोजना_सारणी_नाम());
        const item = NoSQLItem.from({
          email: ईमेल, id: आईडी, name: 'LED Blink Demo',
          stratus_path: कुञ्जी,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });
        await सारणी.insertItems({ item, return: NoSQLEnum.NoSQLReturnValue.NEW });
        परिणामः.steps.push({ step: 'nosql_insert', ok: true });
      } catch (e) {
        परिणामः.steps.push({ step: 'nosql_insert', ok: false, error: e.message });
      }
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, seed: परिणामः }, मूलम्);
    }

    // Seed all example .ped files from GitHub into Stratus (उदाहरण_बीजारोपणम्)
    if (अनुरोधः.method === 'GET' && मार्गः.endsWith('/seed-examples')) {
      const https = require('https');
      const उदाहरण_ईमेल = 'demo@pivotvlsi.in';

      const उदाहरणाः = [
        'led_blink', 'button_led', 'led_chaser',
        'binary_counter_4bit', 'traffic_light', 'seg8_counter'
      ];

      const मूल_यूआरएल = 'https://raw.githubusercontent.com/pivotvlsi/mcu/main/examples';

      function दूरस्थ_पठनम्(यूआरएल) {
        return new Promise((समाधानम्, अस्वीकृतिः) => {
          https.get(यूआरएल, (उत्तरम्) => {
            if (उत्तरम्.statusCode !== 200) {
              return अस्वीकृतिः(new Error(`HTTP ${उत्तरम्.statusCode} for ${यूआरएल}`));
            }
            const खण्डाः = [];
            उत्तरम्.on('data', (ख) => खण्डाः.push(ख));
            उत्तरम्.on('end', () => समाधानम्(Buffer.concat(खण्डाः).toString('utf8')));
            उत्तरम्.on('error', अस्वीकृतिः);
          }).on('error', अस्वीकृतिः);
        });
      }

      const परिणामः = [];
      for (const नाम of उदाहरणाः) {
        const यूआरएल = `${मूल_यूआरएल}/${नाम}/${नाम}.ped`;
        try {
          const पाठः = await दूरस्थ_पठनम्(यूआरएल);
          const दत्तम् = JSON.parse(पाठः);
          const catalyst = require('zcatalyst-sdk-node');
          const { NoSQLItem } = require('zcatalyst-sdk-node/lib/no-sql');
          const अनुप्रयोगः_बीज = catalyst.initialize(अनुरोधः);
          const बाल्टी_बीज = अनुप्रयोगः_बीज.stratus().bucket(स्ट्रैटस_बाल्टी_नाम());
          const सारणी_बीज = अनुप्रयोगः_बीज.nosql().table(परियोजना_सारणी_नाम());
          const कुञ्जी = स्ट्रैटस_कुञ्जी(उदाहरण_ईमेल, नाम);
          await बाल्टी_बीज.putObject(कुञ्जी, पाठः, { overwrite: true });
          const अभी = new Date().toISOString();
          const वस्तु = new NoSQLItem()
            .addString('email', उदाहरण_ईमेल)
            .addString('id', नाम)
            .addString('name', दत्तम्?.metadata?.name || नाम)
            .addString('stratus_path', कुञ्जी)
            .addString('listing', 'public')
            .addString('created_at', अभी)
            .addString('updated_at', अभी);
          try {
            await सारणी_बीज.insertItems({ item: वस्तु });
          } catch (_) {
            await सारणी_बीज.updateItems({ item: वस्तु });
          }
          परिणामः.push({ id: नाम, ok: true, stratus_key: स्ट्रैटस_कुञ्जी(उदाहरण_ईमेल, नाम) });
        } catch (त्रुटिः) {
          परिणामः.push({ id: नाम, ok: false, error: त्रुटिः.message });
        }
      }
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, seeded: परिणामः }, मूलम्);
    }

    const भण्डारः = भण्डारः_प्राप्तिः();

    if (अनुरोधः.method === 'POST' && मार्गः.endsWith('/signup')) {
      const शरीरम् = विकल्पः.शरीरम् || await शरीर_पठनम्(अनुरोधः);
      const ईमेल = ईमेल_सामान्यीकरणम्(शरीरम्.email);
      const नाम = String(शरीरम्.name || '').trim();
      const कूटशब्दः = String(शरीरम्.password || '');

      if (!ईमेल_वैधम्(ईमेल)) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'Please enter a valid email address.' }, मूलम्);
      }
      if (नाम.length < 2 || नाम.length > 80) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'Name must be between 2 and 80 characters.' }, मूलम्);
      }
      if (कूटशब्दः.length < 8) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'Password must be at least 8 characters.' }, मूलम्);
      }

      const विद्यमानः = await भण्डारः.उपयोगकर्ता_प्राप्तिः(ईमेल);
      if (विद्यमानः && विद्यमानः.email) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 409, { ok: false, error: 'An account with this email already exists.' }, मूलम्);
      }

      const { लवणम्, सारांशः } = कूटशब्द_निर्माणम्(कूटशब्दः);
      const नव_उपयोगकर्ता = {
        email: ईमेल,
        name: नाम,
        password_hash: सारांशः,
        password_salt: लवणम्,
        created_at: new Date().toISOString(),
        plan: 'community',
        plan_started_at: '',
        plan_expires_at: ''
      };
      await भण्डारः.उपयोगकर्ता_संग्रहः(नव_उपयोगकर्ता);

      const टोकन = टोकन_निर्माणम्({ email: ईमेल, name: नाम });
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 201, {
        ok: true,
        token: टोकन,
        user: { email: ईमेल, name: नाम, plan: 'community' }
      }, मूलम्);
    }

    if (अनुरोधः.method === 'POST' && मार्गः.endsWith('/login')) {
      const शरीरम् = विकल्पः.शरीरम् || await शरीर_पठनम्(अनुरोधः);
      const ईमेल = ईमेल_सामान्यीकरणम्(शरीरम्.email);
      const कूटशब्दः = String(शरीरम्.password || '');

      if (!ईमेल_वैधम्(ईमेल) || !कूटशब्दः) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'Email and password are required.' }, मूलम्);
      }

      const उपयोगकर्ता = await भण्डारः.उपयोगकर्ता_प्राप्तिः(ईमेल);
      const वैधम् = उपयोगकर्ता && कूटशब्द_सत्यापनम्(कूटशब्दः, उपयोगकर्ता.password_salt, उपयोगकर्ता.password_hash);
      if (!वैधम्) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 401, { ok: false, error: 'Invalid email or password.' }, मूलम्);
      }

      const टोकन = टोकन_निर्माणम्({ email: उपयोगकर्ता.email, name: उपयोगकर्ता.name });
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, {
        ok: true,
        token: टोकन,
        user: { email: उपयोगकर्ता.email, name: उपयोगकर्ता.name, plan: उपयोगकर्ता.plan || 'community' }
      }, मूलम्);
    }

    if (अनुरोधः.method === 'GET' && मार्गः.endsWith('/me')) {
      const शीर्षकम् = String((अनुरोधः.headers && अनुरोधः.headers.authorization) || '');
      const टोकन = शीर्षकम्.startsWith('Bearer ') ? शीर्षकम्.slice(7).trim() : '';
      const विवरणम् = टोकन_सत्यापनम्(टोकन);
      if (!विवरणम्) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 401, { ok: false, error: 'Invalid or expired session.' }, मूलम्);
      }
      const उपयोगकर्ता_मे = await भण्डारः.उपयोगकर्ता_प्राप्तिः(विवरणम्.email);
      const योजना = उपयोगकर्ता_मे ? (उपयोगकर्ता_मे.plan || 'community') : 'community';
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, {
        ok: true,
        user: { email: विवरणम्.email, name: विवरणम्.name, plan: योजना }
      }, मूलम्);
    }

    // Forgot Password — generate OTP, send via Zoho Mail
    if (अनुरोधः.method === 'POST' && मार्गः.endsWith('/forgot-password')) {
      const शरीरम् = विकल्पः.शरीरम् || await शरीर_पठनम्(अनुरोधः);
      const ईमेल = ईमेल_सामान्यीकरणम्(शरीरम्.email);
      if (!ईमेल_वैधम्(ईमेल)) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'Please enter a valid email address.' }, मूलम्);
      }
      const उपयोगकर्ता = await भण्डारः.उपयोगकर्ता_प्राप्तिः(ईमेल);
      if (!उपयोगकर्ता || !उपयोगकर्ता.email) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, message: 'If this email is registered, an OTP has been sent.' }, मूलम्);
      }
      const ओटीपी = String(Math.floor(100000 + Math.random() * 900000));
      const समाप्तिः = new Date(Date.now() + 10 * 60 * 1000).toISOString();
      await भण्डारः.उपयोगकर्ता_अद्यतनम_(ईमेल, { reset_otp: ओटीपी, reset_otp_expires: समाप्तिः });
      try {
        await भण्डारः.ईमेल_प्रेषणम्(ईमेल, 'PIVOT VLSI — Password Reset OTP',
          `<div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;">
            <h2 style="color:#00bcd4;">PIVOT VLSI Password Reset</h2>
            <p>Your one-time password (OTP) is:</p>
            <div style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#00bcd4;padding:16px;background:#0a1929;border-radius:8px;text-align:center;">${ओटीपी}</div>
            <p style="color:#888;margin-top:16px;">This OTP expires in 10 minutes. If you did not request this, please ignore this email.</p>
          </div>`);
      } catch (मेल_त्रुटिः) {
        console.error('Mail send error:', मेल_त्रुटिः);
      }
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, message: 'If this email is registered, an OTP has been sent.' }, मूलम्);
    }

    // Reset Password — verify OTP, update password
    if (अनुरोधः.method === 'POST' && मार्गः.endsWith('/reset-password')) {
      const शरीरम् = विकल्पः.शरीरम् || await शरीर_पठनम्(अनुरोधः);
      const ईमेल = ईमेल_सामान्यीकरणम्(शरीरम्.email);
      const ओटीपी = String(शरीरम्.otp || '').trim();
      const नव_कूटशब्दः = String(शरीरम्.password || '');
      if (!ईमेल_वैधम्(ईमेल) || !ओटीपी || !नव_कूटशब्दः) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'Email, OTP and new password are required.' }, मूलम्);
      }
      if (नव_कूटशब्दः.length < 8) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'Password must be at least 8 characters.' }, मूलम्);
      }
      const उपयोगकर्ता = await भण्डारः.उपयोगकर्ता_प्राप्तिः(ईमेल);
      if (!उपयोगकर्ता || !उपयोगकर्ता.email) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'Invalid request.' }, मूलम्);
      }
      if (उपयोगकर्ता.reset_otp !== ओटीपी) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'Invalid OTP.' }, मूलम्);
      }
      if (!उपयोगकर्ता.reset_otp_expires || new Date(उपयोगकर्ता.reset_otp_expires) < new Date()) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'OTP has expired. Please request a new one.' }, मूलम्);
      }
      const { लवणम्, सारांशः } = कूटशब्द_निर्माणम्(नव_कूटशब्दः);
      await भण्डारः.उपयोगकर्ता_अद्यतनम_(ईमेल, {
        password_hash: सारांशः,
        password_salt: लवणम्,
        reset_otp: '',
        reset_otp_expires: ''
      });
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, message: 'Password has been reset. You can now sign in.' }, मूलम्);
    }

    // Subscribe / change plan (GUI-ADR-033)
    if (अनुरोधः.method === 'POST' && मार्गः.endsWith('/subscribe')) {
      const शीर्षकम् = String((अनुरोधः.headers && अनुरोधः.headers.authorization) || '');
      const टोकन = शीर्षकम्.startsWith('Bearer ') ? शीर्षकम्.slice(7).trim() : '';
      const विवरणम् = टोकन_सत्यापनम्(टोकन);
      if (!विवरणम्) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 401, { ok: false, error: 'Invalid or expired session.' }, मूलम्);
      }
      const शरीरम् = विकल्पः.शरीरम् || await शरीर_पठनम्(अनुरोधः);
      const योजना = String(शरीरम्.plan || '').toLowerCase();
      if (!['community', 'hobbyist'].includes(योजना)) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 400, { ok: false, error: 'Plan must be "community" or "hobbyist".' }, मूलम्);
      }
      const अभी = new Date().toISOString();
      const समाप्ति = योजना === 'hobbyist'
        ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
        : '';
      await भण्डारः.उपयोगकर्ता_अद्यतनम_(विवरणम्.email, {
        plan: योजना,
        plan_started_at: अभी,
        plan_expires_at: समाप्ति
      });
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, {
        ok: true,
        plan: योजना,
        plan_started_at: अभी,
        plan_expires_at: समाप्ति
      }, मूलम्);
    }

    // Public listing of all projects (no auth required)
    if (अनुरोधः.method === 'GET' && मार्गः === '/projects/all') {
      const सूचिः = await भण्डारः.सर्व_परियोजना_सूचिः();
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, projects: सूचिः }, मूलम्);
    }

    // Fetch a single public project by id (no auth required)
    const सार्वजनिक_मेल = /^\/projects\/public\/([^/]+)$/.exec(मार्गः);
    if (अनुरोधः.method === 'GET' && सार्वजनिक_मेल) {
      const सार्वजनिक_ईमेल = 'demo@pivotvlsi.in';
      const दत्तः = await भण्डारः.परियोजना_प्राप्तिः(सार्वजनिक_ईमेल, सार्वजनिक_मेल[1]);
      if (!दत्तः) return उत्तर_प्रेषणम्(प्रतिक्रिया, 404, { ok: false, error: 'Project not found.' }, मूलम्);
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, data: दत्तः }, मूलम्);
    }

    // Cloud save/load .ped projects via Catalyst Stratus (GUI-ADR-030)
    if (मार्गः.match(/\/projects(\/|$)/)) {
      const शीर्षकम् = String((अनुरोधः.headers && अनुरोधः.headers.authorization) || '');
      const टोकन = शीर्षकम्.startsWith('Bearer ') ? शीर्षकम्.slice(7).trim() : '';
      const विवरणम् = टोकन_सत्यापनम्(टोकन);
      if (!विवरणम्) {
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 401, { ok: false, error: 'Sign in required.' }, मूलम्);
      }
      const परियोजना_आईडी = मार्गः.match(/\/projects\/([^/]+)/);

      if (अनुरोधः.method === 'GET' && !परियोजना_आईडी) {
        const सूचिः = await भण्डारः.परियोजना_सूचिः(विवरणम्.email);
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, projects: सूचिः }, मूलम्);
      }

      if (अनुरोधः.method === 'POST' && !परियोजना_आईडी) {
        const शरीरम् = विकल्पः.शरीरम् || await शरीर_पठनम्(अनुरोधः);
        const आईडी = crypto.randomUUID();
        await भण्डारः.परियोजना_संग्रहः(विवरणम्.email, आईडी, शरीरम्);
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 201, { ok: true, id: आईडी }, मूलम्);
      }

      if (अनुरोधः.method === 'GET' && परियोजना_आईडी) {
        const दत्तः = await भण्डारः.परियोजना_प्राप्तिः(विवरणम्.email, परियोजना_आईडी[1]);
        if (!दत्तः) return उत्तर_प्रेषणम्(प्रतिक्रिया, 404, { ok: false, error: 'Project not found.' }, मूलम्);
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, project: दत्तः }, मूलम्);
      }

      if (अनुरोधः.method === 'PUT' && परियोजना_आईडी) {
        const शरीरम् = विकल्पः.शरीरम् || await शरीर_पठनम्(अनुरोधः);
        await भण्डारः.परियोजना_अद्यतनम्(विवरणम्.email, परियोजना_आईडी[1], शरीरम्);
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, id: परियोजना_आईडी[1] }, मूलम्);
      }

      if (अनुरोधः.method === 'DELETE' && परियोजना_आईडी) {
        await भण्डारः.परियोजना_विलोपनम्(विवरणम्.email, परियोजना_आईडी[1]);
        return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true }, मूलम्);
      }
    }

    return उत्तर_प्रेषणम्(प्रतिक्रिया, 404, { ok: false, error: 'Not found.' }, मूलम्);
  } catch (त्रुटिः) {
    return उत्तर_प्रेषणम्(प्रतिक्रिया, 500, { ok: false, error: त्रुटिः.message || 'Internal server error.' }, मूलम्);
  }
}

const express = require('express');
const अनुप्रयोगः = express();
अनुप्रयोगः.use((अनुरोधः, प्रतिक्रिया) => {
  अनुरोध_प्रबन्धनम्(अनुरोधः, प्रतिक्रिया).catch((त्रुटिः) => {
    if (!प्रतिक्रिया.headersSent) {
      उत्तर_प्रेषणम्(प्रतिक्रिया, 500, { ok: false, error: त्रुटिः.message || 'Unhandled error' }, '');
    }
  });
});

module.exports = अनुप्रयोगः;
module.exports.अनुरोध_प्रबन्धनम् = अनुरोध_प्रबन्धनम्;
module.exports.कूटशब्द_निर्माणम् = कूटशब्द_निर्माणम्;
module.exports.कूटशब्द_सत्यापनम् = कूटशब्द_सत्यापनम्;
module.exports.टोकन_निर्माणम् = टोकन_निर्माणम्;
module.exports.टोकन_सत्यापनम् = टोकन_सत्यापनम्;
module.exports.पंक्ति_निष्कर्षणम् = पंक्ति_निष्कर्षणम्;
module.exports.स्ट्रैटस_कुञ्जी = स्ट्रैटस_कुञ्जी;
module.exports.धारा_पठनम् = धारा_पठनम्;
