# PixieDrive Studio — Vercel setup (≈15 min)

Files: index.html (portfolio, packages, booking, T&C, login, admin) · studio.html (gallery editor, admin only + client gallery viewer at /g/<id>) · config.js (edit prices/socials/admin) · firebase.js · firestore.rules · vercel.json

## 1. Firebase (free plan is fine)
1. console.firebase.google.com → Add project → Add **Web app** → copy the config into `config.js` (`firebase: {...}`).
2. **Authentication → Sign-in method**: enable **Google**, **Email/Password**, **Phone**.
3. **Authentication → Settings → Authorized domains**: add your Vercel domain (e.g. `yourname.vercel.app`) and any custom domain.
4. **Firestore Database** → Create database (production mode).
5. Open `firestore.rules`, replace `your-email@gmail.com` with your admin email(s), paste into Firestore → Rules → Publish.
   Use the same emails in `config.js → adminEmails`.

## 2. Fill in config.js
`whatsapp` (digits, e.g. 60123456789), `social` links (Instagram / Threads / WhatsApp), optional `email`, optional `googleAppointmentUrl`.
Prices and T&C are in the same file.

## 3. Deploy
Push this folder to GitHub → Import in Vercel (Framework: **Other**, no build command) — or run `vercel --prod` in the folder.

## 4. Use it
- Sign in with your admin email → **Admin** button (top right): bookings, manage galleries, add/remove admins.
- Open `/studio.html` → build galleries → **Publish to site** → choose Public (portfolio) or Private (client emails/phones).
- Client link: `https://yourdomain/g/<id>` — clients log in with the email/phone you listed.
