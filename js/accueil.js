/*
Fichier pour le js de la page d'accueil
*/

//Fonction pour le défilement automatique des slides du banner en boucle infini
document.addEventListener("DOMContentLoaded", ()=>{
    const container = document.querySelector(".container-images");
    const slides = document.querySelectorAll(".caroussel-item");
    let index = 0;
    const total = slides.length;

    //1ere étape, je crée une copie du 1er slide pour la mettre à la fin des slides
    const copie = slides[0].cloneNode(true);
    container.appendChild(copie);


    function defilement(){
        //Faire défiler l'une après l'autre les images avec un interval de temps entre chaque slide
        //Arriver au dernier, renvoyer au 1er slide
        //Retour: néant
        //2eme étape, je fais défile les slides l'un après l'autre
        index++;
        container.style.transition = "transform 0.8s ease-in-out";
        container.style.transform = `translateX(-${index * 100}%)`;

        //3eme étape, quand on arrive à la copie du 1er slide, on arrete la transition
        //et on fait un retour au 1er slide
        if(index === total){
            setTimeout(()=>{
                container.style.transition = "none";    //arret de la transition
                container.style.transform = `translateX(0)`;    //Retour au point de départ
                //je remet l'index à 0
                index = 0;
            }, 800);    //Je reprend le même temps que la transmition
        }

    }
    setInterval(defilement, 10000);
})