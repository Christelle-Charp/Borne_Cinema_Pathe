/*
Fichier pour le js de l'article choix-paiement
*/

//j'initialie mes variables

document.addEventListener("DOMContentLoaded", ()=>{
    //Récupérer les donnees du localStorage
    const seance = JSON.parse(localStorage.getItem("seance"));
    let tarifs = JSON.parse(localStorage.getItem("tarifs")) || {
    enfant: {quantite: 0, nom: "Moins de 14 ans", prix: 6.50},
    matin: {quantite: 0, nom: "Matin", prix: 9.90}};
    let formulesSelect = JSON.parse(localStorage.getItem("formulesSelect")) || [];
    let sucreriesSelect = JSON.parse(localStorage.getItem("sucreriesSelect")) || [];
    let boissonsSelect = JSON.parse(localStorage.getItem("boissonsSelect")) || [];


    //Appel de ma fonction d'affichage:
    setTimeout(()=>{
        afficherSecondaryNav(seance)
        calculerTotal(tarifs, formulesSelect, sucreriesSelect, boissonsSelect);
        rendreBoutonsAccessibles();
    }, 200);
    
})

function afficherSecondaryNav(seance){
    //Role: Injecter dans la div #secondary-nav le html
    //Parametre:
    //  seance
    //Retour: Néant

    let secondaryNav = document.getElementById("secondary-nav");
    secondaryNav.innerHTML = "";

    let handiTag="";
    if(seance.handicap){
        handiTag = '<img src="/assets/images/icons/accessibilite-noir.png" alt="Symbole que la séance est accessible aux personnes à mobilité réduite" class="tag-handi">';
    }

    //Je crée une div class="container90"
    let divSecondaryNav = document.createElement("div");
    divSecondaryNav.classList.add("container90");

    divSecondaryNav.innerHTML=`
        <div class="info-salle">
            <p>Salle ${seance.salle}</p>
            ${handiTag}
        </div>
        <a href="snack.html" title="Retour à la page de selection des snacks de votre cinéma Pathé" class="primary-btn">
            <img src="/assets/images/icons/fleche.png" alt="Fleche de retour à la page de selection des snacks de votre cinéma Pathé" class="icone">
            Retour
        </a>
    `
    //Ajouter le htlm:
    secondaryNav.appendChild(divSecondaryNav);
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

//Accordéon du choix de paiement
let cb = document.getElementById("cb");
let gpay = document.getElementById("gpay");
let formCb = document.getElementById("form-cb");
let ctaGpay = document.getElementById("cta-gpay");
window.validationForm = true;  //Variable valable sur la page pour mes 2 fichiers js
cb.addEventListener("click", ()=>{
    formCb.style.display = "flex";
    ctaGpay.style.display = "none";
    validationForm = true;
    
})
gpay.addEventListener("click", ()=>{
    formCb.style.display = "none";
    ctaGpay.style.display = "block";
    validationForm = false;
    
})

//Vérification du formulaire
function verifForm(){
    //Role: Vérifier si tous les champs du formulaire sont remplis correctement
    //Parametre:
    //  Neant
    //Retour: true si vérification ok sinon false s'il y a des messages d'erreurs

    //Récupération des valeurs à vérifier
    let numero = document.querySelector('input[name="numero"]').value.trim();
    let date = document.querySelector('input[name="date"]').value.trim();
    let cripto = document.querySelector('input[name="cripto"]').value.trim();

    //Initialise le taleau errors à vide
    let errors = [];

    //Faire les vérifications:
    if(!(numero.length == 16 && /^\d+$/.test(numero))) errors.push({champs: "numero", message:"Numéro de carte invalide"});
    if(!verifDate(date)) errors.push({champs: "date", message:"Date invalide"});
    if(cripto.length !==3 || /^\d+$/.test(crypto)) errors.push({champs: "cripto", message:"Cryptogramme invalide"});

    //Je réinitialise à vide toutes les box erreur
    document.querySelectorAll(".error-box").forEach(function(box){
        box.innerHTML = "";
    });

    //Je parcours le fichier errors et je met chaque erreur si présente dans la bonne box
    errors.forEach(function(error){
        let errorBox = document.getElementById(error.champs + "Error"); 
        //cette partie permet de créer une variable pour chacune de mes box error
        // sans répéter la fonction à chaque fois
        if(errorBox) {
            errorBox.innerHTML = error.message;
        } 
    });
    return errors.length === 0; //si 0 renvoie true
}


function verifDate(date){
    //Role: vérifier le format de la date: un nombre qui doit etre compris entre 1 et 12 / un nombre supérieur ou égal à 25
    //parametre:
    //  date: date à vérifier
    //Retour: true si ok, sinon false

    //Vérification du format MM/AA
    const regex = /^(\d{2})\/(\d{2})$/;
    const match = date.match(regex);
    if(!match){
        return false;
    }

    const mois = parseInt(match[1], 10);
    const annee = parseInt(match[2], 10);

    if(annee < 25){
        return false;
    }

    if(mois < 1 || mois > 12){
        return false;
    }

    return true;
}