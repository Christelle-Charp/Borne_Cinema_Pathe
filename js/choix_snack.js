/*
Fichier pour l'article choix-tarif
*/

let selection = [];
let tarifs = {
    enfant: {quantite: 0, nom: "Moins de 14 ans", prix: 6.50},
    matin: {quantite: 0, nom: "Matin", prix: 9.90}
};

let formulesSelect = [];
let sucreriesSelect = [];
let boissonsSelect = [];

let totalAPayer = 0;

let formules = [];
let sucreries = [];
let boissons = [];
fetch('/snack.json')
    .then(function(reponse){
        //Vérification si le fichier est bien chargé et choix du format de retour des données
        if (!reponse.ok) {
            throw new Error("Erreur : le fichier JSON n’a pas pu être chargé.");
        }
        console.log("Fichier json chargé");
        return reponse.json();
    })
    .then(function(data) {
    //Je rempli les tableaux formules, sucreries et boissons par les data du json.
    formules = data.Formules;
    sucreries = data["Pop Corn et Sucreries"];
    boissons = data.Boissons;
    console.log(formules, sucreries, boissons);

    //j'initie mes select
    initierSelect(formules, sucreries, boissons);

    //Récupérer les donnees du localStorage
    tarifs = JSON.parse(localStorage.getItem("tarifs")) || {
    enfant: {quantite: 0, nom: "Moins de 14 ans", prix: 6.50},
    matin: {quantite: 0, nom: "Matin", prix: 9.90}};
    const seance = JSON.parse(localStorage.getItem("seance"));

    console.log(tarifs);

    //Appel de ma fonction d'affichage:
    afficherListSnacks(seance);
    //Appel de ma fonction total:
    calculerTotal(tarifs, formulesSelect, sucreriesSelect, boissonsSelect);

    })

    .catch(function(error) {
        console.log("Erreur lors du chargement du fichier JSON: ", error);
    });


//Fonctions pour pré-remplir les tableaux formulesSelect, sucreriesSelect et boissonsSelect
function initierSelect(formules, sucreries, boissons){
    //Role: Pré remplir les tableaux formulesSelect, sucreriesSelect et boissonsSelect avec 1 quantité à 0
    // et les infos du json ou le contenu du localStorage
    //Parametres:
    //  formules: tableau qui contient toutes les formules
    //  sucreries: tableau qui contient toutes les sucreries
    //  boissons: tableau qui contient toutes les boissons
    //Retour: Néant

    formulesSelect = formules.map(f=>({
        quantite: 0,
        nom: f.nom,
        prix: f.prix
    }));

    sucreriesSelect = sucreries.map(s=>({
        quantite: 0,
        nom: s.nom,
        prix: s.prix
    }));

    boissonsSelect = boissons.map(b=>({
        quantite: 0,
        nom: b.nom,
        prix: b.prix
    }));

    const savedFormules = JSON.parse(localStorage.getItem("formulesSelect"));
    if(savedFormules) formulesSelect = savedFormules;

    const savedSucreries = JSON.parse(localStorage.getItem("sucreriesSelect"));
    if(savedSucreries) sucreriesSelect = savedSucreries;

    const savedBoissons = JSON.parse(localStorage.getItem("boissonsSelect"));
    if(savedBoissons) boissonsSelect = savedBoissons;
}

function rendreBoutonsAccessibles(){
    //Role: Attacher la meme action que le click à la validation au clavier
    //Parametre:
    //  Neant
    //Retour Néant
    document.querySelectorAll('[role="button"]').forEach(btn => {
        btn.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                btn.click(); // déclenche le même comportement que le clic
            }
        });
    });
}

