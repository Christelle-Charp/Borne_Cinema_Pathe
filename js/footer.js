/*
Fichier pour le js du footer
*/

document.addEventListener("DOMContentLoaded", ()=>{
    selection = JSON.parse(localStorage.getItem("selection")) || [];
    afficherFooter();
})

function afficherFooter(){
    //Role: afficher le footer en fonction de la page
    //Parametre:
    //Neant
    //Retour: néant

    let choixPlace = document.getElementById("choix-place");
    let footer = document.getElementById("footer");
    let choixTarif = document.getElementById("choix-tarif");
    let choixSnack = document.getElementById("choix-snack");
    let choixPaiement = document.getElementById("choix-paiement");
    footer.innerHTML = "";

    if (choixPlace){
        
        //Je crée une div class="row"
        let row = document.createElement("div");
        row.innerHTML=`
            <div class="container56">
                <div id="btn-reserver" role="button" tabindex="0">
                    <p>Réserver mes places</p>
                    <img src="/assets/images/icons/fleche-droite.png" alt="Fleche pour continuer votre réservation" class="icone">
                </div>
            </div>
        `
        //Ajouter le htlm:
        row.classList.add("row1");
        footer.appendChild(row);

        //je vérifie le nombre de places et je reroute à la page suivant
        document.getElementById("btn-reserver").addEventListener("click", ()=>{
            if (selection.length == 0) {
                    alert("Attention, vous devez choisir vos places !");
                    return; // on sort, pas de redirection
                }
            
            window.location.href = "tarif.html";
        })
        document.getElementById("btn-reserver").addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.target.click(); // déclenche le même comportement que le clic
            }
        });

    } else {
        //Je crée une div class="row2"
        let row = document.createElement("div");
        row.innerHTML=`
            <div class="container56">
                <div class="total">
                    <p>Total à régler</p>
                    <p class="prix" id="prix-total"></p>
                </div>
                <div id="btn-reserver" role="button" tabindex="0">
                    <p>Continuer</p>
                    <img src="/assets/images/icons/fleche-droite.png" alt="Fleche pour continuer votre réservation" class="icone">
                </div>
            </div>
        `
        //Ajouter le htlm:
        row.classList.add("row2");
        footer.appendChild(row);

        if(choixTarif){
            document.getElementById("btn-reserver").addEventListener("click", () => {
                let somme = sommeTarifs(tarifs);
                const nbSelection = selection.length; // variable en mémoire

                if (somme !== nbSelection) {
                    alert("Attention, votre commande ne correspond pas à vos places réservées !");
                    return; // on sort, pas de redirection
                }
                // sinon, on redirige
                window.location.href = "snack.html";
            });
            document.getElementById("btn-reserver").addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.target.click(); // déclenche le même comportement que le clic
                }
            });
            
        } else if(choixSnack){
            //on redirige
            document.getElementById("btn-reserver").addEventListener("click", ()=>{
                window.location.href = "paiement.html";
            })
            document.getElementById("btn-reserver").addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.target.click(); // déclenche le même comportement que le clic
                }
            });
        }else if(choixPaiement){
             document.getElementById("btn-reserver").addEventListener("click", ()=>{
                if(!validationForm){
                    //Pas de formulaire à vérifier, on redirige
                    window.location.href = "recapitulatif.html";
                }else{
                    //Je fais les vérifications sur le formulaire 
                    //et seulement si la formule renvoie true, je redirige
                    if(verifForm()){
                        window.location.href = "recapitulatif.html";
                    }
                }
            })
            document.getElementById("btn-reserver").addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.target.click(); // déclenche le même comportement que le clic
                }
            });
        }
    }
}

function sommeTarifs(tarifs){
    //Role: calculer la somme du nombre de tarifs
    //Parametre: 
    //  tarifs
    //Retour: le nombre de tarifs

    let somme = 0;
    for(let type in tarifs){
        if(tarifs.hasOwnProperty(type)){
            let t = tarifs[type];
            somme += t.quantite;
        }
    }
    return somme;

}
    
