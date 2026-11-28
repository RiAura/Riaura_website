# RiAura — Beyond Awakening

RiAura’s website runs on React, Vite and Three.js.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). Run `npm run build` to create a production build in `dist/`, then `npm run preview` to preview that build locally.

For deployments, route direct requests to `/detail/*` to `index.html`. Set `VITE_ASSESSMENT_URL` to configure the assessment destination. The contact page, footer and email drafts use the details in `src/contact.ts`.
