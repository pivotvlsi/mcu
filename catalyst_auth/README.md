# Zoho Catalyst Auth & Stratus Cloud Storage (`catalyst_auth`)

Advanced I/O Node.js function for **PIVOT VLSI Embedded** login, sign-up, and `.ped` cloud project storage backed by **Zoho Catalyst NoSQL** + **Zoho Catalyst Stratus**.

## 1. Create the NoSQL Tables in Zoho Catalyst Console
Open **Zoho Catalyst Console** → **CloudScale** → **NoSQL**:
1. **`users`** table:
   - **Partition Key:** `email` (`String`)
2. **`projects`** table (stores project index & Stratus key):
   - **Partition Key:** `email` (`String`)
   - **Sort Key:** `id` (`String`)

## 2. Create the Stratus Bucket
Open **Zoho Catalyst Console** → **CloudScale** → **Stratus**:
1. Click **Create Bucket**:
   - **Bucket Name:** `pivotvlsi-ped-projects` (must match `STRATUS_PED_BUCKET`)
   - **Access:** Private (only this Catalyst function reads/writes `.ped` objects)
2. `.ped` files are stored as JSON objects at `projects/<sha256(email)[0..15]>/<project_id>.ped`.

## 3. Configure Environment Variables
> `catalyst-config.json` is **git-ignored** because it holds `AUTH_TOKEN_SECRET`. Create it locally from the template:
> `copy catalyst-config.example.json catalyst-config.json` and set a real secret. Never commit it.

In Catalyst Console → **Functions** → `pivotvlsi_mcu_auth` → **Environment Variables** (or `catalyst-config.json`):
- `NOSQL_USERS_TABLE`: `users`
- `NOSQL_PROJECTS_TABLE`: `projects`
- `STRATUS_PED_BUCKET`: `pivotvlsi-ped-projects`
- `AUTH_TOKEN_SECRET`: a strong random secret (`node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`)
- `ALLOWED_ORIGINS`: `https://embedded.pivotvlsi.in,http://localhost:8080,http://127.0.0.1:8080`

## 4. Deploy with Catalyst CLI
```bash
npm install
catalyst deploy --only functions:pivotvlsi_mcu_auth
```

## 5. Connect the Frontend
Set your deployed function URL (e.g. `https://<project>.catalystserverless.in/server/pivotvlsi_mcu_auth`) in `auth/auth.js` (`पूर्वनिर्धारित_एपीआई`).

## Endpoints
| Method | Route | Auth | Description |
|---|---|---|---|
| `POST` | `/signup` | Public | Create user in NoSQL `users` table |
| `POST` | `/login` | Public | Verify password & issue 7-day Bearer token |
| `GET` | `/me` | Bearer | Return current user profile |
| `GET` | `/projects/all` | Public | List public project metadata |
| `GET` | `/projects` | Bearer | List signed-in user's `.ped` projects |
| `POST` | `/projects` | Bearer | Save new `.ped` to Stratus + index in NoSQL `projects` |
| `GET` | `/projects/:id` | Bearer | Download `.ped` from Stratus |
| `PUT` | `/projects/:id` | Bearer | Overwrite `.ped` in Stratus + update metadata |
| `DELETE` | `/projects/:id` | Bearer | Delete `.ped` from Stratus + remove metadata |
| `GET` | `/health` | Public | Health check & configured `stratus_bucket` |
| `GET` | `/seed` | Public | Seed a single demo `.ped` to Stratus (for testing) |
| `GET` | `/seed-examples` | Public | Bulk-seed all 6 example `.ped` from GitHub `examples/` into Stratus |

## Seeding Example Projects

The `/seed-examples` endpoint uploads the 6 example `.ped` circuits from the `examples/` directory (fetched from GitHub `main` branch) into Stratus under `demo@pivotvlsi.in` with `listing: 'public'`:

| Example | Description |
|---|---|
| `led_blink` | LED Blink on D13 (PB5) |
| `button_led` | Push Button on D2 controls LED on D13 |
| `led_chaser` | 4-LED Running Light Chaser on D8..D11 |
| `binary_counter_4bit` | 4-Bit Binary Counter on 4 LEDs |
| `traffic_light` | 3-LED Traffic Light Controller |
| `seg8_counter` | 7-Segment Display Counter |

### Prerequisites
1. The Stratus bucket `pivotvlsi-ped-projects` **must exist** before seeding — create it in the Catalyst Console (see §2).
2. The `projects` NoSQL table must exist with partition key `email` and sort key `id`.
3. The function must be deployed: `catalyst deploy --only functions`

### How to Seed
```bash
curl https://pasupathi-vlsi-60087793496.development.catalystserverless.in/server/pivotvlsi_mcu_auth/seed-examples
```

The response reports success/failure per example:
```json
{
  "ok": true,
  "seeded": [
    { "id": "led_blink", "ok": true, "stratus_key": "projects/<hash>/led_blink.ped" },
    ...
  ]
}
```

### Why Bucket Creation Is Console-Only
Zoho Catalyst Stratus does not expose a create-bucket API — neither the Node.js SDK (`zcatalyst-sdk-node` v3.4) nor the CLI (`catalyst` v1.27) support it. The SDK provides `listBuckets()`, `headBucket()`, and `bucket()` (reference), but no `createBucket()`. Bucket creation must be done manually in:

**Catalyst Console → CloudScale → Stratus → Create Bucket**

This is a one-time setup step per environment.

## Local Unit Tests
```bash
node test_auth.js
```
