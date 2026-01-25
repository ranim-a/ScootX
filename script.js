const BACKEND_URL = 'http://127.0.0.1:3001';

// I kept your EXACT catalogData as the source
const catalogData = {
  scooter: [
    { name: "Eco Glide S1", price: "40 TND/hr", location: "Tunis", image: "s1.jpg" },
    { name: "Urban Rider Pro", price: "55 TND/hr", location: "Ariana", image: "s2.jpg" },
    { name: "Fast Tracker X", price: "60 TND/hr", location: "Ariana", image: "s3.webp" },
    { name: "Rider Pro", price: "50 TND/hr", location: "Manouba", image: "s4.jpg" },
  ],
  bike: [
    { name: "Mountain Trekker", price: "25 TND/hr", location: "Sousse", image: "b1.webp" },
    { name: "Bikeco", price: "25 TND/hr", location: "Tunis", image: "b2.jpg" },
    { name: "City Cruiser", price: "15 TND/hr", location: "Manouba", image: "b3.jpg" },
    { name: "Road Racer Pro", price: "35 TND/hr", location: "Ariana", image: "b4.jpg" },
  ],
  quad: [
    { name: "Pocket Quad", price: "120 TND/hr", location: "Gabes", image: "q1.jpg" },
    { name: "Dune Master", price: "150 TND/hr", location: "Djerba", image: "q2.jpg" },
    { name: "Desert Roamer 500cc", price: "100 TND/hr", location: "Touzeur", image: "q3.avif" },
  ],
};

const contentDiv = document.getElementById("content");
const modal = document.getElementById("modal");
const closeModal = document.querySelector(".close-btn");
const body = document.body;

// --- UTILITIES ---
function setTheme(themeClass) {
  body.classList.remove("scooter-theme", "bike-theme", "quad-theme", "about-theme", "home-theme", "payment-theme");
  if (themeClass) body.classList.add(themeClass);
}

function toggleModal(show, contentHtml = "") {
    if (show) {
        document.getElementById("modal-body").innerHTML = contentHtml;
        modal.style.display = "block";
        attachAuthListeners();
    } else {
        modal.style.display = "none";
    }
}

// --- PAGES (YOUR ORIGINAL CONTENT) ---

function renderHomePage() {
  setTheme("home-theme");
  contentDiv.innerHTML = `
        <h1> Bonjour  !</h1>
        <p style="font-size: 30px"><b>Bienvenue sur notre plateforme de location de mobilité en Tunisie, votre destination idéale pour vivre l’aventure sur terre.
         Que vous cherchiez un scooter électrique ou une bicyclette pour explorer la ville, un quad pour dompter les dunes ,
          nous mettons à votre disposition une flotte moderne, fiable et prête à l’action.
        </p><p style="font-size: 30px">Avec un service simple, rapide et sécurisé, nous vous offrons la liberté de découvrir la Tunisie autrement à votre rythme,
          selon vos envies.</p>
        <a href="#" id="scooter-link-btn" class="login-btn" style="display:inline-block; margin-top:25px; padding:10px 20px;">Explorez nos catalogue</a>
    `;
  document.getElementById("scooter-link-btn").onclick = (e) => {
    e.preventDefault();
    renderCatalogPage("scooter", "E-Scooters", "scooter-theme");
  };
}

function renderCatalogPage(type, title, theme) {
  setTheme(theme);
  const items = catalogData[type] || [];
  let html = `<h2>${title}</h2><div class="catalog-grid">`;

  items.forEach((item) => {
    html += `
            <div class="item-card">
                <img src="${item.image}" alt="${item.name}">
                <div class="card-details">
                    <h3>${item.name}</h3>
                    <p><strong>Price:</strong> ${item.price}</p>
                    <p><strong>Location:</strong> ${item.location}</p>
                    <a href="#" class="rent-link">Rent Now</a>
                </div>
            </div>`;
  });
  html += `</div>`;
  contentDiv.innerHTML = html;

  contentDiv.querySelectorAll(".rent-link").forEach((link) => {
    link.onclick = (e) => {
      e.preventDefault();
      renderLocationPage(); 
      window.scrollTo(0, 0);
    };
  });
}

