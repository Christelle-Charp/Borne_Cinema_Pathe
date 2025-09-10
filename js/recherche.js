/*
Fichier pour le js de la page de recheche
*/

//Chargement du fichier json des films
//j'initialie mon tableau donnees
let donnees = [];
let listFilms = [];
fetch('/films.json')
    .then(function(reponse){
        //Vérification si le fichier est bien chargé et choix du format de retour des données
        if (!reponse.ok) {
            throw new Error("Erreur : le fichier JSON n’a pas pu être chargé.");
        }
        console.log("Fichier json chargé");
        return reponse.json();
    })

    .then(function(data) {
    //Je rempli le tableau donnees par les data du json.
    donnees = data;
    listFilms = donnees;
    //Fonction d'affichage
    afficherListFilms(listFilms);
    //Fonctions evenements
    activerModal();
    
    smothScroll();
    
    })

    .catch(function(error) {
        console.log("Erreur lors du chargement du fichier JSON: ", error);
    });

/*Ecouteurs d'évenements */

let selectGenre = document.getElementById("search-genre");
selectGenre.addEventListener("change", ()=>{
    searchByGenre();
})

let selectLangue = document.getElementById("search-langue");
selectLangue.addEventListener("change", ()=>{
    searchByLangue();
})

let inputSearch = document.getElementById("search-text");
inputSearch.addEventListener("keyup", function(e){
    if(e.key === "Enter"){
        searchByText();
    }
})

function activerModal(){
    //Role: Mettre les écouteurs d'évements sur les images pour lancer la ba du film
    //Parametre: Neant
    //Retour: Neant

    const modal = document.getElementById("video-modal");
    const iframe = document.getElementById("video-frame");
    const closeBtn = document.querySelector(".close");


    document.querySelectorAll(".btn-ba").forEach(btn => {
        const url = btn.getAttribute("data-video");
        const embedUrl = convertToEmbed(url);

        const ouvrirModal = () => {
        iframe.src = embedUrl;
        modal.style.display = "block";
        };

        btn.addEventListener("click", (e) => {
        e.preventDefault();
        ouvrirModal();
        });

        btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            ouvrirModal();
        }
        });
    });

    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
        iframe.src = "";
    });

    closeBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            modal.style.display = "none";
            iframe.src = "";
        }
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
        modal.style.display = "none";
        iframe.src = "";
        }
    });
}


// Convertit une URL YouTube classique en URL embed
function convertToEmbed(url) {
    //Role: Convertir l'url du json en url pour le lancement de la video dans la modal
    //Parametre:
    //  url: url du json
    // Retour: l'url converti
    const videoId = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
}



/*Fonction d'affichages */
function afficherListFilms(listFilms){
    //Role: Afficher tous les films du tableau listFilms dans #container-films
    //Parametre: 
    //  listFilms: la liste des films à afficher
    //Retour: Neant
    let containerFilms = document.getElementById("container-films");
    containerFilms.innerHTML = "";  //Vidage du contenu pour éviter empilage
    
    if(listFilms && listFilms.length > 0){
        //Je boucle sur chaque film du tableau listFilms
        for (let i=0; i < listFilms.length; i++){
            let film = listFilms[i];

            //Je liste mes if pour les tags:
            let violenceTag="";
            if(film.avertissement_violence){
                violenceTag = '<p class="tag-violence">!</p>';
            }

            let frissonTag="";
            if(film.mention_frisson){
                frissonTag = '<p class="tag-frisson">Frisson</p>';
            }

            let nouveauTag="";
            if(film.nouveau){
                nouveauTag = '<p class="tag-nouveau">Nouveau</p>';
            }
            
            //Je crée une div class="film"
            let divFilm = document.createElement("div");
            divFilm.innerHTML = `
                <div class="card-film">
                    <a href="#" class="btn-ba" data-video="${film.video}" title="Découvrer la bande annonce de votre film ${film.titre}">
                        <img src="/assets/images/pictures/films/seance/${film.image}" alt="Profitez d'un moment au cinéma Pathé avec ${film.titre}">
                    </a>
                    <div class="encart">
                        ${frissonTag}
                        ${nouveauTag}
                        <h3>${film.titre}</h3>
                        <div class="info">
                            <p>${film.genre.join(", ")}</p>     <!--.join() permet d'ajouter l'espace et la , -->
                            <p>(${formatDuree(film.durée_minutes)})</p>
                            <div class="alerte">
                                <p class="tag-age">${film.âge_minimum}</p>
                                ${violenceTag}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="container-seances" id="container-seances-${i}">
                     
                </div>
            `
            //Ajouter le htlm:
            divFilm.classList.add("film");
            containerFilms.appendChild(divFilm);

            let seances = [];
            let filmIndex = i;
            seances = film.séances;
            afficherSeances(film, seances, filmIndex);            
        }
    }
}

