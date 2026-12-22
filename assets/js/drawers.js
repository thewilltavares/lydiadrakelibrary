// Turns the row of drawer links into tabs: one card open at a time.
// Without this script the links still jump to their cards, which all show.
(() => {
  const list = document.querySelector("[data-drawers]");
  if (!list) return;

  const drawers = [...list.querySelectorAll(".drawer")];
  const cards = drawers.map((d) => document.getElementById(d.hash.slice(1)));
  if (cards.some((c) => !c)) return;

  document.documentElement.classList.add("has-drawers");
  list.setAttribute("role", "tablist");
  list.setAttribute("aria-label", "Card catalog");

  drawers.forEach((drawer, i) => {
    drawer.setAttribute("role", "tab");
    drawer.setAttribute("aria-controls", cards[i].id);
    cards[i].setAttribute("role", "tabpanel");
    cards[i].setAttribute("aria-labelledby", drawer.id);
  });

  function open(i, { focus = false, scroll = false } = {}) {
    drawers.forEach((drawer, n) => {
      const on = n === i;
      drawer.setAttribute("aria-selected", on);
      drawer.tabIndex = on ? 0 : -1;
      cards[n].classList.toggle("is-open", on);
    });
    if (focus) drawers[i].focus();
    if (scroll) reveal(cards[i]);
  }

  // If the open card is mostly off screen, scroll to it. Keep the drawers in view
  // too when there is room (desktop); on a phone, go straight to the card.
  function reveal(card) {
    if (card.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    const cabinet = list.parentElement;
    const target = cabinet.offsetHeight < window.innerHeight * 0.4 ? cabinet : card;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" });
  }

  const fromAddress = () => drawers.findIndex((d) => d.hash === location.hash);

  list.addEventListener("click", (event) => {
    const i = drawers.indexOf(event.target.closest(".drawer"));
    if (i < 0) return;
    event.preventDefault();
    history.replaceState(null, "", drawers[i].hash);
    open(i, { scroll: true });
  });

  list.addEventListener("keydown", (event) => {
    const now = drawers.indexOf(document.activeElement);
    if (now < 0) return;
    const last = drawers.length - 1;
    const next = {
      ArrowRight: now === last ? 0 : now + 1,
      ArrowLeft: now === 0 ? last : now - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (event.key === " ") {
      event.preventDefault();
      open(now, { scroll: true });
    } else if (next !== undefined) {
      event.preventDefault();
      open(next, { focus: true });
    }
  });

  window.addEventListener("hashchange", () => {
    const i = fromAddress();
    if (i >= 0) open(i);
  });

  const start = fromAddress();
  open(start < 0 ? 0 : start);
  if (start >= 0) list.scrollIntoView({ block: "start" });
})();