//Fonction pour affichage de la page
function afficherListSnacks(seance){
    //Role: Injecter dans la div #choix-snack le html
    //Parametre:
    //  seance
    //Retour: Néant

    let choixSnack = document.getElementById("choix-snack");
    choixSnack.innerHTML = "";

    let handiTag="";
    if(seance.handicap){
        handiTag = '<img src="/assets/images/icons/accessibilite-noir.png" alt="Symbole que la séance est accessible aux personnes à mobilité réduite" class="tag-handi">';
    }

    //Je crée une div class="container-fluid"
    let divSnack = document.createElement("div");
    divSnack.classList.add("container-fluid");

    divSnack.innerHTML=`
        <div class="secondary-nav">
            <div class="container90">
                <div class="info-salle">
                    <p>Salle ${seance.salle}</p>
                    ${handiTag}
                </div>
                <a href="tarif.html" title="Retour à la page de selection de vos tarifs de votre cinéma Pathé" class="primary-btn">
                    <img src="/assets/images/icons/fleche.png" alt="Fleche de retour à la page de selection de vos tarifs de votre cinéma Pathé" class="icone">
                    Retour
                </a>
            </div>
        </div>
        <div class="container90">
            <h2>Profitez encore plus de votre séance</h2>
            <h4>Formules</h4>
            <div class="container-snack" id="container-formules">
            </div>
            <h4>Pop Corn et Sucreries</h4>
            <div class="container-snack" id="container-sucreries">
            </div>
            <h4>Boissons</h4>
            <div class="container-snack" id="container-boissons">
            </div>
        </div>
        <div class="panier" id="panier">
            <div class="container70">
                <h4>Mon panier</h4>
                <div class="container-recap" id="container-places">
                </div>
                <div class="container-recap" id="container-recap-snack">
                </div>
            </div>
        </div>
    `
    //Ajouter le htlm:
    choixSnack.appendChild(divSnack);

    setTimeout(()=>{
        afficherFormules(formules);
        afficherSucreries(sucreries);
        afficherBoissons(boissons);
        afficherPanierPlace(tarifs);
        afficherPanierSnack(formulesSelect, sucreriesSelect, boissonsSelect);
        rendreBoutonsAccessibles();
    }, 200);

    

}

function afficherFormules(formules){
    //Role: Injecter dans la div #container-formules le html
    //Parametre:
    //  formules: tableau qui contient toutes les formules
    //Retour: Néant

    let containerFormules = document.getElementById("container-formules");
    containerFormules.innerHTML = "";

    if(formules && formules.length > 0){
        for(i=0; i < formules.length; i++){
            let formule = formules[i];

            //Je crée une div class="card-snack"
            let cardSnack = document.createElement("div");
            cardSnack.classList.add("card-snack");

            cardSnack.innerHTML=`
                <img src="/assets/images/pictures/snacks/${formule.image}" alt="venez déguster notre ${formule.nom}">
                <h5>${formule.nom}</h5>
                <div class="card-footer">
                    <p class="prix">${formule.prix}€</p>
                    <div class="quantite" data-cat="formules" data-index="${i}">
                        <img src="/assets/images/icons/bouton-moins.png" role="button" tabindex="0" onclick="baisserQuantite(this)" alt="signe moins pour baisser la quantité" class="icone">
                        <p class="compteur">${formulesSelect[i].quantite}</p>
                        <img src="/assets/images/icons/bouton-plus.png" role="button" tabindex="0" onclick="augmenterQuantite(this)" alt="signe plus pour augmenter la quantité" class="icone">
                    </div>
                </div>
            `
            //Ajouter le htlm:
            containerFormules.appendChild(cardSnack);
        }
    }

    
}

function afficherSucreries(sucreries){
    //Role: Injecter dans la div #container-sucreries le html
    //Parametre:
    //  sucreries: tableau qui contient toutes les sucreries
    //Retour: Néant

    let containerSucreries = document.getElementById("container-sucreries");
    containerSucreries.innerHTML = "";

    if(sucreries && sucreries.length > 0){
        for(i=0; i < sucreries.length; i++){
            let sucrerie = sucreries[i];

            //Je crée une div class="card-snack"
            let cardSnack = document.createElement("div");
            cardSnack.classList.add("card-snack");

            cardSnack.innerHTML=`
                <img src="/assets/images/pictures/snacks/${sucrerie.image}" alt="venez déguster notre ${sucrerie.nom}">
                <h5>${sucrerie.nom}</h5>
                <div class="card-footer">
                    <p class="prix">${sucrerie.prix}€</p>
                    <div class="quantite" data-cat="sucreries" data-index="${i}">
                        <img src="/assets/images/icons/bouton-moins.png" role="button" tabindex="0" onclick="baisserQuantite(this)" alt="signe moins pour baisser la quantité" class="icone">
                        <p class="compteur">${sucreriesSelect[i].quantite}</p>
                        <img src="/assets/images/icons/bouton-plus.png" role="button" tabindex="0" onclick="augmenterQuantite(this)" alt="signe plus pour augmenter la quantité" class="icone">
                    </div>
                </div>
            `
            //Ajouter le htlm:
            containerSucreries.appendChild(cardSnack);

        }
    }

    
}

