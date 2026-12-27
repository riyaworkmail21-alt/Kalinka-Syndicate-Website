const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

document.querySelector("#year").textContent = new Date().getFullYear();

const form = document.querySelector("#contactForm");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`Website enquiry — ${data.get("product") || "Packaging requirement"}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nCompany: ${data.get("company") || "Not provided"}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\nProduct / Requirement: ${data.get("product") || "Not specified"}\n\nMessage:\n${data.get("message") || "No additional message"}`
    );
    window.location.href = `mailto:info@kalinkasyndicate.ae?subject=${subject}&body=${body}`;
  });
}

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll("main section[id], main section.hero");
const navLinks = document.querySelectorAll(".main-nav a");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id || "top";
    navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));
