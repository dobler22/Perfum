const DATA_URL = "https://dobler22.github.io/esponjoso/perfumes.json";
const WHATSAPP = "593986710147"; 

let perfumes = [];
const container = document.getElementById("products");

async function loadPerfumes(){
  const res = await fetch(DATA_URL);
  perfumes = await res.json();
  render(perfumes);
}

function render(list){
  container.innerHTML = `
    <div class="encargo-info">
      Perfumes disponibles exclusivamente bajo pedido ⏳
    </div>
  `;

  list.forEach(p=>{
    container.innerHTML += `
      <div class="card">
        <span class="badge">BAJO PEDIDO</span>
        <img src="${p.img}" alt="${p.name}">
        <div class="card-content">
          <span>${p.category.toUpperCase()}</span>
          <h3>${p.name}</h3>
          <button onclick="buy('${p.name}')">
            Encargar por WhatsApp
          </button>
        </div>
      </div>
    `;
  });
}


function buy(name){
  const msg = encodeURIComponent(`Hola, quiero encargar el perfume ${name}`);
  window.open(`https://wa.me/${WHATSAPP}?text=${msg}`);
}

function buyStock(name){
  const msg = encodeURIComponent(`Hola, quiero comprar un perfume en stock`);
  window.open(`https://wa.me/${WHATSAPP}?text=${msg}`);
}

function filterCategory(cat,event){
  document.querySelectorAll(".filters button")
    .forEach(b=>b.classList.remove("active"));

  event.target.classList.add("active");

  if(cat==="Todos") render(perfumes);
  else render(perfumes.filter(p=>p.category===cat));
}

function scrollToProducts(){
  document.querySelector(".products-layout")
    .scrollIntoView({behavior:"smooth"});
}

loadPerfumes();
