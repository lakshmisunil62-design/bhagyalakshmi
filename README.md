# Bhagyalakshmi setup

## GitHub Pages
Upload `index.html`, `data-loader.js`, `sw.js`, `manifest.webmanifest`, `icon.svg` and the `data/`, `raw/`, `scripts/` folders to the repository root.

## Online Pandit Ji (optional, the API is paid)
1. Cloudflare dashboard → Workers → create a Worker, paste `worker/pandit-worker.js`, deploy.
2. In the Worker's settings add the secret `ANTHROPIC_API_KEY`. Never put the key in the repository.
3. Set a spend limit on the API account and a rate-limit rule on the Worker: the origin check does not stop scripts that fake it.
4. Paste the Worker URL into the app: Settings → AI पंडित सर्वर URL (saved per device).

## Adding scripture or katha text
1. Put a verified, permitted source in `raw/<id>.json`, in the same shape as `raw/gita.json`. `<id>` must match an item in the app (gita, manas, sundar, ekadashi ...).
2. Run `node scripts/build-shards.mjs`, compare the printed first / middle / last entries with your source, then commit `raw/` and `data/`.
3. Shard versions update automatically. A new shard file should also be added to `SHELL` in `sw.js`.
4. When you change app files or `SHELL`, bump `bl-v1` in `sw.js`.
```[cite: 9]

File name mein `README.md` rakhna aur **Commit changes...** daba dena.
