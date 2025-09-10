/*
Fichier pour l'article choix-tarif
*/

let selection = [];
let tarifs = {
    enfant: {quantite: 0, nom: "Moins de 14 ans", prix: 6.50},
    matin: {quantite: 0, nom: "Matin", prix: 9.90}
};
let totalAPayer = 0;

document.addEventListener("DOMContentLoaded", ()=>{
    //Récupérer les donnees du localStorage
    const selection = JSON.parse(localStorage.getItem("selection")) || [];
    const film = JSON.parse(localStorage.getItem("film"));
    const seance = JSON.parse(localStorage.getItem("seance"));
    tarifs = JSON.parse(localStorage.getItem("tarifs")) || {
    enfant: {quantite: 0, nom: "Moins de 14 ans", prix: 6.50},
    matin: {quantite: 0, nom: "Matin", prix: 9.90}};
    //Appel de ma fonction d'affichage:
    afficherChoixTarif(seance, tarifs);
    setTimeout(()=>{
        calculerTotal(tarifs);
    }, 200);
    
})




//Fonction pour affichage de la page
function afficherChoixTarif(seance, tarifs){
    //Role: Injecter dans la div #choix-place le html
    //Parametre:
    //  seance
    //Retour: Néant

    let choixTarif = document.getElementById("choix-tarif");
    choixTarif.innerHTML = "";

    let handiTag="";
    if(seance.handicap){
        handiTag = '<img src="/assets/images/icons/accessibilite-noir.png" alt="Symbole que la séance est accessible aux personnes à mobilité réduite" class="tag-handi">';
    }

    //Je crée une div class="container-fluid"
    let divTarif = document.createElement("div");

    divTarif.innerHTML=`
        <div class="secondary-nav">
            <div class="container90">
                <div class="info-salle">
                    <p>Salle ${seance.salle}</p>
                    ${handiTag}
                </div>
                <a href="reservation.html" title="Retour à la page de selection de vos places de votre cinéma Pathé" class="primary-btn">
                    <img src="/assets/images/icons/fleche.png" alt="Fleche de retour à la page de selection de vos places de votre cinéma Pathé" class="icone">
                    Retour
                </a>
            </div>
        </div>
        <div class="container70">
            <div class="titre">
                <h2>Sélectionnez vos tarifs</h2>
            </div>
            <div class="colle">
                <div class="promo">
                    <img src="/assets/images/icons/cine-pass.png" alt="Miniature du cinéPass" class="decale">
                    <p>Ajoutez votre CinéPass ou code promo...</p>
                    <button class="primary-btn">Ajouter</button>
                </div>
                <div class="option">
                    <div class="choix">
                        <p>Matin</p>
                        <div class="trait"></div>
                        <div class="quantite" data-type="matin">
                            <img src="/assets/images/icons/bouton-moins.png" role="button" tabindex="0" onclick="baisserQuantite(this)" alt="signe moins pour baisser la quantité" class="icone">
                            <p class="compteur">${tarifs["matin"].quantite}</p>
                            <img src="/assets/images/icons/bouton-plus.png" role="button" tabindex="0" onclick="augmenterQuantite(this)" alt="signe plus pour augmenter la quantité" class="icone">
                        </div>
                    </div>
                    <div class="choix">
                        <p>Moins de 14 ans</p>
                        <div class="trait"></div>
                        <div class="quantite" data-type="enfant">
                            <img src="/assets/images/icons/bouton-moins.png" role="button" tabindex="0" onclick="baisserQuantite(this)" alt="signe moins pour baisser la quantité" class="icone">
                            <p class="compteur">${tarifs["enfant"].quantite}</p>
                            <img src="/assets/images/icons/bouton-plus.png" role="button" tabindex="0" onclick="augmenterQuantite(this)" alt="signe plus pour augmenter la quantité" class="icone">
                        </div>
                    </div>
                </div>
            </div>
            <a href="reservation.html" title="Retour à la page de choix de vos places" class="secondary-btn">Modifier vos places</a>
        </div>
        <div class="recap-prix" id="recap-prix">
        </div>
    `
    //Ajouter le htlm:
    divTarif.classList.add("container-fluid");
    choixTarif.appendChild(divTarif);

    afficherRecapPrix(tarifs);
    rendreBoutonsAccessibles();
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

function afficherRecapPrix(tarifs){
    //Role: Injecter dans la div #recap-prix le html
    //Parametre:
    //  tarifs: tableau d'objet de tarif
    //Retour: Néant

    let recapPrix = document.getElementById("recap-prix");
    recapPrix.innerHTML = "";

    //Je crée une div class="container70"
    let divRecap = document.createElement("div");
    divRecap.classList.add("container70");

    let html = `
        <h4>Mes tarifs</h4>
        <div class="container-article">
    `;
    //Je fais ma boucle:
    for(let type in tarifs){
        if(tarifs.hasOwnProperty(type) && tarifs[type].quantite > 0){
            let t = tarifs[type];
            html +=`
                <div class="article">
                    <div class="quantite">${t.quantite}x <span>${t.nom}</span></div>
                    <div class="montant">${(t.prix * t.quantite).toFixed(2)}€</div>
                </div>
            `
        }
    }
    html +=`</div>`;

    divRecap.innerHTML = html;
    recapPrix.appendChild(divRecap);

    //Ajout de l'animation:
    recapPrix.classList.remove("panier-bounce");
    void recapPrix.offsetWidth; // force le reflow
    recapPrix.classList.add("panier-bounce");


}

function baisserQuantite(btn){
    //Role: Enlever à 1 à la variable en vérifiant le type de tarif si la valeur est sup à 0
    //Parametre:
    //  btn: image qui sert de bouton pour la fonction liée avec onclick
    // Retour: neant

    let type = btn.parentElement.dataset.type;  //je check si matin ou enfant
    if(tarifs[type].quantite > 0){
        tarifs[type].quantite = tarifs[type].quantite - 1;    //j'enlève 1 à la valeur
        afficherVariable(btn, tarifs[type].quantite) // je met à jour la valeur dans l'element ou se trouve le bouton sur lequel j'ai cliqué
        afficherRecapPrix(tarifs);
        calculerTotal(tarifs);

        // Sauvegarde immédiate
        localStorage.setItem("tarifs", JSON.stringify(tarifs));

    }

}

function augmenterQuantite(btn){
    //Role: Ajouter à 1 à la variable en vérifiant le type de tarif
    //Parametre:
    //  btn: image qui sert de bouton pour la fonction liée avec onclick
    // Retour: neant

    let type = btn.parentElement.dataset.type;  //je check si matin ou enfant
    tarifs[type].quantite = tarifs[type].quantite + 1;    //j'ajoute 1 à la valeur
    afficherVariable(btn, tarifs[type].quantite) // je met à jour la valeur dans l'element ou se trouve le bouton sur lequel j'ai cliqué
    afficherRecapPrix(tarifs);
    calculerTotal(tarifs);

    // Sauvegarde immédiate
    localStorage.setItem("tarifs", JSON.stringify(tarifs));


}

function afficherVariable(btn, valeur){
    //Role: afficher la valeur de la variable dans le bon élément avec un rebond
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

function calculerTotal(tarifs){
    //Role: Calculer le total et injecter le html dans le p #prixTotal
    //Parametre:
    //  tarifs: tableau d'objet de tarif
    // Retour: neant

    let prixTotal = document.getElementById("prix-total");
    totalAPayer = 0;

    for(let type in tarifs){
        if(tarifs.hasOwnProperty(type) && tarifs[type].quantite > 0){
            let t = tarifs[type];
            totalAPayer += t.prix * t.quantite;
        }
    }

    prixTotal.textContent = totalAPayer.toFixed(2) + "€";

    //Je sauvegarde dans le localStorage:
    localStorage.setItem("total", JSON.stringify(totalAPayer));
}