function afficherSeances(film, seances, filmIndex){
    //Role: Afficher toutes les seances du tableau Film dans #container-seances
    //Parametre: 
    //  seances: la liste des seances d'un film à afficher
    //Retour: le HTML à charger dans #container-seances
    let containerSeances = document.getElementById(`container-seances-${filmIndex}`);

    if(seances && seances.length > 0){
        for(j=0; j < seances.length; j++){
            let seance = seances[j];

            //Je liste mes if pour les tags et les langues:
            let imaxTag="";
            if(seance.imax){
                imaxTag = '<p>imax</p>';
            }

            let KTag="";
            if(seance["4k"]){
                KTag = '<p>4K</p>';
            }

            let DTag="";
            if(seance["4D"]){
                DTag = '<p>4D</p>';
            }

            let vfTag="";
            if(seance.vf){
                vfTag = '<p class="langue">VF</p>';
            }

            let vostTag="";
            if(seance.vost){
                vostTag = '<p class="langue">VOST</p>';
            }

            let handiTag="";
            if(seance.handicap){
                handiTag = '<img src="/assets/images/icons/accessibilite-blanc.png" alt="Symbole que la séance est accessible aux personnes à mobilité réduite" class="tag-handi">';
            }

            //Je créer une div card-seance
            let divCardSeance = document.createElement("div");
            divCardSeance.innerHTML=`
                
                <a href="reservation.html" class="lien-reserver" data-film="${encodeURIComponent(JSON.stringify(film))}"
                data-seance="${encodeURIComponent(JSON.stringify(seance))}" title="Réservez cette séance pour votre film ${film.titre}">
                    <div class="techno">
                        ${imaxTag}
                        ${KTag}
                        ${DTag}
                    </div>
                    <div class="info-seance">
                        <div class="info-horaire">
                            <p class="horaire">${seance.horaire}</p>
                            ${vfTag}
                            ${vostTag}
                        </div>
                        ${handiTag}
                    </div>
                </a>
            `
            //Ajouter le htlm:
            divCardSeance.classList.add("card-seance");
            containerSeances.appendChild(divCardSeance);

            

            //J'ajoute l'écouteur d'evement sur chaque card-seance
            divCardSeance.querySelector(".lien-reserver").addEventListener("click", function(e) {
                e.preventDefault();

                const film = JSON.parse(decodeURIComponent(this.dataset.film));
                const seance = JSON.parse(decodeURIComponent(this.dataset.seance));

                localStorage.setItem("film", JSON.stringify(film));
                localStorage.setItem("seance", JSON.stringify(seance));

                //Je netoie le localStorage
                localStorage.removeItem("selection");
                localStorage.removeItem("tarifs");
                localStorage.removeItem("formulesSelect");
                localStorage.removeItem("sucreriesSelect");
                localStorage.removeItem("boissonsSelect");

                window.location.href = "reservation.html";
            })
        }
        halo(filmIndex);
    }
}

/*Fonctions utilitaires */

function formatDuree(minutes){
    //Role: Transformer une durée en minute en durée avec ce format 0h00
    //Parametres:
    //  minutes: le nombre de minutes à convertir
    //Retour: la durée au format 0h00
    
    let heures = Math.floor(minutes / 60);  //Je récupère le nombre entier arrondi inf des heures
    let mins = minutes % 60;     //Je récupère les minutes restantes de la division par 60
    //J'ajoute un 0 si mon modulo est inférieur à 10
    let minutesCorrigees = mins.toString().padStart(2, "0"); //Je transforme le nombre de minutes 
    // en chaine de caractere et j'applique padStart pour toujours avoir 2 chiffres pour les minutes
    return `${heures}h${minutesCorrigees}`;
}

function resetSelects() {
    //Role: remettre à leur statut initial les select
    //Parametre:
    //  Neant
    //Retour: Néant
    document.querySelectorAll("select").forEach(sel => sel.value = "");
}

function resetInput() {
    //Role: remettre à leur statut initial les inputs
    //Parametre:
    //  Neant
    //Retour: Néant
    document.querySelectorAll("input").forEach(inp => inp.value = "");
}

function normalize(texte){
    //Role: Rendre le texte sous un format chaine de caractere, supprimer les majuscules et les accents
    //Parametre:
    //  texte: le texte à transformer
    //Retour: le texte transformé

    return texte
        .toString()
        .toLowerCase()
        .normalize("NFD") // décompose les caractères accentués
        .replace(/[\u0300-\u036f]/g, ""); // supprime les accents

}


