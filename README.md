# 🌸 Mitrengo — Tambajotra Sosialy Malagasy (VERSION LITE)

Version **lite** nadio tsara : nanesorana ny fako rehetra (patch scripts, test scripts,
dossier android duplicate, backups), ary ny anarana rehetra dia **Mitrengo** izao.

## ✨ Ny vavao amin'ity version lite ity

- **Anarana**: Trengo/Tsengo rehetra → **Mitrengo** (fichiers, codes, icons, manifest, SW)
- **Fako nesorina**: `patch-*.cjs`, `test-*.mjs`, `*.patch`, `part*.txt`, `*.py` scripts,
  `tools/`, `.github/`, `android/`, dossier `Tsengo/` duplicate, `telegram.BACKUP.js`,
  screenshots `notif-*.png`, icons `tsengo-*` duplicates
- **Lite mode**: mbola **ON by default** (toy Facebook Lite — tsy maka données be,
  thumbnails kely, tsy auto-play video)
- **index.html** madio: tsy misy comment fragment na meta duplicate

## 🧱 Stack

- **React + Vite** — Frontend
- **Firebase** — Auth + Firestore + Realtime DB
- **Cloudinary** — Sary/video
- **OneSignal** — Push notifications
- **Render** — Hosting

## 🚀 Setup

1. Firebase project **mitrengo** → Auth (Email/Password) + Firestore + Realtime DB
2. Cloudinary free account → unsigned upload preset
3. OneSignal → Web Push → Site URL `https://mitrengo.onrender.com`
4. Asio ny `.env` (jereo `.env.example`)
5. Deploy: Render → Environment Variables → Redeploy

```bash
npm install
npm run dev     # development
npm run build   # production
```

## ⚠️ Zavatra tadiavina marina

- **Backend URL**: ovay ho `https://mitrengo-backend.onrender.com` raha mitovy ny anarana
  (izao dia efa izany no default ao amin'ny code). Raha tsy ovaina ilay backend, avereno
  ao amin'ny `.env`: `VITE_BACKEND_URL=<url-backend-ohatra>`
- **Firebase config**: soloina ny an'ny projet Firebase **mitrengo** manokana
- **Fanorona**: misy Firebase projet separé `mitrengo-fanorona` (afaka ovaina ao
  amin'ny `src/games/fanorona/fanoronaOnline.js` sy `public/fanorona.html`)

## 🔔 Notifications

| Event | Firestore | OneSignal Push |
|---|---|---|
| Message vaovao | ✅ | ✅ |
| Reaction | ✅ | ✅ |
| Comment | ✅ | ✅ |
| Friend request | ✅ | ✅ |

**App mihidy** → OneSignal push 📱 · **App miasa** → Firestore real-time ⚡
