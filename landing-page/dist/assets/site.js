for (const link of document.querySelectorAll("[data-language-switch]")) {
  link.addEventListener("click", () => {
    const destination = new URL(link.href);
    destination.hash = location.hash;
    link.href = destination.href;
  });
}

for (const gallery of document.querySelectorAll(".gallery")) {
  const screens = Array.from(gallery.querySelectorAll(".screen"));
  const controls = gallery.querySelector(".gallery-controls");
  const count = controls.querySelector(".gallery-count");
  const thumbnails = gallery.querySelector(".thumbnails");
  const announcement = gallery.querySelector("[aria-live]");
  let current = 0;

  function show(index) {
    current = (index + screens.length) % screens.length;
    screens.forEach((screen, i) => {
      screen.hidden = i !== current;
      if (i === current) {
        thumbnails.children[i].setAttribute("aria-current", "true");
      } else {
        thumbnails.children[i].removeAttribute("aria-current");
      }
    });
    count.textContent = `${current + 1} / ${screens.length}`;
    announcement.textContent = `${count.textContent} · ${screens[current].querySelector("figcaption").textContent}`;
  }

  screens.forEach((screen, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", screen.querySelector("figcaption").textContent);
    const thumbnail = screen.querySelector("img").cloneNode();
    thumbnail.alt = "";
    button.append(thumbnail);
    button.addEventListener("click", () => show(index));
    thumbnails.append(button);
  });

  controls.querySelector("[data-previous]").addEventListener("click", () => show(current - 1));
  controls.querySelector("[data-next]").addEventListener("click", () => show(current + 1));
  show(0);
  gallery.classList.add("interactive");
  controls.hidden = false;
  thumbnails.hidden = false;
}