/*Fonctions de recherche */
function searchBy4K(){
    //Role: Récupérer la liste des seances qui ont 4k à true et l'afficher
    //Parametre:
    //  Neant car donnees est une variable globale
    //Retour: néant

    //Je boucle sur tous les films de données et je push les seances en 4k
    //dans le tableau listFilms 
    let listFilms = [];
    console.log(donnees);

    resetSelects();
    resetInput();

    if(donnees && donnees.length > 0){
        for(i=0; i < donnees.length; i++){
            let film = donnees[i];
            let seances = film.séances;
            let seances4K = [];

            if(seances && seances.length >0){
                for(j=0; j < seances.length; j++){
                    let seance = seances[j];
                    if(seance["4k"]){
                        seances4K.push(seance);
                    }
                }
            }

            //Si le film a au moins une séance 4k, je l'ajoute à ma listFilm
            if(seances4K.length > 0){
                let film4K = {
                    ...film,    //Je copie les infos du films
                    séances: seances4K  //Je remplace les séances du film par les séances en 4k
                };
                listFilms.push(film4K);
            }

        }
    }
    console.log(listFilms);
    afficherListFilms(listFilms);

}

function searchByGenre(){
    //Role: Récupérer la liste des films qui ont le genre choisi et l'afficher
    //Parametre:
    //  Neant car donnees est une variable globale
    //Retour: néant

    let searchGenre = document.getElementById("search-genre").value;

    resetSelects();
    resetInput();

    let listFilms = [];

    if(donnees && donnees.length > 0 ){
        if(searchGenre == ""){
            listFilms = donnees;
        } else{
            for( i=0; i < donnees.length; i++){
                let film = donnees[i];

                if(film.genre.includes(searchGenre)){
                    listFilms.push(film);
                }
            }
        }
        
    }
    console.log(listFilms);
    afficherListFilms(listFilms);
}

function searchByLangue(){
    //Role: Récupérer la liste des séances qui ont la langue choisie en true et l'afficher
    //Parametre:
    //  Neant car donnees est une variable globale
    //Retour: néant

    let searchLangue = document.getElementById("search-langue").value;

    resetSelects();
    resetInput();

    let listFilms = [];
    if(donnees && donnees.length > 0){
        if(searchLangue ==""){
            listFilms = donnees;
        }else{
            for(i=0; i < donnees.length; i++){
                let film = donnees[i];
                let seances = film.séances;
                let seancesLangue = [];
                
                if(seances && seances.length > 0){
                    for(j=0; j < seances.length; j++){
                        let seance = seances[j];
                        if(seance[searchLangue] === true){
                            seancesLangue.push(seance);
                        }
                    }
                }
                //Si le film a au moins une séance 4k, je l'ajoute à ma listFilm
                if(seancesLangue.length > 0){
                    let filmLangue = {
                        ...film,    //Je copie les infos du films
                        séances: seancesLangue  //Je remplace les séances du film par les séances en langue choisie
                    };
                    listFilms.push(filmLangue);
                }
            }
        }
        
    }
    console.log(listFilms);
    afficherListFilms(listFilms);
}

function searchByText(){
    //Role: Récupérer la liste des séances qui ont le text dans le titre du json et l'afficher
    //Parametre:
    //  Neant car donnees est une variable globale
    //Retour: néant

    let searchText = document.getElementById("search-text").value;

    resetSelects();

    const texteCherche = normalize(searchText);

    let listFilms = [];
    if(donnees && donnees.length > 0){
        if (texteCherche == ""){
            listFilms = donnees;
        }else{
            for(i=0; i < donnees.length; i++){
                let film = donnees[i];
                if(normalize(film.titre).includes(texteCherche)){
                    listFilms.push(film);
                }
            }
        }
    }
    console.log(listFilms);
    afficherListFilms(listFilms);
}

//Animation
function smothScroll(){
    //Role: Gérer le scroll pour le retour en haut de page
    //Parametre:
    //Neant
    //Retour: néant

    const btnTop = document.getElementById("btn-btt");

    if (!btnTop) {
        console.warn("⚠️ Le bouton #btn-btt est introuvable dans le DOM");
        return;
    }

    btnTop.addEventListener("click", (e) => {
        e.preventDefault();
        
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    });

    btnTop.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            })
        }
    });

}

function halo(filmIndex){
    //Role: Ajouter un halo blanc au pointer 
    //Parametre: 
    //  filmIndex: index du film 
    //Retour: néant

    let containerSeances = document.getElementById(`container-seances-${filmIndex}`);

    const pointer = document.getElementById("pointer");


    containerSeances.addEventListener("click", ()=>{
        pointer.style.scale = "1.4"
        setTimeout(()=>{
            pointer.style.scale ="1"
        }, 600)
    })
    containerSeances.addEventListener("mousemove", (event)=>{
        let posX = event.clientX;
        let posY = event.clientY;
        pointer.style.left = posX + "px";
        pointer.style.top = posY + "px";
    })

    let cards = containerSeances.querySelectorAll(".card-seance");

    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            pointer.style.transform = "translate(-50%, -50%) scale(1.5)";
            
            pointer.style.display = "block";
        });

        card.addEventListener("mouseleave", () => {
            pointer.style.transform = "translate(-50%, -50%) scale(1)";
           
            pointer.style.display = "none";
        });
    });


}
