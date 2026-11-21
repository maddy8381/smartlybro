(function () {
  const S = window.SITE || {};
  const PRODUCTS = window.PRODUCTS || [];
  const CATS = window.CATEGORIES || ["All"];

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Footer socials + year (runs on every page)
  const socials = document.getElementById("socials");
  if (socials && S.socials) {
    const labels = { youtube: "YouTube", instagram: "Instagram", telegram: "Telegram", x: "X" };
    socials.innerHTML = Object.entries(S.socials)
      .filter(([, url]) => url)
      .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${labels[k] || k}</a>`)
      .join("");
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Copy-code buttons
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".copy");
    if (!btn) return;
    const code = btn.dataset.code;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const t = document.createElement("textarea");
      t.value = code; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch {}
      t.remove();
    }
    btn.textContent = "Copied!";
    btn.classList.add("done");
    setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1600);
  });

  const codeBox = (p) => p.code ? `
    <div class="code">
      <div><small>Referral code</small><strong>${esc(p.code)}</strong></div>
      <button class="copy" type="button" data-code="${esc(p.code)}" aria-label="Copy code ${esc(p.code)}">Copy</button>
    </div>${p.reward ? `<div class="reward">🎁 ${esc(p.reward)}</div>` : ""}` : "";

  const isImg = (s) => /\.(svg|png|jpe?g|webp|gif)$/i.test(s || "");
  const logo = (p) => isImg(p.logo)
    ? `<img src="${esc(p.logo)}" alt="${esc(p.name)} logo">`
    : esc(p.logo);

  const linkBtn = (p) =>
    `<a class="btn" href="${esc(p.link)}" target="_blank" rel="sponsored nofollow noopener">${esc(p.cta || "Get it")} →</a>`;

  // Featured box
  const featured = document.getElementById("featured");
  const top = PRODUCTS.find((p) => p.featured);
  if (featured && top) {
    featured.innerHTML = `
      <div class="icon" style="background:${esc(top.color)}">${logo(top)}</div>
      <div>
        ${top.badge ? `<span class="badge">${esc(top.badge)}</span>` : ""}
        <h2>${esc(top.name)}</h2>
        <p>${esc(top.tagline)}</p>
      </div>
      <div class="actions">${linkBtn(top)}${codeBox(top)}</div>`;
  } else if (featured) {
    featured.remove();
  }

  // Grid + filters
  const grid = document.getElementById("grid");
  const chips = document.getElementById("chips");
  const search = document.getElementById("search");
  if (!grid) return;

  let active = "All";
  const used = new Set(PRODUCTS.map((p) => p.category));
  const cats = CATS.filter((c) => c === "All" || used.has(c));

  chips.innerHTML = cats
    .map((c) => `<button class="chip" type="button" aria-pressed="${c === active}" data-cat="${esc(c)}">${esc(c)}</button>`)
    .join("");
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    active = b.dataset.cat;
    chips.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", x === b));
    render();
  });
  search.addEventListener("input", render);

  function render() {
    const q = search.value.trim().toLowerCase();
    const list = PRODUCTS.filter((p) =>
      (active === "All" || p.category === active) &&
      (!q || [p.name, p.tagline, p.category, ...(p.points || [])].join(" ").toLowerCase().includes(q))
    );
    grid.innerHTML = list.length ? list.map((p) => `
      <article class="card" id="${esc(p.id)}">
        <div class="card-head">
          <div class="icon" style="background:${esc(p.color)}">${logo(p)}</div>
          <div>
            <h3>${esc(p.name)}</h3>
            <span class="cat">${esc(p.category)}</span>
            ${p.badge ? ` <span class="badge">${esc(p.badge)}</span>` : ""}
          </div>
        </div>
        <p>${esc(p.tagline)}</p>
        ${p.points?.length ? `<ul class="points">${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        <div class="actions">${codeBox(p)}${linkBtn(p)}</div>
      </article>`).join("") : `<p class="empty">No deals match that yet.</p>`;
  }
  render();
})();
