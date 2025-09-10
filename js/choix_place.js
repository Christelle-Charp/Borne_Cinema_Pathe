/*
Fichier pour le js de l'article choix-place
*/

//j'initialie mon tableau donnees

let totalPlaces = 300;
let places = [];
let selection = [];
document.addEventListener("DOMContentLoaded", ()=>{
    //Récupérer les donnees du localStorage
    const film = JSON.parse(localStorage.getItem("film"));
    const seance = JSON.parse(localStorage.getItem("seance"));
    selection = JSON.parse(localStorage.getItem("selection")) || [];

    //Appel de ma fonction d'affichage:
    let nbreLibres = seance.libres;
    let nbreOccupees = totalPlaces - nbreLibres;
    afficherChoixPlace(seance);
    places = genererPlaces();
    let occupees = PlacerPlacesOccupees(places, nbreOccupees);
    
    construireGrille(places, occupees, selection);
    afficherPlacesReservees();
})

/*Ecouteurs d'évenements */

function afficherChoixPlace(seance){
    //Role: Injecter dans la div #choix-place le html
    //Parametre:
    //  seance
    //Retour: Néant

    let choixPlace = document.getElementById("choix-place");
    choixPlace.innerHTML = "";

    let handiTag="";
    if(seance.handicap){
        handiTag = '<img src="/assets/images/icons/accessibilite-noir.png" alt="Symbole que la séance est accessible aux personnes à mobilité réduite" class="tag-handi">';
    }

    //Je crée une div class="container-fluid"
    let divPlace = document.createElement("div");

    divPlace.innerHTML=`
        <div class="secondary-nav">
            <div class="container90">
                <div class="info-salle">
                    <p>Salle ${seance.salle}</p>
                    ${handiTag}
                </div>
                <a href="recherche.html" title="Retour à la page de recherche de votre cinéma Pathé" class="primary-btn">
                    <img src="/assets/images/icons/fleche.png" alt="Fleche de retour à la page de recherche de votre cinéma Pathé" class="icone">
                    Retour
                </a>
            </div>
        </div>
        <div class="container85">
            <div class="titre">
                <h2>Sélectionnez vos places</h2>
                <p>${seance.libres} places libres</p>
            </div>
            <div class="container-places" id="container-places">

            </div>
            <div class="ecran">
                <div class="trait"></div>
                <p>Ecran</p>
                <div class="trait"></div>
            </div>
            <div class="legende">
                <div class="legende-siege">
                    <div class="siege">
                        <img src="/assets/images/icons/siege-vert.png" alt="Symbole de siege vert pour indiquer les places que vous avez choisies" class="icone">
                        <p>Mes places</p>
                    </div>
                    <div class="siege">
                        <img src="/assets/images/icons/siege-jaune.png" alt="Symbole de siege jaune pour indiquer les places disponibles" class="icone">
                        <p>Places libres</p>
                    </div>
                    <div class="siege">
                        <img src="/assets/images/icons/siege-gris.png" alt="Symbole de siege gris pour indiquer les places occupées" class="icone">
                        <p>Places occupées</p>
                    </div>
                </div>
                <div id="places-reservees"></div>
            </div>
        </div>
    `
    //Ajouter le htlm:
    divPlace.classList.add("container-fluid");
    choixPlace.appendChild(divPlace);
}

/*Gestion de la grille */
function genererPlaces(){
    //Role: Générer les id des places avec une lettre et un chiffre
    //Parametre:
    //  Néant
    //Retour: un tableau avec les places

    const lettres = "ABCDEFGHIJKLMNO";
    const rangee = [3, "allée", 14, "allée", 3];

    //J'initialise mon tableau de places
    let places =[];

    for(let i=0; i < lettres.length; i++ ){ //Pour chaque lettre qui correspond à mes colonnes
        let numeroColonne = 1;  //Je démarre à la colonne 1
        for(let bloc of rangee){    //Pour chaque bloc de mon tableau rangee
            if (bloc === "allée"){  //Je vérifier si c'est une allée, si oui
                places.push(null);  //Je ne donne pas de n° à une allée
            } else{ //sinon
                for (let j=0; j < bloc; j++){   //Pour chaque siege de mon bloc,
                    places.push(lettres[i] + numeroColonne);    //j'ajoute son id dans le tableau
                    numeroColonne ++    // Je rajoute 1 ma colonne pour le siege suivant
                }
            }
        }
    }
    return places;
}



