const formulaire = document.getElementById("formulaire-heros");
const panneau = document.getElementById("panneau-controle");

const inputNom = document.getElementById("nom");
const inputClasse = document.getElementById("classe");
const inputCouleur = document.getElementById("couleur");
const inputPuissance = document.getElementById("puissance");
const inputBouclier = document.getElementById("bouclier");

const nomArene = document.getElementById("nom-arene");
const imgHeros = document.getElementById("img-heros");
const iconeArme = document.getElementById("icone-arme");
const imgBouclier = document.getElementById("img-bouclier");
const zoneDragon = document.getElementById("zone-dragon");
const barreVie = document.getElementById("barre-vie");
const btnAttaquer = document.getElementById("btn-attaquer");
const messageVictoire = document.getElementById("message-victoire");

const zoneLoot = document.getElementById("zone-loot");
const nomButin = document.getElementById("nom-butin");
const btnAjouter = document.getElementById("btn-ajouter");
const listeInventaire = document.getElementById("liste-inventaire");
const piecesOr = document.getElementById("pieces-or");

const valeurPuissance = document.getElementById("valeur-puissance");

let vieDragon = 500;
let butin = ["Epee de feu", "Potion de soin", "Gemme Bleu", "Arc Maudit", "Bouclier Légendaire"];
let butinActuel = "";

inputNom.oninput = function() {
    nomArene.textContent = inputNom.value;
}

inputPuissance.oninput = function () {
    valeurPuissance.textContent = inputPuissance.value;
}

inputClasse.onchange = function() {
    if (inputClasse.value === "guerrier") {
        iconeArme.src = "img/icone-epee.webp";
        imgHeros.src = "img/chevalier-guerrier-removebg-preview.png";
    }else if (inputClasse.value === "mage") {
        iconeArme.src = "img/icone-baton-mage.jpg";
        imgHeros.src = "img/mage-guerr.png";
    } else if (inputClasse.value === "archer") {
        iconeArme.src = "img/icone-arc.png";
        imgHeros.src = "img/archer-guerrier.png"
    }
}

inputCouleur.oninput = function() {
    imgHeros.style.boxShadow = "0 0 20px 10px " + inputCouleur.value;
}

inputBouclier.onchange = function() {
    if (inputBouclier.checked) {
        imgBouclier.style.display = "block";
    } else {
        imgBouclier.style.display = "none";
    }
}

formulaire.onsubmit = function(event) {
    event.preventDefault();
    if(inputNom.value.length < 3) {
        alert("Le nom doit avoir minimum 3 caractères !");
        return;
    }
    panneau.style.display = "none";
    zoneDragon.style.display = "block";
    btnAttaquer.style.display = "block";
}

btnAttaquer.onclick = function() {
    let degats = inputPuissance.value;
    vieDragon = vieDragon - degats;

    if (vieDragon < 0) {
        vieDragon = 0;
        barreVie.style.width = "0%"
        btnAttaquer.style.display = "none";
        messageVictoire.style.display = "block";
        zoneLoot.style.display = "block";
        let index = Math.floor(Math.random() * butin.length);
        butinActuel = butin[index];
        nomButin.textContent = butinActuel;
    } else {
        let largeurBarre = (vieDragon / 500) * 100;
        barreVie.style.width = largeurBarre + "%";
    }
}

btnAjouter.onclick = function() {
    let li = document.createElement("li");
    li.textContent = butinActuel;
    let btnJeter = document.createElement("button");
    btnJeter.textContent = "jeter";
    btnJeter.onclick = function() {
        li.remove();
    }
    let btnVendre = document.createElement("button");
    btnVendre.textContent = "Vendre (+50)";
    btnVendre.onclick = function() {
        li.remove();
        piecesOr.textContent = parseInt(piecesOr.textContent) + 50;
    };
    li.appendChild(btnJeter);
    li.appendChild(btnVendre);
    listeInventaire.appendChild(li);
}

