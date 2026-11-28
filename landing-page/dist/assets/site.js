const contactEmail = "";

if (/^[\w.%+-]+@[\w.-]+\.[a-z]{2,}$/i.test(contactEmail)) {
  for (const link of document.querySelectorAll("[data-contact-email]")) {
    link.href = `mailto:${contactEmail}`;
    link.querySelector("span").textContent = contactEmail;
    link.hidden = false;
  }

  for (const status of document.querySelectorAll("[data-email-pending]")) {
    status.hidden = true;
  }
}

for (const link of document.querySelectorAll("[data-language-switch]")) {
  link.addEventListener("click", () => {
    const destination = new URL(link.href);
    destination.hash = location.hash;
    link.href = destination.href;
  });
}
