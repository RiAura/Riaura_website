# RiAura — Beyond Awakening

Run `npm ci` from this directory, then use `npm run web`, `npm run ios`, or `npm run android`. Use `npm run build:web` to export static web pages to `dist/`.

Run `npm run lint` and `npm run typecheck` before shipping. Run `npx expo export --platform ios --platform android` to verify both native bundles.

Set `EXPO_PUBLIC_ASSESSMENT_URL` to the live HTTPS assessment entry point. Until configured, the Assessment page shows contact and sample Cognitive Passport options. The contact form opens a user-reviewed email draft. Set `EXPO_PUBLIC_CONTACT_EMAIL` to the verified team inbox if it differs from the prototype address, `hello@riaura.com`. Published event dates, registration links, and approved privacy and terms copy are pending.

The original web experience in this branch runs from the parent directory.
