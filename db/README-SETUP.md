# VU Edu Tech — TiDB Database Setup (Roman Urdu)

## Kya bana hai
- `db/schema.sql` — tables: `users`, `payments`, `pro_codes`, `lms_requests`
- `functions/api/payment-submit.js` — student payment record save karta hai (pending)
- `functions/api/pro-verify.js` — Pro code database se check hota hai
- `functions/api/admin-approve.js` — admin approve kare to Pro code database se issue hota hai

## Payment flow (sach yeh hai)
Easypaisa ka koi public API nahi hai, is liye payment automatic verify nahi ho sakti.
Flow yeh hoga:
1. Student Easypaisa 03441163937 par Rs. 1,000 (Pro) / Rs. 4,500 (LMS Support) bhejta hai.
2. Website par apna WhatsApp number + transaction ID submit karta hai — record database mein `pending` save.
3. Screenshot WhatsApp 03078757000 par bhejta hai.
4. Sir Sharjeel screenshot check karke approve karte hain — payment `approved`, Pro code database se ban kar milta hai, student ko WhatsApp par bhejna hai.

## User ko kya karna hai (ek dafa)
1. https://tidbcloud.com par login karein (apne Chrome mein).
2. **Create Cluster** → **Serverless** (free) → region qareebi (Singapore) → cluster naam `vuedutech`.
3. Cluster ban jaye to **Connect** par click karein, wahan Host, User, Password milega.
   Password sirf wahan se copy karke Cloudflare mein dalna hai, chat mein nahi bhejna.
4. TiDB console ke **SQL Editor** mein `db/schema.sql` ka poora script chala dein.
5. Cloudflare dashboard → Pages → vuedutech project → Settings → Environment variables mein yeh add karein:
   - `TIDB_HOST`, `TIDB_USER`, `TIDB_PASSWORD`, `TIDB_DATABASE` = `vuedutech`
   - `ADMIN_TOKEN` = apna rakha hua lamba secret (approve ke liye)
6. Yeh ho jaye to Muse ko batayein, phir code push karke live test hoga:
   ek test payment submit, approve, Pro code verify.

## Note
- Credentials sirf Cloudflare environment variables mein hain, repo/code mein kabhi nahi.
- `@tidbcloud/serverless` package Cloudflare Pages build mein chahiye hoga;
  push se pehle `package.json` mein dependency add karni hai (connection verify honay par).

## A to Z backend (28 Dec 2026)
Tables: users, sessions, payments, pro_codes, lms_requests, contact_messages,
newsletter_subscribers, mcq_scores, admin_logs.
API: /api/auth-signup, /api/auth-login, /api/auth-me, /api/auth-logout,
/api/payment-submit, /api/pro-verify, /api/lms-request, /api/contact,
/api/newsletter, /api/mcq-score, /api/admin-list, /api/admin-approve.
Security: PBKDF2 password hash, HttpOnly Secure session cookie (token hash DB mein),
rate limiting, input validation, parameterized queries, CORS sirf vuedutech.com,
admin token (x-admin-token), security headers _headers mein (CSP, HSTS, X-Frame-Options).
Env vars Cloudflare Pages mein: TIDB_HOST, TIDB_USER, TIDB_PASSWORD, TIDB_DATABASE, ADMIN_TOKEN.
Jab tak env vars set na hon API 503 degi aur website purane Pro hash fallback par chalegi.
