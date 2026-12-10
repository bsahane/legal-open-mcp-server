// The running head, chapter titles rising out of their cloth, and the
// citation sweep. Under prefers-reduced-motion everything lands in its final
// state at once; without JS the CSS shows the finished page.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- running head: names the chapter you are in, wears its cloth ---------- */
const head = document.getElementById("head");
const running = document.getElementById("running");
const tone = (el) => (el.matches(".cover, .back") ? "green" : el.matches(".field-maroon") ? "maroon" : el.matches(".field-blue") ? "blue" : "");
const headIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    running.textContent = e.target.dataset.running;
    head.dataset.tone = tone(e.target);
  }
}, { rootMargin: "-53px 0px -92% 0px" });
$$("[data-running]").forEach((s) => headIO.observe(s));

// close the contents list once a chapter is chosen
const contents = document.querySelector(".contents");
contents.addEventListener("click", (e) => { if (e.target.closest("a")) contents.open = false; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") contents.open = false; });
document.addEventListener("click", (e) => { if (!contents.contains(e.target)) contents.open = false; });

/* ---------- chapter titles rise out of the band ---------- */
if (!calm) {
  const bandIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.remove("pending");
      bandIO.unobserve(e.target);
    }
  }, { threshold: 0.35 });
  for (const band of $$(".ch-head")) {
    if (band.getBoundingClientRect().top > innerHeight) { band.classList.add("pending"); bandIO.observe(band); }
  }
}

/* ---------- the citation sweep ---------- */
const extract = document.getElementById("extract");
const ruler = extract.querySelector(".ruler");
const marksEl = document.getElementById("marks");
const cites = $$(".cite", extract);
const wide = matchMedia("(min-width: 1081px)");

const marks = cites.map((c) => {
  const li = document.createElement("li");
  const ok = c.dataset.v === "ok";
  li.className = `mark ${ok ? "ok" : "bad"}`;
  li.innerHTML = `<b>${ok ? "Verified" : "Not found"}</b>${c.dataset.note}`;
  marksEl.append(li);
  return li;
});

// margin notes sit level with their citation, nudged down when two share a line
function place() {
  if (!wide.matches) { marks.forEach((m) => m.style.removeProperty("--my")); marksEl.style.minHeight = ""; return; }
  let floor = 0;
  cites.forEach((c, i) => {
    const y = Math.max(extract.offsetTop + c.offsetTop, floor);
    marks[i].style.setProperty("--my", `${y}px`);
    floor = y + marks[i].offsetHeight + 10;
  });
  marksEl.style.minHeight = `${floor}px`;
}

const mark = (i, on) => { cites[i].classList.toggle("on", on); marks[i].classList.toggle("on", on); };
let run = 0;
async function sweep() {
  const id = ++run;
  place();
  if (calm) { cites.forEach((_, i) => mark(i, true)); return; }
  cites.forEach((_, i) => mark(i, false));
  extract.classList.add("running");
  await sleep(250);
  for (let i = 0; i < cites.length; i++) {
    if (id !== run) return;
    const c = cites[i];
    ruler.style.setProperty("--ry", `${c.offsetTop + c.offsetHeight / 2 - ruler.offsetHeight / 2}px`);
    await sleep(560);
    if (id !== run) return;
    mark(i, true);
    await sleep(c.dataset.v === "bad" ? 900 : 420);
  }
  extract.classList.remove("running");
}

const sweepIO = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return;
  sweepIO.disconnect();
  sweep();
}, { threshold: 0.6 });
sweepIO.observe(extract);
document.getElementById("sweep-run").addEventListener("click", sweep);
addEventListener("resize", place);
document.fonts?.ready.then(place);
place();
