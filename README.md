# Smartlybro website

Live: https://smartlybro.tech-bro.workers.dev

## Add a new deal (it goes to the top)

In Terminal, inside this folder:

```bash
python3 add_deal.py
```

It asks for **title, description, link, referral code and reward**, plus a category, a logo and bullet points, all of which you can skip. It then asks whether to make the deal the Top pick and whether to publish now. If you say yes to publishing, it pushes to GitHub and Cloudflare updates the live site in about a minute.

To give everything in one line, with no questions:

```bash
python3 add_deal.py --title "App name" --description "One line about it" --link "https://..." --code "CODE123" --reward "Get ₹100 cashback" --publish
```

Optional extras: `--category "Apps"`, `--logo "🎁"` or `--logo "/images/app.png"`, `--point "bullet"` (can be repeated), `--top-pick`.

## Edit or remove a deal

Open `products.js`, change or delete that deal's `{ ... },` block, then:

```bash
git add products.js && git commit -m "Update deals" && git push
```

## Files

- `products.js`: all deals, categories and channel links
- `index.html`, `about.html`, `disclosure.html`, `privacy.html`, `404.html`: pages
- `styles.css`, `app.js`, `favicon.svg`, `images/`: design and behaviour
- `add_deal.py`: the add-a-deal script. It isn't published on the website; `.assetsignore` keeps it off.
