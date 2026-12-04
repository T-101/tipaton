## Tipaton Tammikuu

### "sillä lailla"

Jos tulee tarvetta aloittaa määrämittainen 31pv tipaton
muuna aikana kuin tammikuun ensimmäisenä,
voi urliin lisätä parametrin ?start=[numero] jolloin
päiviä joko lisätään tai vähennetään

Esim: https://saako.ottaa.biss.ee/?start=-8,
jolloin tipattoman laskeminen alkaa jo jouluaattona.

tai: https://saako.ottaa.biss.ee/?start=7
jolloin tipaton alkaa loppiaisen jälkeen

---

#### Run locally

Use Node.js 24 LTS (24.15 or newer). With nvm, run `nvm install` and
`nvm use` to select the version in `.nvmrc`.

```sh
npm ci
cp .env-example .env # optional developer date
npm start
```

Open http://localhost:3000. Alternatively, run `docker compose up`; the
Node 24 container installs the locked dependencies, including build tools,
automatically before every command (including interactive shells).

#### Build production files

```sh
npm run build
npm run preview
```

Deploy the generated `build/` directory. To build using Docker:

```sh
docker compose run --rm app npm run build
```

If you already have a container shell open and see `vite: not found`, run:

```sh
npm ci --include=dev
npm run build
```

Vite is a development dependency required at build time. The container entrypoint
explicitly includes development dependencies even when `NODE_ENV=production`.
After updating the Compose configuration, recreate an existing container with
`docker compose up --force-recreate` to use the new entrypoint.

#### Tests

```sh
npm test
npm run test:watch
```

The app uses React 19 and Vite. Environment variables exposed to the browser
use the `VITE_` prefix: rename `REACT_APP_DEVELOPER_CRACKED` to
`VITE_DEVELOPER_CRACKED` in deployment configuration. These values are
embedded at build time; rebuild after changing them.
