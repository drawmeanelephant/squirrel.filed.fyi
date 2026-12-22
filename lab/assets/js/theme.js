(() => {
  const KEY = "lab-theme";
  const ORDER = ["dark", "light", "pride"];
  const LABEL = { dark: "☾ dark", light: "☀ light", pride: "✶ pride" };
  const root = document.documentElement;

  const saved = localStorage.getItem(KEY);
  const initial = ORDER.includes(saved)
    ? saved
    : (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  const apply = (t) => {
    root.dataset.theme = t;
    const b = document.getElementById("theme-toggle");
    if (b) b.textContent = LABEL[t];
  };

  apply(initial);

  const b = document.getElementById("theme-toggle");
  if (b) b.addEventListener("click", () => {
    const next = ORDER[(ORDER.indexOf(root.dataset.theme) + 1) % ORDER.length];
    localStorage.setItem(KEY, next);
    apply(next);
  });
})();

// Keep section links navigable independently of their disclosure buttons.
(() => {
  const tree = document.querySelector(".treewrap");
  const menu = document.querySelector(".nav-menu");
  if (!tree || !menu) return;

  function disclosure(button, id, open) {
    button.setAttribute("aria-controls", id);
    button.setAttribute("aria-expanded", String(open));
    button.addEventListener("click", () => {
      button.setAttribute("aria-expanded", String(button.getAttribute("aria-expanded") !== "true"));
    });
  }

  tree.querySelectorAll(".site-nav__satellite > ul").forEach((list, i) => {
    const link = list.parentElement.querySelector(":scope > a");
    if (!link) return;
    const button = document.createElement("button");
    button.className = "nav-toggle";
    button.type = "button";
    button.setAttribute("aria-label", "Toggle " + link.textContent);
    list.id = "section-" + i;
    disclosure(button, list.id, !!list.parentElement.querySelector('[aria-current="page"]'));
    link.before(button);
  });

  disclosure(menu, tree.id, false);
  menu.hidden = false;
})();
