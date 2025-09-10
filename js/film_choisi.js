/*
Fichier pour le js de l'article film-choisi
*/

const film= [];
const seance = [];
document.addEventListener("DOMContentLoaded", ()=>{
    //Récupérer les donnees du localStorage
    const film = JSON.parse(localStorage.getItem("film"));
    const seance = JSON.parse(localStorage.getItem("seance"));
    //Appel de ma fonction d'affichage:
    afficherFilmChoisi(film, seance);
})


function afficherFilmChoisi(film, seance){
    //Role: Injecter dans la div #film-choisi le html
    //Parametre:
    //  film
    //  seance
    //Retour: Néant

    let selectionPlace = document.getElementById("selection-place");
    let filmChoisi = document.getElementById("film-choisi");
    filmChoisi.innerHTML = "";

    if(selectionPlace){
        let vfTag="";
        if(seance.vf){
            vfTag = '<p class="langue">VF</p>';
        }

        let vostTag="";
        if(seance.vost){
            vostTag = '<p class="langue">VOST</p>';
        }
        //Je crée une div class="container-fluid"
        let divFilm = document.createElement("div");

        divFilm.innerHTML=`
            <div class="fond-noir"></div>
            <img src="/assets/images/pictures/films/seance/${film.image}" alt="Profitez d'un moment au cinéma Pathé avec ${film.titre}" class="background">
            <div class="overlay"></div>
            <div class="contenu">
                <img src="/assets/images/icons/logo-international-white.png" alt="Logo blanc en forme de poule de Pathé" class="logo">
                <img src="/assets/images/pictures/films/seance/${film.image}" alt="Profitez d'un moment au cinéma Pathé avec ${film.titre}" class="affiche">
                <h2>${film.titre}</h2>
                <a href="recherche.html" class="secondary-btn">Changer de film</a>
                <div class="info">
                    <p class="seance">Séance</p>
                    <div class="detail">
                        <div class="horaire">
                            <p>${seance.horaire}</p>
                            ${vfTag}
                            ${vostTag}
                        </div>
                        <p>Fin prévue à ${seance.fin}</p>
                    </div>
                </div>
            </div>
        `
        //Ajouter le htlm:
            divFilm.classList.add("container-fluid");
            filmChoisi.appendChild(divFilm);
    } else{
        let vfTag="";
        if(seance.vf){
            vfTag = '<p class="langue">VF</p>';
        }

        let vostTag="";
        if(seance.vost){
            vostTag = '<p class="langue">VOST</p>';
        }
        //Je crée une div class="container-fluid"
        let divFilm = document.createElement("div");

        divFilm.innerHTML=`
            <div class="fond-noir"></div>
            <img src="/assets/images/pictures/films/seance/${film.image}" alt="Profitez d'un moment au cinéma Pathé avec ${film.titre}" class="background">
            <div class="overlay"></div>
            <div class="contenu">
                <img src="/assets/images/icons/logo-international-white.png" alt="Logo blanc en forme de poule de Pathé" class="logo">
                <img src="/assets/images/pictures/films/seance/${film.image}" alt="Profitez d'un moment au cinéma Pathé avec ${film.titre}" class="affiche">
                <h2>${film.titre}</h2>
                <div class="info">
                    <p class="seance">Séance</p>
                    <div class="detail">
                        <div class="horaire">
                            <p>${seance.horaire}</p>
                            ${vfTag}
                            ${vostTag}
                        </div>
                        <p>Fin prévue à ${seance.fin}</p>
                    </div>
                </div>
            </div>
        `
        //Ajouter le htlm:
            divFilm.classList.add("container-fluid");
            filmChoisi.appendChild(divFilm);

    }


}