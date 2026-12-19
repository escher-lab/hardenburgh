# hardenburgh.me

Personal websume for Ian Hardenburgh, built with React, TypeScript, Tailwind CSS, and Vite. Configured for static deployment to GitHub Pages with the custom domain **hardenburgh.me**.

## Local Development

Requires Node.js 20+ (LTS recommended).

```bash
npm install --legacy-peer-deps
npm run dev
```

Build the static production bundle into `dist/`:

```bash
npm run build
```

## Deploying to GitHub Pages (`hardenburgh.me`)

1. Push all files (including `.github/workflows/deploy.yml` and `public/CNAME`) to the `main` branch of your `hardenburgh` repository.
2. On GitHub, go to **Settings → Pages**:
   - Under **Build and deployment → Source**, choose **GitHub Actions**.
   - Confirm **Custom domain** is set to `hardenburgh.me` and check **Enforce HTTPS** once DNS verifies.
3. Configure DNS at your domain registrar for `hardenburgh.me`:
   - Add four **A** records pointing `@` to GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Optionally add a **CNAME** record for `www` pointing to `escher-lab.github.io` (GitHub will redirect `www.hardenburgh.me` to `hardenburgh.me`).
4. Every push to `main` automatically rebuilds and publishes the site via GitHub Actions.
