/*
Fichier pour le js de l'article ticket
*/

//j'initialie mon tableau donnees


document.addEventListener("DOMContentLoaded", ()=>{
    //Récupérer les donnees du localStorage
    const film = JSON.parse(localStorage.getItem("film"));
    const seance = JSON.parse(localStorage.getItem("seance"));
    selection = JSON.parse(localStorage.getItem("selection")) || [];
    total = JSON.parse(localStorage.getItem("total")) || 0;

    //Appel de ma fonction d'affichage:
    setTimeout(()=>{
        afficherTicket(seance, total, film)
    }, 200);
})

function afficherTicket(seance, total, film){
    //Role: Afficher le ticket récapitulatif
    //Parametres:
    //  seance
    //  total
    //  selection
    //  film
    //Retour Néant

    let ticket = document.getElementById("ticket");
    ticket.innerHTML="";

    let vfTag="";
    if(seance.vf){
        vfTag = 'VF';
    }

    let vostTag="";
    if(seance.vost){
        vostTag = 'VOST';
    }

    //Je crée ma div container-fluid
    let divTicket = document.createElement("div");
    divTicket.classList.add("container-fluid");

    divTicket.innerHTML=`
        <div class="secondary-nav">
            <div class="container90">
                <a href="/index.html" title="Retour à la page Accueil de votre cinéma Pathé" class="primary-btn">
                    <img src="/assets/images/icons/fleche.png" alt="Fleche de retour à la page Accueil de votre cinéma Pathé" class="icone">
                    Accueil
                </a>
            </div>
        </div>
        <div class="container90">
            <h2>Merci pour votre réservation</h2>
            <div class="container-ticket">
                <div class="header-ticket">
                    <p>Pathé Lyon Bellecour</p>
                </div>
                <div class="body-ticket">
                    <h3>${film.titre}</h3>
                    <div class="info">
                        <div class="seance">
                            <p>Séance ${seance.horaire} ${vfTag}${vostTag}</p>
                            <p>Salle ${seance.salle}</p>
                            <p id="siege"></p>
                            <p>Total: ${total}€</p>
                        </div>
                    </div>
                </div>
                <div class="footer-ticket">
                    <img src="/assets/images/icons/qr-code.png" alt="QR code du récapitulatif de votre commande" class="qr-code">
                </div>
            </div>
            <div class="remerciement">
                <p>L'équipe de votre cinéma Pathé vous souhaite une bonne séance!</p>
            </div>
        </div>
    `
    //Ajouter le html
    ticket.appendChild(divTicket);
    //Affihe la selection des sieges dans le ticket
    setTimeout(()=>{
        afficherselection();
    },200)
    
}

function afficherselection(){
    //Role: remplir le p #siege avec  les id des places réservées
    //Parametre:
    //  Neant
    //Retour: neant
    
    if (selection.length <= 1){
        document.getElementById("siege").textContent= 
        "Siege " + selection.join(", ");
    } else {
        document.getElementById("siege").textContent= 
        "Sieges " + selection.join(", ");
    }
}