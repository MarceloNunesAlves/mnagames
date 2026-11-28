for (const link of document.querySelectorAll("[data-language-switch]")) {
  link.addEventListener("click", () => {
    const destination = new URL(link.href);
    destination.hash = location.hash;
    link.href = destination.href;
  });
}
