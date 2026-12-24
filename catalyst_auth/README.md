# Zoho Catalyst NoSQL Auth Backend (`catalyst_auth`)

Advanced I/O Node.js function for **PIVOT VLSI Embedded** login & sign-up, backed by **Zoho Catalyst NoSQL**.

## 1. Create the NoSQL Table in Zoho Catalyst Console
1. Open your project in the **Zoho Catalyst Console** → **CloudScale** → **NoSQL**.
2. Click **Create Table**:
   - **Table Name:** `users`
   - **Partition Key:** `email` (Type: `String`)
   - *(No sort key needed)*

## 2. Configure Environment Variables
In Catalyst Console → **Functions** → `pivotvlsi_mcu_auth` → **Environment Variables** (or `catalyst-config.json`):
- `NOSQL_USERS_TABLE`: `users`
- `AUTH_TOKEN_SECRET`: a strong random secret (e.g. `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`)
- `ALLOWED_ORIGINS`: `https://embedded.pivotvlsi.in,http://localhost:8080,http://127.0.0.1:8080`

## 3. Deploy with Catalyst CLI
```bash
npm install
catalyst deploy --only functions:pivotvlsi_mcu_auth
```

## 4. Connect the Frontend
Copy your deployed function URL (e.g. `https://<project>.catalystserverless.in/server/pivotvlsi_mcu_auth`) into `auth/auth.js` (`प्रमाणीकरण_एपीआई_आधारः`).

## Endpoints
| Method | Route | Body / Header | Response |
|---|---|---|---|
| `POST` | `/signup` | `{ "name", "email", "password" }` | `201 { ok, token, user }` |
| `POST` | `/login` | `{ "email", "password" }` | `200 { ok, token, user }` |
| `GET` | `/me` | `Authorization: Bearer <token>` | `200 { ok, user }` |
| `GET` | `/health` | — | `200 { ok, service }` |

## Local Unit Tests
```bash
node test_auth.js
```