function PlacerPlacesOccupees(places, nombre){
    //Role: Choisir aléatoirement les places occupées
    //Parametre:
    //  places: tableau qui contient toutes les places
    //  nombre: nombre de places à indiquer occupées
    //Retour: un tableau avec les places occupées

    //j'enlève les allées pour qu'elles ne soient pas prises en compte dans le tirage au sort
    let dispo = places.filter(p=> p !== null);
    let copie = [...dispo];
    let occupees = [];

    for(let i=0; i < nombre; i++){
        let index = Math.floor(Math.random() * copie.length);   //Je crée un index pour toutes les places
        //dispo, j'en choisi une aléatoirement
        occupees.push(copie[index]);    //je la mets dans le tableau occupées
        copie.splice(index, 1); // je supprime la place du tableau copie pour ne pas la rechoisir (le début de la séquence à supprimer, le nombre de place à supprimer)
    }
    return occupees;
}

//Construction de la grille
function construireGrille(places, occupees, selection){
    //Role: Construire la grille en html
    //Parametre:
    //  places: tableau qui contient toutes les places
    //  occupees: tableau qui contient les places occupees
    // selection: tableau qui contient les places deja selectionnées
    //Retour: néant

    const containerPlaces = document.getElementById("container-places");
    containerPlaces.innerHTML = ""; //je réinitialise tjs à vide

    //Pour chaque lignes du tableau places, je crée une place
    places.forEach(place => {
        if(place === null){
            //C'est une allée
            const allee = document.createElement("div");
            //Je lui ajoute la classe allee
            allee.classList.add("allee");
            //Je l'ajoute à mon containerPlaces
            containerPlaces.appendChild(allee);
        } else {
            //C'est un fauteuil
            const div = document.createElement("div");
            div.classList.add("fauteuil");
            //je vérifie s'il est dispo ou occupé ou selectionné
            if(occupees.includes(place)){
                div.classList.add("occupe");
            } else if(selection.includes(place)){
                div.classList.add("selection");
                div.setAttribute("tabindex", "0");
                div.setAttribute("role", "button");

                //J'y ajoute l'écouteur d'evenment pour la selection
                div.addEventListener("click", ()=>toggleSelection(div, place));
                div.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleSelection(div, place);
                    }
                });

            } 
            else {
                div.classList.add("disponible");
                div.setAttribute("tabindex", "0");
                div.setAttribute("role", "button");

                //J'y ajoute l'écouteur d'evenment pour la selection
                div.addEventListener("click", ()=>toggleSelection(div, place));
                div.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleSelection(div, place);
                    }
                }); 
            }
            div.title = place;
            //div.textContent = place;
            containerPlaces.appendChild(div);
        }
    })
}

//Gérer la selection
function toggleSelection(div, place){
    //Role: ajouter/supprimer la place choisie dans le tableau selection et mettre la class correspondante
    //Parametre:
    //  div: la div qui contient le fauteuil
    //  place: l'id de la place
    //Retour: Néant
    
    //Si la place est dans le tableau selection:
    if(selection.includes(place)){
        //Je la supprime du tableau sélection et mets à jour le localstorage
        selection = selection.filter(p=> p !== place);
        localStorage.setItem("selection", JSON.stringify(selection));
        //je remplace la classe selection par la classe disponible
        div.classList.remove("selection");
        div.classList.add("disponible");
    } else{ //sinon,
        //Je l'ajoute au tableau selection et mets à jour le localstorage
        selection.push(place);
        localStorage.setItem("selection", JSON.stringify(selection));
        //Je remplace la classe disponible par la classe selection
        div.classList.remove("disponible");
        div.classList.add("selection");
    }
    afficherPlacesReservees();
}

function afficherPlacesReservees(){
    //Role: remplir la div #places-reservees avec  les id des places réservées
    //Parametre:
    //  Neant
    //Retour: neant

    document.getElementById("places-reservees").textContent= selection.join(", ");
    if (selection.length <= 1){
        document.getElementById("places-reservees").textContent= 
        selection.length + " Place réservée : " + selection.join(", ");
    } else {
        document.getElementById("places-reservees").textContent= 
        selection.length + " Places réservées : " + selection.join(", ");
    }
}




