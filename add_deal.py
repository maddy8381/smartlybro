#!/usr/bin/env python3
"""
Add a new deal to the TOP of the Smartlybro website.

Run it from the smartlybro folder:

    python3 add_deal.py

It asks for: title, description, link, referral code, reward (and a few
optional extras), adds the deal as the FIRST entry in products.js, and can
publish it to GitHub straight away (Cloudflare then updates the live site).

You can also pass everything at once, no questions asked:

    python3 add_deal.py --title "CRED" --description "Pay bills, earn rewards" \
        --link "https://..." --code "ABC123" --reward "Get ₹50 cashback" --publish
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PRODUCTS = HERE / "products.js"
MARKER = "window.PRODUCTS = ["


def read_categories(src: str) -> list[str]:
    m = re.search(r"window\.CATEGORIES\s*=\s*(\[.*?\]);", src, re.S)
    try:
        return [c for c in json.loads(m.group(1)) if c != "All"] if m else []
    except json.JSONDecodeError:
        return []


def existing_ids(src: str) -> set[str]:
    return set(re.findall(r'^\s*id:\s*"([^"]+)"', src, re.M))


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s or "deal"


def ask(label: str, default: str = "", required: bool = False) -> str:
    hint = f" [{default}]" if default else (" (required)" if required else " (Enter to skip)")
    while True:
        val = input(f"{label}{hint}: ").strip()
        if not val:
            val = default
        if val or not required:
            return val
        print("  This one is needed.")


def yes(label: str, default: bool) -> bool:
    d = "Y/n" if default else "y/N"
    val = input(f"{label} ({d}): ").strip().lower()
    return default if not val else val.startswith("y")


def js_block(d: dict) -> str:
    v = lambda x: json.dumps(x, ensure_ascii=False)
    points = ",\n".join(f"      {v(p)}" for p in d["points"])
    return (
        "  {\n"
        f"    id: {v(d['id'])},\n"
        f"    name: {v(d['name'])},\n"
        f"    category: {v(d['category'])},\n"
        f"    tagline: {v(d['tagline'])},\n"
        f"    points: [{chr(10) + points + chr(10) + '    ' if points else ''}],\n"
        f"    link: {v(d['link'])},\n"
        f"    code: {v(d['code'])},\n"
        f"    reward: {v(d['reward'])},\n"
        f"    cta: {v(d['cta'])},\n"
        f"    badge: {v(d['badge'])},\n"
        f"    logo: {v(d['logo'])},\n"
        f"    color: {v(d['color'])},\n"
        f"    featured: {'true' if d['featured'] else 'false'}\n"
        "  },\n"
    )


def git(*args: str) -> bool:
    print("$ git " + " ".join(args))
    return subprocess.run(["git", *args], cwd=HERE).returncode == 0


def main() -> None:
    p = argparse.ArgumentParser(description="Add a deal to the top of the Smartlybro site.")
    p.add_argument("--title")
    p.add_argument("--description")
    p.add_argument("--link")
    p.add_argument("--code", default=None)
    p.add_argument("--reward", default=None)
    p.add_argument("--category", default=None)
    p.add_argument("--logo", default=None, help='emoji, or image path like "/images/x.png"')
    p.add_argument("--button", default=None, help="button text")
    p.add_argument("--point", action="append", default=None, help="bullet point (repeatable)")
    p.add_argument("--top-pick", action="store_true", help="also show it in the big Top pick box")
    p.add_argument("--publish", action="store_true", help="commit and push to GitHub")
    a = p.parse_args()
    quick = bool(a.title and a.description and a.link)

    src = PRODUCTS.read_text(encoding="utf-8")
    if MARKER not in src:
        sys.exit(f"Couldn't find '{MARKER}' in products.js, so nothing was changed.")
    cats = read_categories(src)

    if not quick:
        print("\n➕ New Smartlybro deal (it goes to the top of the list)\n")
    title = a.title or ask("Title", required=True)
    desc = a.description or ask("Description (one line)", required=True)
    link = a.link or ask("Link", required=True)
    while not re.match(r"^https?://", link):
        if quick:
            sys.exit("The link must start with http:// or https://")
        link = ask("Link must start with https:// — try again", required=True)
    code = a.code if a.code is not None else ("" if quick else ask("Referral code"))
    reward = a.reward if a.reward is not None else ("" if quick else ask("Reward (e.g. Get ₹100 cashback)"))

    default_cat = "Apps" if "Apps" in cats else (cats[0] if cats else "Apps")
    if a.category:
        category = a.category
    elif quick:
        category = default_cat
    else:
        print("Categories: " + ", ".join(cats))
        category = ask("Category", default_cat)
    logo = a.logo or ("🎁" if quick else ask("Logo (emoji or /images/file.png)", "🎁"))
    short_name = re.split(r"\s+[—–-]\s+", title)[0]
    cta = a.button or f"Get {short_name}"
    points = a.point if a.point is not None else []
    if not quick and a.point is None:
        print("Bullet points (Enter on an empty line to finish):")
        while len(points) < 5:
            pt = input("  • ").strip()
            if not pt:
                break
            points.append(pt)
    top_pick = a.top_pick or (False if quick else yes("Make it the big Top pick at the top?", False))

    ids = existing_ids(src)
    base = slugify(title)
    new_id, n = base, 2
    while new_id in ids:
        new_id, n = f"{base}-{n}", n + 1

    deal = dict(id=new_id, name=title, category=category, tagline=desc, points=points,
                link=link, code=code, reward=reward, cta=cta,
                badge="Top pick" if top_pick else "", logo=logo,
                color="#ffffff" if logo.startswith("/") else "#eef2ff", featured=top_pick)

    if top_pick:  # only one Top pick at a time
        src = re.sub(r"featured:\s*true", "featured: false", src)
        src = re.sub(r'badge:\s*"Top pick"', 'badge: ""', src)
    if category not in cats:  # add new category to the filter list
        src = re.sub(r"(window\.CATEGORIES\s*=\s*\[.*?)(\];)",
                     lambda m: m.group(1) + ", " + json.dumps(category, ensure_ascii=False) + m.group(2),
                     src, count=1, flags=re.S)

    i = src.index(MARKER) + len(MARKER)
    src = src[:i] + "\n" + js_block(deal) + src[i:].lstrip("\n")
    PRODUCTS.write_text(src, encoding="utf-8")
    print(f"\n✅ Added “{title}” at the top of products.js")

    if a.publish or (not quick and yes("Publish to the website now?", True)):
        ok = git("add", "products.js") and git("commit", "-m", f"Add deal: {title}") and git("push")
        print("\n🚀 Pushed. The site updates in about a minute." if ok
              else "\n⚠️  Saved locally, but publishing failed. Run: git push")
    else:
        print("Not published yet. When ready: git add products.js && git commit -m 'Add deal' && git push")


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        sys.exit("\nCancelled. Nothing was changed.")
