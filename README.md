# Smartlybro website

A simple static site for Smartlybro's apps, deals and referral codes. It needs no build step and no installs.

## Files

| File | What it is |
|---|---|
| `products.js` | **All your deals, channel links and categories. This is the file you edit.** |
| `index.html` | Home page (featured deal, search, category filter, deal cards) |
| `about.html`, `disclosure.html`, `privacy.html`, `404.html` | Text pages |
| `styles.css`, `app.js`, `favicon.svg`, `_headers` | Design and behaviour (you can leave these alone) |

## Add a new deal

1. Open `products.js`.
2. Copy the Kiwi block (from `{` to `}`), paste it after it, and put a comma between the two blocks.
3. Change the `id`, `name`, `link`, `code` and other fields. If you set `featured: true`, the deal also appears in the big box at the top. Only the first featured deal is shown there.
4. Save, commit and push. Cloudflare updates the live site within about a minute.

## Add your channel links

In `products.js`, fill in `socials` (YouTube, Instagram, Telegram, X). Links you leave empty stay hidden.

## Put it online (free, on Cloudflare)

1. **GitHub:** create a new repository called `smartlybro`. Upload all the files in this folder to it, either with "Add file → Upload files" or with git:
   ```bash
   git init && git add . && git commit -m "Smartlybro site" && git branch -M main
   git remote add origin https://github.com/maddy8381/smartlybro.git && git push -u origin main
   ```
2. **Cloudflare:** create a free account at dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, then pick the `smartlybro` repo.
3. Build settings: **Framework preset: None**, **Build command: leave empty**, **Build output directory: `/`**. Click **Deploy**.
4. Your site will be live at `https://smartlybro.pages.dev`, or a similar address if that name is taken.
5. **Optional domain:** buy `smartlybro.com` or `.in`. Then in your Cloudflare project go to **Custom domains → Set up a domain**.

## Preview on your computer

```bash
python3 -m http.server 8765
```
Run this inside this folder, then open http://localhost:8765.
