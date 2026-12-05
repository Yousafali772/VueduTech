# VU Edu Tech — Login / Signup setup (Firebase Auth)

The site now has a **real** login/signup system using **Firebase
Authentication (Email/Password)**. No Cloudflare D1 database and no
Worker code are involved — the site stays a plain static site
(`wrangler.jsonc` is static-assets-only), and all auth runs in the
browser against Firebase.

## What works

| Page | What it does |
|---|---|
| `/join-us/signup/` | Creates an account (full name stored as the Firebase display name, email, password min. 8 chars), then goes to the dashboard |
| `/join-us/login/` | Signs in with email + password, then goes to the dashboard (or `?next=`) |
| `/join-us/forgot/` | Sends a password-reset email via Firebase; always shows the same generic message, so it does not reveal whether an email has an account |
| `/join-us/reset/` | Resets the password from the link in the reset email (Firebase `oobCode`) |
| `/join-us/dashboard/` | Shows the logged-in user's name, email and member-since date; redirects to login when logged out |

The header nav on all 18 indexable pages shows **Login / Sign Up**
when logged out and **Dashboard / Logout** when logged in
(`assets/auth.js`, `onAuthStateChanged`). Firebase persists the
session in the browser (IndexedDB); no password or token is stored by
the site, and no password is ever sent to our own server — it goes
straight to Firebase.

## Deploy — 3 steps (needs the Google account that owns the Firebase project)

### 1. Create the Firebase project (one time)

1. Go to the [Firebase Console](https://console.firebase.google.com/) and
   create a project (any name, e.g. `vuedutech`).
2. **Authentication → Sign-in method → enable "Email/Password".**
3. **Authentication → Settings → Authorized domains → add
   `vuedutech.com`** (and `www.vuedutech.com` if it is used).
4. **Project settings → "Your apps" → Web app (`</>`)** → register the
   app (nickname e.g. `vuedutech-web`) and copy the `firebaseConfig`
   object.

### 2. Paste the config into the site

Open `assets/firebase-config.js` and replace every
`REPLACE_WITH_FIREBASE_...` placeholder with the matching value from
the console:

- `apiKey`, `authDomain`, `projectId`, `storageBucket`,
  `messagingSenderId`, `appId`

These are public client-side identifiers, not secrets — but paste the
real values from the console; do not invent any.

### 3. Deploy

Push to `main` — Cloudflare deploys the static site automatically, as
before. No database migration and no Worker deploy are needed.

## What still does NOT exist

- **No email verification flow** — accounts work immediately after
  signup. `sendEmailVerification` can be added later if wanted.
- **No server-side data** — the dashboard only shows the Firebase
  profile. Saved papers / favourites would need Firestore, which is
  not set up.
- The old reCAPTCHA div on the login/signup forms is still present
  but is **not** server-verified by Firebase Auth (Firebase has its
  own bot protection on the auth endpoints).

## Reverted: Cloudflare D1 auth (do not use)

An earlier version used a Cloudflare Worker + D1 database
(`src/index.js`, `migrations/`, `d1_databases` in `wrangler.jsonc`).
It was removed because the site owner has no Cloudflare account and
the D1 database was never created — pushing it would have broken the
live deploy (placeholder `database_id`). None of that code remains in
this branch: `git log` on `firebase-auth` shows the removal.