function afficherBoissons(boissons){
    //Role: Injecter dans la div #container-boissons le html
    //Parametre:
    //  boissons: tableau qui contient toutes les boissons
    //Retour: Néant

    let containerBoissons = document.getElementById("container-boissons");
    containerBoissons.innerHTML = "";

    if(boissons && boissons.length > 0){
        for(i=0; i < boissons.length; i++){
            let boisson = boissons[i];

            //Je crée une div class="card-snack"
            let cardSnack = document.createElement("div");
            cardSnack.classList.add("card-snack");

            cardSnack.innerHTML=`
                <img src="/assets/images/pictures/snacks/${boisson.image}" alt="venez déguster notre ${boisson.nom}">
                <h5>${boisson.nom}</h5>
                <div class="card-footer">
                    <p class="prix">${boisson.prix}€</p>
                    <div class="quantite" data-cat="boissons" data-index="${i}">
                        <img src="/assets/images/icons/bouton-moins.png" role="button" tabindex="0" onclick="baisserQuantite(this)" alt="signe moins pour baisser la quantité" class="icone">
                        <p class="compteur">${boissonsSelect[i].quantite}</p>
                        <img src="/assets/images/icons/bouton-plus.png" role="button" tabindex="0" onclick="augmenterQuantite(this)" alt="signe plus pour augmenter la quantité" class="icone">
                    </div>
                </div>
            `
            //Ajouter le htlm:
            containerBoissons.appendChild(cardSnack);

        }
    }

    
}

function afficherPanierPlace(tarifs){
    //Role: Injecter dans la div #container-places le html
    //Parametre:
    //  tarifs: tableau d'objet de tarif
    //Retour: Néant

    let containerPlaces = document.getElementById("container-places");
    containerPlaces.innerHTML = "";

    //Je crée une div class="container-article"
    let divRecap = document.createElement("div");
    divRecap.classList.add("container-article");

    //Je fais ma boucle
    let html = ""; // on initialise

    for (let type in tarifs) {
        if (tarifs.hasOwnProperty(type) && tarifs[type].quantite > 0) {
            let t = tarifs[type];
            html += `
                <div class="article">
                    <div class="quantite">${t.quantite}x <span>${t.nom}</span></div>
                    <div class="montant">${(t.prix * t.quantite).toFixed(2)}€</div>
                </div>
            `;
        }
    }
    divRecap.innerHTML = html;
    containerPlaces.appendChild(divRecap);
}

