'use strict';

// Zoho Catalyst Advanced I/O Authentication Service (प्रमाणीकरण_सेवा)
// Backed by Zoho Catalyst NoSQL table (`users`, partition key: `email` [String]).
// Security: per-user random salt + scrypt password hashing, HMAC-SHA256 signed tokens.

const crypto = require('crypto');

const सारणी_नाम = () => process.env.NOSQL_USERS_TABLE || 'users';
const टोकन_अवधि_सेकण्ड = 7 * 24 * 60 * 60; // 7 days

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
    plan_expires_at: गुण_मानम्(वस्तु, 'plan_expires_at') || ''
  };
}

function शरीर_पठनम्(अनुरोधः) {
  return new Promise((समाधानम्, अस्वीकृतिः) => {
    let दत्तः = '';
    अनुरोधः.on('data', (खण्डः) => {
      दत्तः += खण्डः;
      if (दत्तः.length > 32 * 1024) अस्वीकृतिः(new Error('Request body too large'));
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
  const { NoSQLItem, NoSQLReturnValue } = require('zcatalyst-sdk-node/lib/no-sql');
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
    async परियोजना_सूचिः(ईमेल) {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(process.env.NOSQL_PROJECTS_TABLE || 'projects');
      const फलम् = await परियोजना_सारणी.query({
        select: ['id', 'name', 'updated_at'],
        where: { email: { eq: ईमेल } }
      });
      return (फलम्?.items || []).map((व) => ({
        id: गुण_मानम्(व, 'id'),
        name: गुण_मानम्(व, 'name'),
        updated_at: गुण_मानम्(व, 'updated_at')
      }));
    },
    async सर्व_परियोजना_सूचिः() {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(process.env.NOSQL_PROJECTS_TABLE || 'projects');
      const फलम् = await परियोजना_सारणी.query({
        select: ['id', 'name', 'email', 'updated_at']
      });
      return (फलम्?.items || []).map((व) => ({
        id: गुण_मानम्(व, 'id'),
        name: गुण_मानम्(व, 'name'),
        author: गुण_मानम्(व, 'email'),
        updated_at: गुण_मानम्(व, 'updated_at')
      }));
    },
    async परियोजना_संग्रहः(ईमेल, आईडी, दत्तः) {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(process.env.NOSQL_PROJECTS_TABLE || 'projects');
      const अभी = new Date().toISOString();
      const संचिका_नाम = `${ईमेल}/${आईडी}.ped`;
      const स्ट्रेटस_फोल्डर = अनुप्रयोगः.filestore().folder(process.env.STRATUS_FOLDER_ID || 1);
      await स्ट्रेटस_फोल्डर.uploadFile({ name: संचिका_नाम, data: Buffer.from(JSON.stringify(दत्तः), 'utf8') });
      await परियोजना_सारणी.insertItems({
        item: NoSQLItem.from({
          email: ईमेल,
          id: आईडी,
          name: दत्तः.meta?.name || 'Untitled',
          stratus_path: संचिका_नाम,
          created_at: अभी,
          updated_at: अभी
        }),
        return: NoSQLReturnValue.NEW
      });
    },
    async परियोजना_प्राप्तिः(ईमेल, आईडी) {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(process.env.NOSQL_PROJECTS_TABLE || 'projects');
      const फलम् = await परियोजना_सारणी.fetchItem({
        keys: [new NoSQLItem().addString('email', ईमेल).addString('id', आईडी)],
        consistent_read: true
      });
      const वस्तु = Array.isArray(फलम्?.get) ? फलम_.get[0] : फलम्?.item || null;
      if (!वस्तु) return null;
      const संचिका_नाम = गुण_मानम्(वस्तु, 'stratus_path');
      if (!संचिका_नाम) {
        const ped_str = गुण_मानम्(वस्तु, 'ped_data');
        try { return JSON.parse(ped_str); } catch (_) { return null; }
      }
      const स्ट्रेटस_फोल्डर = अनुप्रयोगः.filestore().folder(process.env.STRATUS_FOLDER_ID || 1);
      const संचिका_सूचिः = await स्ट्रेटस_फोल्डर.getFileDetails({ name: संचिका_नाम });
      if (!संचिका_सूचिः) return null;
      const डाउनलोड = await स्ट्रेटस_फोल्डर.downloadFile(संचिका_सूचिः.id);
      try { return JSON.parse(डाउनलोड.toString('utf8')); } catch (_) { return null; }
    },
    async परियोजना_अद्यतनम्(ईमेल, आईडी, दत्तः) {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(process.env.NOSQL_PROJECTS_TABLE || 'projects');
      const संचिका_नाम = `${ईमेल}/${आईडी}.ped`;
      const स्ट्रेटस_फोल्डर = अनुप्रयोगः.filestore().folder(process.env.STRATUS_FOLDER_ID || 1);
      await स्ट्रेटस_फोल्डर.uploadFile({ name: संचिका_नाम, data: Buffer.from(JSON.stringify(दत्तः), 'utf8') });
      const वस्तु = new NoSQLItem()
        .addString('email', ईमेल)
        .addString('id', आईडी)
        .addString('name', दत्तः.meta?.name || 'Untitled')
        .addString('stratus_path', संचिका_नाम)
        .addString('updated_at', new Date().toISOString());
      await परियोजना_सारणी.updateItem({ item: वस्तु, return: NoSQLReturnValue.NEW });
    },
    async परियोजना_विलोपनम्(ईमेल, आईडी) {
      const परियोजना_सारणी = अनुप्रयोगः.nosql().table(process.env.NOSQL_PROJECTS_TABLE || 'projects');
      try {
        const संचिका_नाम = `${ईमेल}/${आईडी}.ped`;
        const स्ट्रेटस_फोल्डर = अनुप्रयोगः.filestore().folder(process.env.STRATUS_FOLDER_ID || 1);
        const संचिका_सूचिः = await स्ट्रेटस_फोल्डर.getFileDetails({ name: संचिका_नाम });
        if (संचिका_सूचिः) await स्ट्रेटस_फोल्डर.deleteFile(संचिका_सूचिः.id);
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
  const भण्डारः = विकल्पः.भण्डारः || कैटलिस्ट_सारणी_प्राप्तिः(अनुरोधः);

  try {
    if (अनुरोधः.method === 'GET' && मार्गः.endsWith('/health')) {
      return उत्तर_प्रेषणम्(प्रतिक्रिया, 200, { ok: true, service: 'pivotvlsi-mcu-auth' }, मूलम्);
    }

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

module.exports = (अनुरोधः, प्रतिक्रिया) => अनुरोध_प्रबन्धनम्(अनुरोधः, प्रतिक्रिया);
module.exports.अनुरोध_प्रबन्धनम् = अनुरोध_प्रबन्धनम्;
module.exports.कूटशब्द_निर्माणम् = कूटशब्द_निर्माणम्;
module.exports.कूटशब्द_सत्यापनम् = कूटशब्द_सत्यापनम्;
module.exports.टोकन_निर्माणम् = टोकन_निर्माणम्;
module.exports.टोकन_सत्यापनम् = टोकन_सत्यापनम्;
module.exports.पंक्ति_निष्कर्षणम् = पंक्ति_निष्कर्षणम्;
