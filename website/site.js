{
const S = window.SITE, D = window.DASHBOARDS, A = window.AUTOMATIONS, W = window.WORKSHOPS;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const P = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const PATHS = {
  chart: '<path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  dollar: '<path d="M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 2 2.6 4.5 3 4.5 1.4 4.5 3.3-2 3.2-4.5 3.2-4.5-1.4-4.5-3"/>',
  inbox: '<path d="M3.5 13 6 5h12l2.5 8v5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M3.5 13H9l1 2h4l1-2h5.5"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  check: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.3-4.3L4 9M4 4v5h5M4 13a8 8 0 0 0 14.3 4.3L20 15m0 5v-5h-5"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  layers: '<path d="m12 4 8.5 4.5L12 13 3.5 8.5z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8M16 5.6a3.2 3.2 0 0 1 0 6M17.5 14.6c1.7.6 2.7 2.2 3 4.4"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  wrench: '<path d="M14.5 5.5a4 4 0 0 0 4.8 5.2l-8.6 8.6a2 2 0 0 1-2.9-2.9l8.6-8.6"/>'
};
PATHS.home = '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>';
const ic = n => `<svg viewBox="0 0 24 24" ${P} aria-hidden="true">${PATHS[n] || PATHS.spark}</svg>`;
window.ic = ic;

/* Shared nav + footer */
const here = (location.pathname.split("/").pop() || "index.html");
const section = { "dashboard.html": "dashboards.html", "automation.html": "automations.html" }[here] || here;
const nav = document.querySelector("[data-nav]");
if (nav) {
  nav.className = "nav";
  nav.innerHTML = `<div class="wrap"><a class="brand" href="index.html" aria-label="Orbit Northwest home"><img src="assets/orbit-nw-horizontal-dark-bg.png" alt="Orbit NW" width="600" height="185"></a>
  <ul>${S.nav.map(n => `<li><a href="${n.href}"${n.href === section ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("")}<li class="m-cta"><a href="contact.html">Let's talk</a></li></ul>
  <a class="btn pink cta" href="contact.html">Let's talk</a>
  <button class="menu-btn" aria-label="Open menu" aria-expanded="false">${ic("menu")}</button></div>`;
  const b = nav.querySelector(".menu-btn");
  b.addEventListener("click", () => { const o = nav.classList.toggle("open"); b.setAttribute("aria-expanded", o); b.innerHTML = ic(o ? "close" : "menu"); });
}
const foot = document.querySelector("[data-footer]");
if (foot) {
  foot.className = "footer";
  foot.innerHTML = `<div class="wrap"><img class="badge" src="assets/orbit-nw-logo-dark-bg.png" alt="Orbit NW logo" width="600" height="600">
  <div><h4>Explore</h4><ul>${S.nav.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul></div>
  <div><h4>Popular</h4><ul>${A.slice(0, 4).map(a => `<li><a href="automation.html#${a.id}">${esc(a.name)}</a></li>`).join("")}</ul></div>
  <div><h4>Say hi</h4><ul><li><a href="contact.html">Send us a message</a></li><li>${esc(S.email)}</li><li>${esc(S.phone)}</li><li>${esc(S.area)}</li></ul></div>
  <p class="small">© 2026 Orbit Northwest. AI help for everyday business. Dashboards and automations shown are samples.</p></div>`;
}

/* Header: clear over the starry hero, soft glass once the page scrolls */
if (nav) {
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
}

/* Hand-drawn night: the logo is inked by hand, so the sky and the grid floor are too.
   inkStars: little uneven ink flecks instead of perfect dots.
   drawFloor: a perspective grid whose lines are drawn as slightly wobbly strokes of varying weight, roughened
   by an SVG filter so the edges look inked, with a hand-drawn horizon line. The cross lines drift very slowly toward
   you; they keep their own fixed wobble (the roughening filter stays on the still lines only) so nothing shimmers. Used under the planet on the home page and along the bottom of every inner-page header. */
window.inkStars = (n, rnd) => Array.from({ length: n }, (_, i) => {
  const s = 1.2 + rnd() * 1.8, r = () => (35 + rnd() * 30).toFixed(0);
  return `<i style="left:${(rnd() * 100).toFixed(2)}%;top:${(rnd() * 100).toFixed(2)}%;--s:${s.toFixed(1)}px;--d:${(rnd() * 6).toFixed(1)}s;` +
    `border-radius:${r()}% ${r()}% ${r()}% ${r()}%;transform:rotate(${(rnd() * 90).toFixed(0)}deg) scaleX(${(0.75 + rnd() * 0.5).toFixed(2)})"${i % 4 ? "" : ' class="tw"'}></i>`;
}).join("");
window.drawFloor = (host, { line = true, vanish = 1.25, rows = 10, gapX = 96, opacity = 0.36 } = {}) => {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "ink-floor"); svg.setAttribute("aria-hidden", "true");
  host.appendChild(svg);
  const id = "rough" + Math.random().toString(36).slice(2, 7);
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, cross, t0 = performance.now(), raf;
  /* a wobbly stroke from (x1,y1) to (x2,y2); the wobble is fixed per line so it doesn't shimmer */
  const wob = (x1, y1, x2, y2, seed, amp) => {
    const n = 7, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    let d = `M${x1.toFixed(1)} ${y1.toFixed(1)}`;
    for (let k = 1; k <= n; k++) {
      const t = k / n, j = k < n ? (hash(seed, k) - 0.5) * 2 * amp : 0;
      const px = x1 + dx * t + nx * j, py = y1 + dy * t + ny * j;
      const ct = (k - 0.5) / n, cj = (hash(seed, k + 40) - 0.5) * 2 * amp;
      d += ` Q${(x1 + dx * ct + nx * cj).toFixed(1)} ${(y1 + dy * ct + ny * cj).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    return d;
  };
  const build = () => {
    W = host.clientWidth; H = host.clientHeight; if (!W || !H) return;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
    const V = H * vanish, cx = W / 2;
    let rails = "";
    const N = Math.ceil(W / gapX) + 2;
    for (let j = -N; j <= N; j++) {
      const xb = cx + j * gapX * 1.6, xt = cx + (xb - cx) * V / (H + V);
      rails += `<path d="${wob(xt, 0, xb, H, j + 100, 2.6)}" stroke-width="${(0.9 + hash(j, 7) * 1.4).toFixed(2)}"/>`;
    }
    svg.innerHTML = `<defs><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter>
      <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".35" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient>
      <mask id="${id}m"><rect width="${W}" height="${H}" fill="url(#${id}f)"/></mask></defs>
      <g mask="url(#${id}m)" fill="none" stroke="#05C6AF" stroke-linecap="round" opacity="${opacity}"><g filter="url(#${id})">${rails}</g><g class="cross"></g></g>` +
      (line ? `<g filter="url(#${id})" fill="none" stroke-linecap="round"><path d="${wob(-10, 1.5, W + 10, 1.5, 999, 1.2)}" stroke="#05C6AF" stroke-width="7" opacity=".18"/><path d="${wob(-10, 1.5, W + 10, 1.5, 999, 1.2)}" stroke="#2FE0C9" stroke-width="1.8" opacity=".85"/></g>` : "");
    cross = svg.querySelector(".cross");
    frame(performance.now());
  };
  const frame = now => {
    if (!cross) return;
    const ph = reduce ? 0.35 : ((now - t0) / 1000 * 0.045) % 1, V = H * vanish, cx = W / 2;
    let d = "";
    for (let n = 0; n < rows; n++) {
      const z = n + 1 - ph; if (z <= 0.15) continue;
      const y = H * (1.15 / (z * 0.55 + 0.6)) - H * 0.16; if (y < 2 || y > H) continue;
      const half = (W * 0.5 + 2 * gapX) * (y + V) / (H + V) * 1.6;
      const lineId = Math.floor((now - t0) / 1000 * 0.045 + 1e-6) * 1 + n; /* identity moves with the line */
      d += `<path d="${wob(cx - half, y, cx + half, y, reduce ? n : lineId, 1 + 2.2 * y / H)}" stroke-width="${(0.7 + (0.9 + hash(lineId, 3) * 0.8) * y / H).toFixed(2)}"/>`;
    }
    cross.innerHTML = d;
  };
  new ResizeObserver(build).observe(host);
  if (!reduce) { const loop = now => { frame(now); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
};
document.querySelectorAll(".hero .grid-bg").forEach(g => window.drawFloor(g, { line: false, vanish: 1.6, rows: 8, gapX: 80, opacity: 0.16 }));

/* Stars behind every inner-page hero, so the night sky runs all the way up behind the header */
document.querySelectorAll(".hero").forEach(h => {
  if (h.querySelector(".hx-stars")) return;
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const st = document.createElement("div"); st.className = "hx-stars"; st.setAttribute("aria-hidden", "true");
  st.innerHTML = window.inkStars(46, rnd);
  h.prepend(st);
});

/* One continuous page: where a dark section meets a light one, its edge is faded out with a mask (see site.css),
   so the dark simply thins away into whatever cream and color wash lies behind it, with no line anywhere */
{
  const parts = [...document.body.children].filter(e => /^(HEADER|SECTION|FOOTER)$/.test(e.tagName) && !e.hidden);
  const dark = e => e.matches(".hx,.hero,.night,.plum,.footer");
  parts.forEach((e, i) => {
    if (!dark(e)) return;
    const add = side => e.classList.add("has-f" + side);
    if (parts[i - 1] && !dark(parts[i - 1])) add("t");
    if (parts[i + 1] && !dark(parts[i + 1])) add("b");
  });
}

if (foot && foot.previousElementSibling && foot.previousElementSibling.matches(".plum")) foot.classList.add("after-plum");

/* Warm washes of the logo's colors, laid down the length of the page behind the cream.
   They cross section edges on purpose, so the page reads as one continuous place. */
{
  const aura = document.createElement("div"); aura.className = "aura"; aura.setAttribute("aria-hidden", "true");
  const washes = [["gold", 8, 88], ["pink", 22, 6], ["teal", 38, 92], ["plum", 52, 10], ["gold", 66, 85], ["pink", 80, 20], ["teal", 92, 70]];
  aura.innerHTML = washes.map(([c, t, l]) => `<i class="wash ${c}" style="top:${t}%;left:${l}%"></i>`).join("");
  document.body.appendChild(aura);
  const size = () => { aura.style.height = "0"; aura.style.height = document.documentElement.scrollHeight + "px"; };
  new ResizeObserver(size).observe(document.body); size();
}

/* Small charts */
const spark = (pts, min) => {
  const lo = min ?? Math.min(...pts), hi = Math.max(...pts), n = pts.length;
  const xy = pts.map((v, i) => [i / (n - 1) * 300, 64 - (v - lo) / (hi - lo || 1) * 56]);
  const d = xy.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("");
  const last = xy[n - 1];
  return `<svg viewBox="0 0 300 70" preserveAspectRatio="none"><path d="${d}L300 70L0 70Z" fill="rgba(2,201,179,.14)"/><path d="${d}" fill="none" stroke="var(--pine)" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><circle cx="${last[0]}" cy="${last[1]}" r="4" fill="var(--pink)"/></svg>`;
};
const fmt = (v, u) => u === "$" ? "$" + Math.round(v).toLocaleString() : (Math.round(v * 10) / 10).toLocaleString() + (u === "★" ? "" : u);

window.dashCard = d => `<a class="card" href="dashboard.html#${d.id}">
  <div class="icon ${d.tint}">${ic(d.icon)}</div><h3>${esc(d.name)}</h3><p>${esc(d.summary)}</p>
  ${d.image ? `<div class="shot"><img src="${d.image}" alt="" loading="lazy" width="1200" height="750"></div>` : `<div class="spark">${spark(d.series.points, d.series.min)}</div>`}
  <div class="foot"><span class="pill">${esc(d.who)}</span><span class="link">${d.live ? "Try it" : "Open"} ${ic("arrow")}</span></div></a>`;
window.autoCard = a => `<a class="card" href="automation.html#${a.id}">
  <div class="icon ${a.tint}">${ic(a.icon)}</div><h3>${esc(a.name)}</h3><p>${esc(a.summary)}</p>
  <div class="foot"><span class="pill on">Saves ${esc(a.saves)} a week</span><span class="link">See how ${ic("arrow")}</span></div></a>`;

/* Line chart that fills its box */
window.lineChart = (el, s) => {
  const draw = () => {
    const Wd = el.clientWidth, H = el.clientHeight, m = { l: 52, r: 18, t: 20, b: 34 };
    const pts = s.points, n = pts.length;
    const lo0 = s.min ?? Math.min(0, ...pts), hi0 = Math.max(...pts);
    const step = niceStep((hi0 - lo0) / 4), lo = Math.floor(lo0 / step) * step, hi = Math.ceil(hi0 / step) * step;
    const x = i => m.l + i / (n - 1) * (Wd - m.l - m.r), y = v => m.t + (1 - (v - lo) / (hi - lo)) * (H - m.t - m.b);
    let g = "";
    for (let v = lo; v <= hi + 1e-9; v += step) g += `<line x1="${m.l}" x2="${Wd - m.r}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(2,33,33,.08)"/><text x="${m.l - 10}" y="${y(v) + 4}" text-anchor="end">${fmt(v, s.unit)}</text>`;
    const every = Wd < 520 ? 3 : 1;
    pts.forEach((_, i) => { if (i % every === 0 || i === n - 1) g += `<text x="${x(i)}" y="${H - 10}" text-anchor="middle">W${i + 1}</text>`; });
    const d = pts.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join("");
    const lx = x(n - 1), ly = y(pts[n - 1]);
    el.innerHTML = `<svg role="img" aria-label="${esc(s.label)}"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02C9B3" stop-opacity=".32"/><stop offset="1" stop-color="#02C9B3" stop-opacity="0"/></linearGradient></defs>${g}
      <path d="${d}L${lx} ${y(lo)}L${m.l} ${y(lo)}Z" fill="url(#lg)"/><path d="${d}" fill="none" stroke="var(--pine)" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="${lx}" cy="${ly}" r="6" fill="var(--pink)" stroke="var(--cream)" stroke-width="3"/>
      <text x="${lx - 12}" y="${ly - 14}" text-anchor="end" style="font-weight:700;fill:var(--ink);paint-order:stroke;stroke:var(--cream);stroke-width:4px">${fmt(pts[n - 1], s.unit)} this week</text></svg>`;
  };
  const ro = new ResizeObserver(draw); ro.observe(el);
};
function niceStep(r) { const p = 10 ** Math.floor(Math.log10(r || 1)), f = r / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
window.esc = esc;
}
