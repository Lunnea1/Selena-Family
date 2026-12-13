(function () {
/* ============ ADD NEW REUNIONS HERE ============
   Copy a block, change the year. The card and dropdown option appear automatically.
   Years with no entry still show a card that says "Details coming soon". */
const START_YEAR = 1977;
const BANNER_IMAGE = "";   // optional: "photos/hero.jpg"

const REUNIONS = {
  1977: { location:"Akron, OH", date:"July 16, 1977", hotel:"Example Inn & Suites",
          photos:[ {src:"photos/1977-1.jpg", caption:"Group photo"} ] },
  1990: { location:"Akron, OH", date:"August 12, 1990", hotel:"Example Hotel", photos:[] },
  2005: { location:"Akron, OH", date:"July 23, 2005",  hotel:"Example Hotel", photos:[] },
  2015: { location:"Akron, OH", date:"August 8, 2015",  hotel:"Example Hotel", photos:[] },
  2020: { location:"Akron, OH", date:"August 15, 2020", hotel:"Example Hotel", photos:[] },
  2026: { location:"Akron, OH", date:"2026", hotel:"Example Hotel", photos:["2026pic1.jpg"],
          award:{ title:"Family Award Winner", name:"Selena Spencer", photo:"2026award.png" } }
};
/* ================================================ */

const $ = id => document.getElementById(id);
const page = $("rv-page"), grid = $("rv-grid"), select = $("rv-year-select"), modal = $("rv-modal"), zoom = $("rv-zoom");
if (BANNER_IMAGE) page.style.setProperty("--rv-banner-img", `url("${BANNER_IMAGE}")`);

// keep the sticky year bar below your site header if that header is fixed/sticky
const hdr = $("site-header");
function setTop() {
  const p = hdr && getComputedStyle(hdr).position;
  page.style.setProperty("--rv-top", (p === "fixed" || p === "sticky" ? hdr.offsetHeight : 0) + "px");
}
setTop(); addEventListener("resize", setTop); addEventListener("load", setTop);

const latest = Math.max(new Date().getFullYear(), ...Object.keys(REUNIONS).map(Number));
const pin = '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>';

for (let y = latest; y >= START_YEAR; y--) {          // newest first
  select.add(new Option(y, y));
  const r = REUNIONS[y], card = document.createElement("button");
  card.type = "button"; card.id = "rv-y" + y; card.className = "rv-card" + (r ? "" : " rv-soon");
  card.setAttribute("aria-label", y + " reunion details");
  const first = r && r.photos && r.photos[0];
  card.innerHTML = `<div class="rv-thumb"><span class="rv-badge">${y}</span>${first ? `<img src="${first.src}" alt="" loading="lazy">` : "Photos coming soon"}</div>
    <div class="rv-meta">${pin}<span>${r ? r.location : "Details coming soon"}</span></div>`;
  card.addEventListener("click", () => openYear(y));
  grid.appendChild(card);
}

select.addEventListener("change", () => {
  if (!select.value) return;
  const card = $("rv-y" + select.value);
  card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" });
  card.classList.remove("rv-flash"); void card.offsetWidth; card.classList.add("rv-flash");
  card.focus({ preventScroll: true });
});

function openYear(y) {
  const r = REUNIONS[y] || {};
  $("rv-m-year").textContent = y;
  $("rv-m-loc").textContent = r.location || "Details coming soon";
  $("rv-m-date").textContent = r.date || "Details coming soon";
  $("rv-m-hotel").textContent = r.hotel || "Details coming soon";
  const aw = r.award, awBox = $("rv-award"), awImg = $("rv-award-img");
  if (aw && aw.name) {
    awBox.hidden = false;
    $("rv-award-title").textContent = aw.title || "Award Winner";
    $("rv-award-name").textContent = aw.name;
    if (aw.photo) { awImg.src = aw.photo; awImg.alt = aw.name; awImg.hidden = false; }
    else { awImg.hidden = true; awImg.removeAttribute("src"); }
  } else { awBox.hidden = true; }
  const box = $("rv-m-photos"); box.textContent = "";
  if (r.photos && r.photos.length) {
    box.className = "rv-photos";
    r.photos.forEach(p => {
      const f = document.createElement("figure"), img = document.createElement("img");
      img.src = p.src; img.loading = "lazy"; img.alt = p.caption || y + " reunion photo";
      img.onclick = () => { const z = zoom.querySelector("img"); z.src = p.src; z.alt = img.alt; zoom.showModal(); };
      f.appendChild(img);
      if (p.caption) { const c = document.createElement("figcaption"); c.textContent = p.caption; f.appendChild(c); }
      box.appendChild(f);
    });
  } else { box.className = "rv-none"; box.textContent = "No photos have been added for this year yet."; }
  modal.showModal(); modal.scrollTop = 0;
}
modal.querySelector(".rv-close").onclick = () => modal.close();
[modal, zoom].forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));
})();
