# Chess Master website

The landing page for Chess Master, a free offline chess app for Android. It is a
static site (Next.js App Router with `output: "export"`): `npm run build` writes
plain HTML, CSS and JavaScript to `out/`, which any static host can serve.

The colours, logo and board follow the app itself (its dark and light palettes,
the king launcher icon and the default Jade board).

## Requirements

- Node.js 20.9 or newer (22 recommended)
- npm

## Commands

```bash
npm install          # install dependencies
npm run dev          # development server at http://localhost:3000
npm run build        # static export to ./out
npm start            # serve ./out locally (after a build)
npm run typecheck    # TypeScript
npm run lint         # ESLint
npm test             # unit tests (Vitest)
npm run format       # Prettier
npm run check        # typecheck, lint, tests and build in one go
```

## Releasing a new APK version

All download details live in one file, `config/release.ts`:

| Field        | What to put there                                        |
| ------------ | -------------------------------------------------------- |
| `version`    | The app version, e.g. `1.0.1`                            |
| `apkUrl`     | Direct link to the APK in the public releases repository |
| `sizeBytes`  | The APK size in bytes                                    |
| `sha256`     | The APK's SHA-256 checksum                               |
| `updatedAt`  | Release date, `YYYY-MM-DD`                               |
| `minAndroid` | Lowest supported Android version                         |

Get the size and checksum on Windows with PowerShell:

```powershell
(Get-Item .\chess-master-1.0.1.apk).Length
(Get-FileHash .\chess-master-1.0.1.apk -Algorithm SHA256).Hash.ToLower()
```

Do not put the APK file in this repository. Upload it to the public releases
repository (a GitHub Release) and link to it.

## Screenshots

The "Inside the app" carousel uses real screenshots when they exist:

```
public/screenshots/home.webp
public/screenshots/computer.webp
public/screenshots/review.webp
public/screenshots/puzzles.webp
public/screenshots/wifi.webp
public/screenshots/stats.webp
```

`.png` works too. Use portrait phone screenshots with the status bar and
navigation bar cropped off. Any screen without a file is drawn as a mock-up
from the app's layout, and the caption under the carousel says which ones.

## Deploying

Set `siteUrl` in `config/release.ts` to the final address first: it is used for
the canonical link, Open Graph tags, `sitemap.xml` and `robots.txt`.

- **Vercel**: import the repository. The defaults work (build `npm run build`,
  output `out`).
- **Netlify**: build command `npm run build`, publish directory `out`.
- **GitHub Pages** (project page, served under `/<repo>/`): build with
  `NEXT_PUBLIC_BASE_PATH=/<repo> npm run build` and publish `out/`. Add an empty
  `out/.nojekyll` file so the `_next` folder is served.

## Credits

- Stockfish chess engine (in the app), GNU GPL v3
- Chess pieces: cburnett by Colin M.L. Burnett, CC BY-SA 3.0
- The Opera Game (Morphy, Paris 1858) is public domain
- Fonts: Fraunces and Instrument Sans, SIL Open Font License
