# Fire Flipper: Flame Runner

Run through five worlds with Aisha, jump obstacles, and collect fire orbs. The home screen offers manual play, Auto play, and the full Journey Preview.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Tap or press Space to jump. Hold to sustain a jump. Press Down or S to drop. Use the on-screen buttons on touch devices.

The runner uses the original `fireflipper:v2:` progress keys. Browser storage is specific to the address used to play.

## Verify

```sh
npm run build
npm run test:all
```

The production output is under `dist/`. Asset attribution is in `public/models/CREDITS.md`.
