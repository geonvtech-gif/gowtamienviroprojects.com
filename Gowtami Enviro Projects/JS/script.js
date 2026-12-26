const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      menuButton.textContent = "☰";
    });
  });
}
document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
const enquiryForm = document.querySelector("#enquiryForm");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(enquiryForm);
    const lines = [
      "Website enquiry - Gowtami Enviro Projects",
      `Name: ${data.get("name") || ""}`,
      `Company: ${data.get("company") || ""}`,
      `Phone: ${data.get("phone") || ""}`,
      `Email: ${data.get("email") || ""}`,
      `Requirement: ${data.get("requirement") || ""}`,
      `Details: ${data.get("details") || ""}`
    ];
    const url = "https://wa.me/919603281345?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
