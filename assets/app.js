const products = [
  { name: "میز آران", code: "SM-101", cat: "میز", model: "۳ مدل", img: "assets/images/products/0.jpg" },
  { name: "صندلی نُو", code: "SM-204", cat: "صندلی", model: "۴ مدل", img: "assets/images/products/2.jpg" },
  { name: "شلف دیواری وود", code: "SM-310", cat: "دکور", model: "۶ مدل", img: "assets/images/products/3.jpg" },
  { name: "میز کنار تخت لِین", code: "SM-412", cat: "میز", model: "۲ مدل", img: "assets/images/products/4.jpg" },
  { name: "استند گلدان رُست", code: "SM-520", cat: "دکور", model: "۳ مدل", img: "assets/images/products/5.jpg" },
  { name: "باکس نظم‌دهنده", code: "SM-608", cat: "لوازم", model: "۵ مدل", img: "assets/images/products/3.jpg" },
  { name: "میز کار چوبی", code: "SM-714", cat: "میز", model: "۲ مدل", img: "assets/images/products/2.jpg" },
  { name: "قفسه آرک", code: "SM-830", cat: "دکور", model: "۴ مدل", img: "assets/images/products/3.jpg" }
];

const grid = document.querySelector("#productsGrid"), filters = document.querySelector("#filters"), search = document.querySelector("#search"), empty = document.querySelector("#empty");
const cats = ["همه", ...new Set(products.map(p => p.cat))]; let active = "همه";
filters.innerHTML = cats.map(c => `<button class="${c === "همه" ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
function render() {
  const q = search.value.trim().toLowerCase();
  const list = products.filter(p => (active === "همه" || p.cat === active) && Object.values(p).some(v => String(v).toLowerCase().includes(q)));
  grid.innerHTML = list.map((p, i) => `<article class="product-card" style="--delay:${i * 50}ms"><div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy"><span>${p.code}</span><button aria-label="مشاهده ${p.name}">↗</button></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.cat} · ${p.model}</p></div><span class="arrow">↗</span></div></article>`).join("");
  empty.classList.toggle("show", !list.length);
}
filters.addEventListener("click", e => { if (!e.target.matches("button")) return; active = e.target.dataset.cat; filters.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === e.target)); render() });
search.addEventListener("input", render); render();

document.querySelector(".menu-btn").addEventListener("click", () => document.querySelector("nav").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => document.querySelector("nav").classList.remove("open")));