function afficherPanierSnack(formulesSelect, sucreriesSelect, boissonsSelect){
    //Role: Injecter dans la div #container-recap-snack le html
    //Parametre:
    //  formulesSelect, sucreriesSelect, boissonsSelect
    //Retour: Néant

    let containerRecapSnack = document.getElementById("container-recap-snack");
    containerRecapSnack.innerHTML = "";

    // Fonction interne pour ajouter une catégorie
    function ajouterCategorie(liste, cat) {
        //Role: Récupérer le tableau d'une categorie de snack et l'ajouter au html
        //Parametre: 
        //  liste: tableau à injecter dans le html
        //Retour: néant

        liste.forEach(item => {
            if (item.quantite > 0) {
                // Création de l'article
                let divArticle = document.createElement("div");
                divArticle.classList.add("container-article");
                //Je nettoye le nom pour l'apostrophe
                let nomNettoye = item.nom.replace(/'/g, "\\'");


                divArticle.innerHTML = `
                    <div class="article-sup">
                        <div class="quantite">${item.quantite}x <span>${item.nom}</span></div>
                        <div class="align">
                            <div class="montant">${(item.prix*item.quantite).toFixed(2)}€</div>
                            <img src="/assets/images/icons/poubelle.png" 
                                 alt="Supprimer cet article" 
                                 class="icone" 
                                 role="button" tabindex="0"
                                 onclick="supprimerSnack('${cat}', '${nomNettoye}')">
                        </div>
                    </div>
                `;

                containerRecapSnack.appendChild(divArticle);
            }
        });
        rendreBoutonsAccessibles();

        //Ajout de l'animation:
        containerRecapSnack.classList.remove("panier-bounce");
        void containerRecapSnack.offsetWidth; // force le reflow
        containerRecapSnack.classList.add("panier-bounce");
    }

    // On ajoute chaque catégorie et son tableau
    ajouterCategorie(formulesSelect, "formules");   //(liste à injecter, cat à ajouter)
    ajouterCategorie(sucreriesSelect, "sucreries");
    ajouterCategorie(boissonsSelect, "boissons");


}

function baisserQuantite(btn){
    //Role: Enlever à 1 à la variable en vérifiant l'index et la categorie si la valeur est sup à 0
    //Parametre:
    //  btn: image qui sert de bouton pour la fonction liée avec onclick
    // Retour: neant

    const cat = btn.parentElement.dataset.cat;    // "formules" | "sucreries" | "boissons"
    const index = parseInt(btn.parentElement.dataset.index, 10);

    let tableau = getTableauCategorie(cat);


    if (tableau[index].quantite > 0) {
        tableau[index].quantite--;
        afficherVariable(btn, tableau[index].quantite);
        sauvegarderCategorie(cat, tableau);
        afficherPanierSnack(formulesSelect, sucreriesSelect, boissonsSelect);
        calculerTotal(tarifs, formulesSelect, sucreriesSelect, boissonsSelect);
    }

}

function augmenterQuantite(btn){
    //Role: Ajouter à 1 à la variable en vérifiant l'index et la categorie
    //Parametre:
    //  btn: image qui sert de bouton pour la fonction liée avec onclick
    // Retour: neant

    const cat = btn.parentElement.dataset.cat;
    const index = parseInt(btn.parentElement.dataset.index, 10);

    let tableau = getTableauCategorie(cat);

    tableau[index].quantite++;
    afficherVariable(btn, tableau[index].quantite);
    sauvegarderCategorie(cat, tableau);
    afficherPanierSnack(formulesSelect, sucreriesSelect, boissonsSelect);
    calculerTotal(tarifs, formulesSelect, sucreriesSelect, boissonsSelect);
}

function getTableauCategorie(cat) {
    //Role: Récupérer le bon tableau en fonction de la catégorie
    //Parametre:
    //  cat: nom de la categorie du snack
    //Retour: le tableau de la categorie
    if (cat === "formules") return formulesSelect;
    if (cat === "sucreries") return sucreriesSelect;
    if (cat === "boissons") return boissonsSelect;
}

function sauvegarderCategorie(cat, tableau) {
    //Role: Enregistrer dans le local storage les tableaux Select
    //Parametre:
    //  cat: nom de la categorie du snack
    //  tableau: tableau à enregistre
    //Retour: Neant
    localStorage.setItem(cat + "Select", JSON.stringify(tableau));
}



function afficherVariable(btn, valeur){
    //Role: afficher la valeur de la variable dans le bon élément avec animation
    //Parametre:
    //  valeur: valeur de la variable
    //  btn: image qui sert de bouton pour la fonction liée avec onclick
    // Retour: néant
    
    const compteur = btn.parentElement.querySelector(".compteur");
    compteur.textContent = valeur;

    compteur.classList.remove("panier-bounce");
    void compteur.offsetWidth; // force le reflow pour rejouer l'animation
    compteur.classList.add("panier-bounce");
}

function supprimerSnack(cat, nom){
    //Role: Passer la quantité du snack à 0
    //Parametres:
    //  cat: catégorie du snack
    //  nom: nom du snack à mettre à 0
    //Retour: néant

    let tableau = getTableauCategorie(cat);

    //Je fais ma boucle:
    for(let i =0; i < tableau.length; i++){
        if(tableau[i].nom === nom){
            tableau[i].quantite = 0;
            break;
        }
    }

    //Je sauvegarde:
    sauvegarderCategorie(cat, tableau);
    //Je réaffiche mon panierSnack:
    afficherPanierSnack(formulesSelect, sucreriesSelect, boissonsSelect);
    //Je réaffiche les cards de la catégorie impactée par la suppression pour mettre à jour le compteur
    if(cat === "formules") {
        afficherFormules(formules);
    } else if(cat === "sucreries") {
        afficherSucreries(sucreries);
    } else if(cat === "boissons") {
        afficherBoissons(boissons);
    }
    //Je réaffiche le prix:
    calculerTotal(tarifs, formulesSelect, sucreriesSelect, boissonsSelect);
}

function calculerTotal(tarifs, formulesSelect, sucreriesSelect, boissonsSelect){
    //Role: Calculer le total et injecter le html dans le p #prixTotal
    //Parametre:
    //  tarifs: tableau d'objet de tarif
    //  xxxselect: tableaux des snacks 
    // Retour: neant

    let prixTotal = document.getElementById("prix-total");
    totalAPayer = 0;

    //Calcul pour les places
    for(let type in tarifs){
        if(tarifs.hasOwnProperty(type) && tarifs[type].quantite > 0){
            let t = tarifs[type];
            totalAPayer += t.prix * t.quantite;
        }
    }

    //Calcul pour les snacks
    function ajouterTotalCategorie(liste){
        //Role: calculer le total de chaque catégorie de snack
        //Parametre:
        //  liste: le tableau à calculer
        //Retour: n"ant

        liste.forEach(article=>{
            if(article.quantite > 0){
                totalAPayer += article.prix * article.quantite;
            }
        })
    }
    ajouterTotalCategorie(formulesSelect);
    ajouterTotalCategorie(sucreriesSelect);
    ajouterTotalCategorie(boissonsSelect);

    //Affichage de mon total:
    prixTotal.textContent = totalAPayer.toFixed(2) + "€";

    //Je sauvegarde dans le localStorage:
    localStorage.setItem("total", JSON.stringify(totalAPayer));
}