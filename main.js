let panier = [];

function ajoutPanier(btn) {
    const card = btn.closest(".card");
    const nom = card.querySelector(".foood h3").textContent.trim();
    const prix = parseInt(card.querySelector(".prix").textContent);
    const img = card.querySelector(".hmm").getAttribute("src");

    const existant = panier.find(item => item.nom === nom);
    if (existant) {
        existant.qte++;
    } else {
        panier.push({ nom, prix, img, qte: 1 });
    }

    afficherPanier();
}

function afficherPanier() {
    const liste = document.getElementById("cart-items");
    liste.innerHTML = "";
    let total = 0;
    let nb = 0;

    panier.forEach((item, i) => {
        total += item.prix * item.qte;
        nb += item.qte;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <img src="${item.img}" alt="">
            <div class="cart-info">
                <h4>${item.nom}</h4>
                <p>${item.prix} da</p>
            </div>
            <div class="cart-qty">
                <button onclick="changerQte(${i}, -1)">-</button>
                <span>${item.qte}</span>
                <button onclick="changerQte(${i}, 1)">+</button>
            </div>`;
        liste.appendChild(div);
    });

    if (panier.length === 0) {
        liste.innerHTML = '<p class="vide">Votre panier est vide</p>';
    }

    document.getElementById("cart-total").textContent = total;
    document.getElementById("cart-count").textContent = nb;
}

function changerQte(i, delta) {
    panier[i].qte += delta;
    if (panier[i].qte <= 0) panier.splice(i, 1);
    afficherPanier();
}

function viderPanier() {
    panier = [];
    afficherPanier();
}

function toggleCart(e) {
    e.preventDefault();
    document.getElementById("cart-panel").classList.toggle("open");
}

afficherPanier();

let foodIcons = document.querySelectorAll(".ic");

foodIcons.forEach(icon => {
    icon.addEventListener("click", function() {

        foodIcons.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });
});


const categories = {
    burgers: ["burger", "burgers"],
    pizz:    ["pizza", "pizzas"],
    san:     ["sandwich", "sandwichs", "sandwiches"],
    pou:     ["poulet", "chicken"],
    boiss:   ["boisson", "boissons", "drink", "drinks", "jus"],
    sala:    ["salade", "salades", "salad", "salads"]
};



function searchFood() {
    let input = document.getElementById("search").value
        .toLowerCase()
        .trim();

    let cards = document.querySelectorAll(".card");

    
    cards.forEach(card => card.classList.remove("highlight"));

    if (input === "") return;

    for (let id in categories) {
    if (categories[id].includes(input)) {
        document.getElementById(id).scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        return;
    }
}

    let firstMatch = null;

    cards.forEach(card => {
        let name = card.querySelector(".foood h3")
            .textContent.toLowerCase();

        if (name.includes(input)) {
            card.classList.add("highlight");
            if (!firstMatch) firstMatch = card;
        }
    });

    if (firstMatch) {
    
    let banner = firstMatch.closest(".menu").previousElementSibling;

    banner.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
    } else {
        alert("Aucun plat trouvé !");
    }
}

document.getElementById("search").addEventListener("input", function() {
    if (this.value.trim() === "") {
        document.querySelectorAll(".card").forEach(card => {
            card.classList.remove("highlight");
        });
    }
});


document.getElementById("search").addEventListener("keydown", function(e) {
    if (e.key === "Enter") searchFood();
});