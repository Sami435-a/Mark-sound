# Mark Sound – website + admin dashboard (Firebase)

Files: `index.html` (website), `admin.html` (dashboard), `firebase-config.js` (your keys), `firestore.rules`, `firebase.json`.

## How it works
- Website forms (quote form + "Send a message") save to Firestore `messages`.
- `admin.html` signs in with Firebase Authentication and shows messages + bookings **live**.
- Security rules: visitors can only *create* a valid message. Only the admin account can read, edit or delete anything.

## Setup (about 10 minutes)
1. https://console.firebase.google.com → **Add project**.
2. **Build → Firestore Database → Create database** (production mode).
3. **Build → Authentication → Get started → Email/Password → Enable.**
4. **Authentication → Users → Add user**: email `markostadele1992@gmail.com` + a strong password of your choice.
   (Use a strong password, not one shared in chat. If you use another email, change it in `firebase-config.js` AND `firestore.rules`.)
5. **Project settings → Your apps → Web (</>)** → register app → copy the config into `firebase-config.js`.
6. **Firestore → Rules** → paste the contents of `firestore.rules` → **Publish**.
7. Host it: `npm i -g firebase-tools`, then in this folder: `firebase login`, `firebase init hosting` (use existing project, public dir `.`, don't overwrite files), `firebase deploy`.
   (ES modules need http(s): don't open the files by double-click.)

Authentication → Settings → Authorized domains: make sure your hosting domain is listed.

## Notes
- Until `firebase-config.js` is filled in, the website falls back to opening an email, and admin shows a setup notice.
- Optional hardening: enable **App Check** (reCAPTCHA) to cut spam submissions.
