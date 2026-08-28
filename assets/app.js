const products = [
  {name:"میز آران", code:"SM-101", cat:"میز", model:"۳ مدل", img:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85"},
  {name:"صندلی نُو", code:"SM-204", cat:"صندلی", model:"۴ مدل", img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85"},
  {name:"شلف دیواری وود", code:"SM-310", cat:"دکور", model:"۶ مدل", img:"https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=900&q=85"},
  {name:"میز کنار تخت لِین", code:"SM-412", cat:"میز", model:"۲ مدل", img:"https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=85"},
  {name:"استند گلدان رُست", code:"SM-520", cat:"دکور", model:"۳ مدل", img:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85"},
  {name:"باکس نظم‌دهنده", code:"SM-608", cat:"لوازم", model:"۵ مدل", img:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85"},
  {name:"میز کار چوبی", code:"SM-714", cat:"میز", model:"۲ مدل", img:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85"},
  {name:"قفسه آرک", code:"SM-830", cat:"دکور", model:"۴ مدل", img:"https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=85"}
];

const grid = document.querySelector("#productsGrid"), filters = document.querySelector("#filters"), search = document.querySelector("#search"), empty = document.querySelector("#empty");
const cats = ["همه", ...new Set(products.map(p=>p.cat))]; let active="همه";
filters.innerHTML = cats.map(c=>`<button class="${c==="همه"?"active":""}" data-cat="${c}">${c}</button>`).join("");
function render(){
  const q=search.value.trim().toLowerCase();
  const list=products.filter(p=>(active==="همه"||p.cat===active)&&Object.values(p).some(v=>String(v).toLowerCase().includes(q)));
  grid.innerHTML=list.map((p,i)=>`<article class="product-card" style="--delay:${i*50}ms"><div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy"><span>${p.code}</span><button aria-label="مشاهده ${p.name}">↗</button></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.cat} · ${p.model}</p></div><span class="arrow">↗</span></div></article>`).join("");
  empty.classList.toggle("show",!list.length);
}
filters.addEventListener("click",e=>{if(!e.target.matches("button"))return; active=e.target.dataset.cat; filters.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b===e.target));render()});
search.addEventListener("input",render); render();

document.querySelector(".menu-btn").addEventListener("click",()=>document.querySelector("nav").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("nav").classList.remove("open")));