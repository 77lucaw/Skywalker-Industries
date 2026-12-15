const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
}

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

const params = new URLSearchParams(window.location.search);
const item = params.get("item");
const products = {
  "classic-biplane": {
    title: "Classic Biplane",
    description: "A traditional radio-controlled biplane design. Detailed dimensions, recommended materials, construction notes, and plan contents will be added when this design is ready."
  },
  "traditional-dinghy": {
    title: "Traditional Dinghy",
    description: "A full-size wooden sailing craft design. Principal dimensions, construction method, material list, and drawing contents will be added when this design is ready."
  }
};
if (item && products[item]) {
  const title = document.querySelector("#product-title");
  const description = document.querySelector("#product-description");
  if (title) title.textContent = products[item].title;
  if (description) description.textContent = products[item].description;
  document.title = `${products[item].title} | Skywalker Industries`;
}
