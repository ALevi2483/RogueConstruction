const one = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const menu = one(".menu");
function toggle(open) {
  menu.setAttribute("aria-expanded", String(open));
  one("nav").classList.toggle("open", open);
}
menu.onclick = () => toggle(!one("nav").classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggle(false);
});
all("nav a")
  .find((a) => a.pathname === location.pathname)
  ?.setAttribute("aria-current", "page");
const slides = all(".slides img");
if (slides.length) {
  let current = 0;
  const pad = (n) => String(n).padStart(2, "0");
  function move(delta) {
    current = (current + delta + slides.length) % slides.length;
    slides.forEach((img, i) => (img.hidden = i !== current));
    one("#number").textContent = pad(current + 1);
    one("#count").textContent = pad(slides.length);
    one("progress").max = slides.length;
    one("progress").value = current + 1;
    one("#caption").textContent = slides[current].alt;
  }
  all(".controls button").forEach(
    (b, i) => (b.onclick = () => move(i ? 1 : -1)),
  );
  move(0);
}
all("[data-filter]").forEach(
  (b) =>
    (b.onclick = () => {
      all("[data-filter]").forEach((x) =>
        x.setAttribute("aria-pressed", String(b === x)),
      );
      all("[data-category]").forEach(
        (x) =>
          (x.hidden =
            !!b.dataset.filter && x.dataset.category !== b.dataset.filter),
      );
    }),
);
all(".gallery button").forEach(
  (b) =>
    (b.onclick = () => {
      one("dialog img").src = b.firstChild.src;
      one("dialog img").alt = b.firstChild.alt;
      one("dialog").showModal();
    }),
);
if (one("dialog")) one("dialog button").onclick = () => one("dialog").close();
if (one(".compare"))
  one(".compare input").oninput = (e) =>
    (one(".compare img+img").style.clipPath =
      "inset(0 " + (100 - e.target.value) + "% 0 0)");