function renderLocationPage() {
  setTheme("payment-theme");
  contentDiv.innerHTML = `
        <h2> Locations & Payment Info</h2>
        <div class="payment-container">
            <div class="payment-map-section">
                <h3>MAPS :</h3>
                <div class="location-map"></div>
                <p>confirmer votre localisation</p>
            </div>
            <div class="payment-form-section">
                <h3>Choisir la methode de Payment :</h3>
                <button id="cash-payment-btn" class="payment-option-btn cash-btn">Payer cashe sur place</button>
                <hr><p style="text-align: center;">Ou</p>
                <div class="card-form-container">
                    <h4>Details De Carte Credit</h4>
                    <form class="card-form">
                        <label>Numero De Carte</label>
                        <input type="text" placeholder="XXXX XXXX XXXX XXXX" maxlength="19" required>
                        <label>NOM & PRENOM</label>
                        <input type="text" placeholder="Nom Du Porteur De Carte" required>
                        <div class="form-row">
                            <input type="text" placeholder="MM/YY" maxlength="5" required>
                            <input type="text" placeholder="CODE" maxlength="4" required>
                        </div>
                        <button type="submit" class="login-btn confirm-btn">Confirmer le payement</button>
                    </form>
                </div>
            </div>
        </div>`;

  document.getElementById("cash-payment-btn").onclick = () => alert("Payement par cache confirmer . Veuillez presenter le montant lors de la location .");
}

function renderAboutUsPage() {
  setTheme("about-theme");
  contentDiv.innerHTML = `
        <h2> About us</h2>
        <p>Nous sommes une équipe jeune et passionnée ; Hamza , Elyes , Ranim et Yassmine , unie par l’envie d’apporter une nouvelle manière de découvrir la Tunisie. Fondée en décembre 2025 par quatre amis partageant le goût de l’aventure et de la mobilité, notre plateforme propose une large gamme de véhicules : scooters électriques, vélos, quads, jet-skis et voitures de désert. Notre mission est simple : offrir des expériences sûres, modernes et accessibles à tous, que ce soit pour explorer la ville, les plages ou les dunes.
        <p> Avec un service fiable, transparent et toujours à votre écoute, nous vous accompagnons à chaque étape pour que vos sorties soient mémorables et sans soucis</p>
    `;
}

// --- AUTH (YOUR ORIGINAL FORMS) ---

function getLoginHtml() {
  return `
        <h3>Se Connecter A ScootX</h3>
        <form class="login-form" id="login-form-submit">
            <label><b>Nom ou Adresse Email</b></label>
            <input type="text" name="username" placeholder="Nom ou Nom@gmail.com" required>
            <label><b>Mot De Passe</b></label>
            <input type="password" name="password" placeholder="*********" required>
            <button type="submit">Connexion</button>
            <p style="text-align:center;">Pas de compte? <a href="#" id="create-account-link">Cree un compte</a></p>
        </form>`;
}

function getRegisterHtml() {
  return `
        <h3>Créer Un Compte ScootX</h3>
        <form class="register-form" id="register-form-submit">
            <label><b>Adresse Email</b></label>
            <input type="email" name="email" placeholder="email@exemple.com" required>
            <label><b>Nom d'Utilisateur</b></label>
            <input type="text" id="reg-username" placeholder="Nom d'Utilisateur" required>
            <label><b>Mot De Passe</b></label>
            <input type="password" id="reg-password" placeholder="*********" required>
            <button type="submit" class="login-btn confirm-btn">S'inscrire</button>
            <p style="text-align:center;"><a href="#" id="back-to-login">Retour à la connexion</a></p>
        </form>`;
}

function attachAuthListeners() {
    const loginForm = document.getElementById("login-form-submit");
    if (loginForm) {
        loginForm.onsubmit = async (e) => {
    e.preventDefault();

    const email = loginForm.email.value;
    const password = loginForm.password.value;

    try {
        const res = await fetch(`${BACKEND_URL}/api/users/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            alert(`Connexion réussie! Bienvenue, ${data.username}.`);
            toggleModal(false);
        } else {
            alert(data.message || "Erreur de connexion");
        }
    } catch {
        alert("Erreur: Serveur non détecté.");
    }
}
};

    const createLink = document.getElementById("create-account-link");
    if (createLink) createLink.onclick = () => toggleModal(true, getRegisterHtml());

    const backLink = document.getElementById("back-to-login");
    if (backLink) backLink.onclick = () => toggleModal(true, getLoginHtml());
}

// --- GLOBAL NAVIGATION ---

document.getElementById("home-link").onclick = (e) => { e.preventDefault(); renderHomePage(); };
document.getElementById("scooter-link").onclick = (e) => { e.preventDefault(); renderCatalogPage("scooter", "E-Scooters ", "scooter-theme"); };
document.getElementById("bike-link").onclick = (e) => { e.preventDefault(); renderCatalogPage("bike", "Bikes ", "bike-theme"); };
document.getElementById("quad-link").onclick = (e) => { e.preventDefault(); renderCatalogPage("quad", "Quads ", "quad-theme"); };
document.getElementById("location-link").onclick = (e) => { e.preventDefault(); renderLocationPage(); };
document.getElementById("about-link").onclick = (e) => { e.preventDefault(); renderAboutUsPage(); };
document.getElementById("login-link").onclick = (e) => { e.preventDefault(); toggleModal(true, getLoginHtml()); };

closeModal.onclick = () => toggleModal(false);
window.onclick = (e) => { if (e.target == modal) toggleModal(false); };

// Initialize
renderHomePage();
