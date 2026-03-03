// =====================
// CONFIG
// =====================
const WHATSAPP_NUMBER = "221782453513"; // ton numéro WhatsApp
const ADMIN_USER = "boiethick";
const ADMIN_PASS = "mamadous12";

// =====================
// PRODUITS
// =====================
let products = [
  // --- RACINES ---
  { image:"https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80", name:"Carotte", price:400, unit:"kg", category:"racine", origin:"Casamance", bio:true },
  { image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80", name:"Pomme de terre", price:450, unit:"kg", category:"racine", origin:"Thiès", bio:false },
  { image:"https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&q=80", name:"Poivron", price:800, unit:"kg", category:"fruit", origin:"Saint-Louis", bio:false },
  { image:"https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80", name:"Tomate", price:600, unit:"kg", category:"fruit", origin:"Thiès", bio:false },
  { image:"https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=400&q=80", name:"Concombre", price:500, unit:"kg", category:"fruit", origin:"Dakar", bio:true },
  { image:"https://images.unsplash.com/photo-1590502593747-42a996133562?w=400&q=80", name:"Limon", price:500, unit:"pièce", category:"fruit", origin:"Saint-Louis", bio:true },

  // --- FEUILLES ---
  { image:"https://images.unsplash.com/photo-1622205313162-be1d5712a43f?w=400&q=80", name:"Laitue", price:350, unit:"botte", category:"feuille", origin:"Niayes", bio:true },
  { image:"https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80", name:"Brocoli", price:1200, unit:"pièce", category:"feuille", origin:"Dakar", bio:true },
  { image:"https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400&q=80", name:"Chou", price:500, unit:"kg", category:"feuille", origin:"Ziguinchor", bio:true },
  { image:"https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=400&q=80", name:"Haricot vert", price:900, unit:"kg", category:"feuille", origin:"Casamance", bio:true },

  // --- FRUITS ---
  { image:"https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=400&q=80", name:"Fraise", price:700, unit:"kg", category:"fruit", origin:"Kaolack", bio:false },
  { image:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&q=80", name:"Pomme", price:1200, unit:"kg", category:"fruit", origin:"Importé", bio:false },
  { image:"https://images.unsplash.com/photo-1590502593747-42a996133562?w=400&q=80", name:"Limon", price:500, unit:"pièce", category:"fruit", origin:"Saint-Louis", bio:true },
  { image:"https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=400&q=80", name:"Orange", price:600, unit:"botte", category:"fruit", origin:"Niayes", bio:true },
 

  // --- BULBES ---
  { image:"https://images.unsplash.com/photo-1508747703725-719777637510?w=400&q=80", name:"Oignon", price:300, unit:"kg", category:"bulbe", origin:"Casamance", bio:false },
 
];

// =====================
// PANIER
// =====================
let cart = [];
let isAdmin = false;
let tempQty = {};
let currentFilter = "all";
let searchTerm = "";

// =====================
// RENDER PRODUITS
// =====================
function renderProducts() {
  const grid = document.getElementById("products-grid");
  const noResults = document.getElementById("no-results");
  grid.innerHTML = "";
  const filtered = products.filter(p => (currentFilter==="all"||p.category===currentFilter) && p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  if(filtered.length===0){ noResults.classList.remove("hidden"); return; }
  noResults.classList.add("hidden");
  filtered.forEach((p,i)=>{
    const idx=products.indexOf(p);
    const cartItem=cart.find(c=>c.name===p.name);
    const qty=cartItem?cartItem.qty:1;
    const col=document.createElement("div");
    col.className="col-6 col-md-4 col-lg-3 fade-in";
    col.innerHTML=`
      <div class="product-card">
        <div class="product-img">
          <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(p.name)}'"/>
        </div>
        <div class="product-body">
          <div class="d-flex justify-content-between align-items-start mb-1">
            <div class="product-name">${p.name}</div>
            ${p.bio?'<span class="badge-bio">🌱 Bio</span>':''}
          </div>
          <div class="product-origin mb-2"><i class="fas fa-map-marker-alt me-1"></i>${p.origin}</div>
          <div class="d-flex justify-content-between align-items-center mb-2">
            <div>
              <span class="product-price">${p.price.toLocaleString()} FCFA</span>
              <span class="product-unit">/${p.unit}</span>
            </div>
          </div>
          <div class="qty-control mb-2">
            <button class="qty-btn" onclick="changeQty(${idx},-1)">−</button>
            <span class="qty-display" id="qty-${idx}">${qty}</span>
            <button class="qty-btn" onclick="changeQty(${idx},1)">+</button>
          </div>
          <button class="add-cart-btn ${cartItem?'added':''}" id="btn-${idx}" onclick="addToCart(${idx})">
            <i class="fas fa-${cartItem?'check':'plus'} me-1"></i>${cartItem?'Ajouté ✓':'Ajouter au panier'}
          </button>
        </div>
      </div>
    `;
    grid.appendChild(col);
  });
}

// =====================
// QTY CONTROL
// =====================
function changeQty(idx, delta){
  if(!tempQty[idx]) tempQty[idx]=1;
  tempQty[idx]=Math.max(1,tempQty[idx]+delta);
  const el=document.getElementById(`qty-${idx}`);
  if(el) el.textContent=tempQty[idx];
}
function getQty(idx){ return tempQty[idx]||1; }

// =====================
// PANIER FONCTIONS
// =====================
function addToCart(idx){
  const p=products[idx];
  const qty=getQty(idx);
  const existing=cart.find(c=>c.name===p.name);
  if(existing){ existing.qty=qty; } else { cart.push({...p,qty}); }
  renderProducts(); renderCart(); showToast(`🛒 ${p.name} ajouté au panier !`);
}

function removeFromCart(name){ cart=cart.filter(c=>c.name!==name); renderCart(); renderProducts(); }
function changeCartQty(name, delta){ const item=cart.find(c=>c.name===name); if(!item)return; item.qty=Math.max(1,item.qty+delta); renderCart(); }

function renderCart(){
  const count=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById("cart-count").textContent=count;
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  document.getElementById("cart-total-display").textContent=total.toLocaleString()+" FCFA";
  const empty=document.getElementById("cart-empty");
  const content=document.getElementById("cart-content");
  if(cart.length===0){ empty.style.display="block"; content.classList.add("hidden"); return; }
  empty.style.display="none"; content.classList.remove("hidden");
  const list=document.getElementById("cart-items-list");
  list.innerHTML=cart.map(item=>`
    <div class="cart-item">
      <div class="cart-item-photo">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/50?text=?'"/>
      </div>
      <div class="flex-grow-1">
        <div class="cart-item-name">${item.name}</div>
        <div class="d-flex align-items-center gap-2 mt-1">
          <button class="qty-btn" style="width:24px;height:24px;font-size:0.9rem" onclick="changeCartQty('${item.name}',-1)">−</button>
          <span style="font-weight:700;min-width:20px;text-align:center">${item.qty}</span>
          <button class="qty-btn" style="width:24px;height:24px;font-size:0.9rem" onclick="changeCartQty('${item.name}',1)">+</button>
        </div>
      </div>
      <div class="text-end">
        <div class="cart-item-price">${(item.price*item.qty).toLocaleString()} FCFA</div>
        <small class="text-muted">${item.price.toLocaleString()} /${item.unit}</small>
      </div>
      <div class="cart-item-remove ms-2" onclick="removeFromCart('${item.name}')">
        <i class="fas fa-trash-alt"></i>
      </div>
    </div>
  `).join("");
}

// =====================
// WHATSAPP
// =====================
document.getElementById("whatsapp-order-btn").addEventListener("click",()=>{
  const name=document.getElementById("customer-name").value.trim();
  const address=document.getElementById("customer-address").value.trim();
  if(!name){ alert("Veuillez entrer votre nom !"); return; }
  if(!address){ alert("Veuillez entrer votre adresse !"); return; }
  if(cart.length===0){ alert("Votre panier est vide !"); return; }
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const lines=cart.map(i=>`• ${i.name} x${i.qty} = ${(i.price*i.qty).toLocaleString()} FCFA`).join("\n");
  const date=new Date().toLocaleDateString("fr-SN",{ weekday:'long', day:'numeric', month:'long', year:'numeric' });
  const msg=`🌿 *NOUVELLE COMMANDE – Le Jardin Frais*\n\n📅 ${date}\n👤 Client : *${name}*\n📍 Adresse : ${address}\n\n🛒 *Détail de la commande :*\n${lines}\n\n💰 *Total : ${total.toLocaleString()} FCFA*\n\nMerci pour votre commande ! 🙏`;
  const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url,"_blank");
});

// =====================
// SEARCH & FILTER
// =====================
document.getElementById("search-input").addEventListener("input",e=>{ searchTerm=e.target.value; renderProducts(); });
document.getElementById("cat-filters").addEventListener("click",e=>{
  if(e.target.classList.contains("cat-btn")){
    document.querySelectorAll(".cat-btn").forEach(b=>b.classList.remove("active"));
    e.target.classList.add("active");
    currentFilter=e.target.dataset.cat;
    renderProducts();
  }
});

// =====================
// TOAST
// =====================
function showToast(msg){
  document.getElementById("toast-message").textContent=msg;
  const toast=new bootstrap.Toast(document.getElementById("main-toast"),{delay:2500});
  toast.show();
}

// =====================
// INIT
// =====================
renderProducts();
renderCart();
// =====================
// ARTICLES BLOG
// =====================
const articles = [
  
  {
    title: "Comment conserver vos légumes frais",
    img: "https://c.pxhere.com/photos/f9/b8/vegetables_vegetable_basket_harvest_garden_salad_eat_healthy_frisch-879579.jpg!d",
    excerpt: "Conservez vos légumes au réfrigérateur ou dans un endroit frais et sec selon leur nature pour préserver leur fraîcheur"
  },
  {
    title: "Pourquoi manger bio ?",
    img: "https://images.pexels.com/photos/33819805/pexels-photo-33819805.jpeg?w=800&q=80",
    excerpt: "Manger bio, c’est choisir des aliments sans pesticides, plus nutritifs et savoureux, tout en respectant l’environnement et en soutenant les producteurs locaux."
  },
  {
    title: "Recettes rapides avec vos légumes",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&q=80",
    excerpt: "Préparez de délicieuses recettes rapides avec vos légumes frais : salades croquantes ou soupes maison prêtes en quelques minutes."
  },
];

function renderArticles() {
  const grid = document.getElementById("blog-grid");
  const noBlog = document.getElementById("no-blog");
  grid.innerHTML = "";
  if (articles.length === 0) {
    noBlog.classList.remove("hidden");
    return;
  }
  noBlog.classList.add("hidden");

  articles.forEach(article => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4 fade-in";
    col.innerHTML = `
      <div class="blog-card">
        <img src="${article.img}" alt="${article.title}" onerror="this.src='https://via.placeholder.com/400x200?text=${encodeURIComponent(article.title)}'"/>
        <div class="blog-card-body">
          <h5>${article.title}</h5>
          <p>${article.excerpt}</p>
        </div>
      </div>
    `;
    grid.appendChild(col);
  });
}

renderArticles();
function verifierZone() {

  if (!navigator.geolocation) {
    alert("La géolocalisation n'est pas supportée.");
    return;
  }

  navigator.geolocation.getCurrentPosition(function(position) {

    const userLat = position.coords.latitude;
    const userLng = position.coords.longitude;

    // Coordonnées centre Dakar
    const centreLat = 14.7167;
    const centreLng = -17.4677;

    // Calcul distance simple
    const distance = Math.sqrt(
      Math.pow(userLat - centreLat, 2) +
      Math.pow(userLng - centreLng, 2)
    );

    const resultat = document.getElementById("resultat");

    if (distance < 0.1) {
      resultat.innerHTML = "✅ Bonne nouvelle ! Votre zone est desservie.";
      resultat.style.color = "green";
    } else {
      resultat.innerHTML = "❌ Désolé, votre zone n’est pas encore desservie.";
      resultat.style.color = "red";
    }

  });
}
window.addEventListener("scroll", function() {
  const image = document.querySelector(".about-image img");
  const position = image.getBoundingClientRect().top;
  const screenPosition = window.innerHeight / 1.2;

  if (position < screenPosition) {
    image.style.transform = "scale(1)";
    image.style.opacity = "1";
  }
});

// Initial style
document.querySelector(".about-image img").style.transform = "scale(0.8)";
document.querySelector(".about-image img").style.opacity = "0";
document.querySelector(".about-image img").style.transition = "all 0.6s ease";
// =====================
// ADMIN LOGIN
// =====================
const loginModal = new bootstrap.Modal(document.getElementById("loginModal"));
document.getElementById("admin-toggle-btn").addEventListener("click", e => {
  e.preventDefault();
  if(isAdmin){ showAdminPanel(); } else { loginModal.show(); }
});

document.getElementById("login-btn").addEventListener("click", ()=>{
  const u = document.getElementById("login-user").value;
  const p = document.getElementById("login-pass").value;
  if(u === ADMIN_USER && p === ADMIN_PASS){
    isAdmin = true;
    loginModal.hide();
    showAdminPanel();
    showToast("✅ Connecté en tant qu'administrateur");
  } else {
    document.getElementById("login-error").classList.remove("hidden");
  }
});

document.getElementById("logout-btn").addEventListener("click", ()=>{
  isAdmin = false;
  document.getElementById("admin-panel").style.display = "none";
  showToast("🔒 Déconnecté");
});

function showAdminPanel(){
  document.getElementById("admin-panel").style.display = "block";
  renderAdminTable();
}

// =====================
// ADMIN TABLE
// =====================
function renderAdminTable(){
  const tbody = document.getElementById("admin-table-body");
  tbody.innerHTML = products.map((p,i)=>`
    <tr>
      <td><img src="${p.image}" style="width:50px;height:50px;object-fit:cover;"></td>
      <td>${p.name}</td>
      <td>${p.price.toLocaleString()} FCFA</td>
      <td>${p.unit}</td>
      <td>${p.category}</td>
      <td>${p.bio?"🌱 Oui":"Non"}</td>
      <td>
        <i class="fas fa-edit" onclick="editProduct(${i})" style="cursor:pointer;margin-right:8px;"></i>
        <i class="fas fa-trash" onclick="deleteProduct(${i})" style="cursor:pointer;"></i>
      </td>
    </tr>
  `).join("");
}

// =====================
// ADD / EDIT / DELETE PRODUIT
// =====================
const productModal = new bootstrap.Modal(document.getElementById("productModal"));
document.getElementById("add-product-btn").addEventListener("click", ()=>{
  document.getElementById("modal-title").textContent = "Ajouter un produit";
  document.getElementById("edit-index").value = -1;
  ["p-name","p-price","p-unit","p-cat","p-origin","p-image"].forEach(id=>document.getElementById(id).value="");
  document.getElementById("p-bio").checked=false;
  document.getElementById("p-image-preview").style.display="none";
  productModal.show();
});

function editProduct(idx){
  const p = products[idx];
  document.getElementById("modal-title").textContent="Modifier le produit";
  document.getElementById("edit-index").value = idx;
  document.getElementById("p-name").value = p.name;
  document.getElementById("p-price").value = p.price;
  document.getElementById("p-unit").value = p.unit;
  document.getElementById("p-cat").value = p.category;
  document.getElementById("p-origin").value = p.origin;
  document.getElementById("p-image").value = p.image;
  document.getElementById("p-bio").checked = p.bio;
  document.getElementById("p-image-preview").src = p.image;
  document.getElementById("p-image-preview").style.display="block";
  productModal.show();
}

function deleteProduct(idx){
  if(confirm(`Supprimer "${products[idx].name}" ?`)){
    products.splice(idx,1);
    renderAdminTable();
    renderProducts();
    showToast("🗑️ Produit supprimé");
  }
}

// Sauvegarder ajout / modification
document.getElementById("save-product-btn").addEventListener("click", ()=>{
  const idx = parseInt(document.getElementById("edit-index").value);
  const prod = {
    name: document.getElementById("p-name").value,
    price: parseInt(document.getElementById("p-price").value) || 0,
    unit: document.getElementById("p-unit").value,
    category: document.getElementById("p-cat").value,
    origin: document.getElementById("p-origin").value,
    image: document.getElementById("p-image").value || "https://via.placeholder.com/300x200",
    bio: document.getElementById("p-bio").checked
  };
  if(!prod.name){ alert("Veuillez entrer un nom !"); return; }
  if(idx===-1){ products.push(prod); } else { products[idx]=prod; }
  productModal.hide();
  renderAdminTable();
  renderProducts();
  showToast(idx===-1?"✅ Produit ajouté !":"✅ Produit modifié !");
});
// Sélection du bouton
const scrollBtn = document.getElementById("scrollTopBtn");

// Afficher le bouton après avoir scrollé 200px
window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

// Quand on clique sur le bouton → remonter doucement
scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
