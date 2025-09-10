🎬 Pathé Interactive – Application Web Front-End

📌 Contexte
Les cinémas Pathé sont l’un des plus grands réseaux de salles en Europe, proposant une expérience cinématographique haut de gamme : technologies immersives (IMAX, 4DX), confort optimal, réservation en ligne, et services personnalisés.
Ce projet vise à simuler une borne interactive permettant à l’utilisateur de gérer son parcours ciné de manière autonome, rapide et fluide.
L'exercice est réalisé dans le cadre de l'examen final de la formation RNCP développeur Web - Promotion Webecom 2025
Maquette et images fournies par Webecom.

🎯 Objectif du projet
Développer une application web front-end complète permettant à l’utilisateur de :
- Parcourir les films à l’affiche
- Réserver une séance et des places
- Commander un menu snack (popcorn, boissons, confiseries)
- Finaliser sa commande avec un récapitulatif

💡 Technologies utilisées 
- HTML 
- SCSS 
- JavaScript 
- JSON
📦 Aucune base de données – tout est géré en local

🧩 Fonctionnalités principales

🏠 Accueil
- Slider automatique
- Animation au survol du bouton “Réserver maintenant”

🎞️ Catalogue de films
- Chargement dynamique depuis films.json
- Filtres : genre, type de salle, langue
- Barre de recherche en temps réel
- Smooth scroll vers le haut
- Pop-up bande-annonce YouTube au clic sur l’affiche
- Animations au survol des horaires et boutons

🎟️ Réservation de places
- Sélection cliquable des fauteuils
- Affichage en temps réel des places choisies
- Grille dynamique selon la séance

💰 Choix des tarifs
- Sélection du tarif (matin, enfant…)
- Mise à jour du panier en temps réel

🍿 Boutique snack
- Produits chargés depuis snacks.json
- Ajout, modification, suppression de produits
- Panier dynamique

💳 Paiement
- Choix du mode de paiement
- Animation accordéon

🎫 Récapitulatif final
- Génération d’un faux ticket de cinéma
- Résumé complet de la commande

✨ Animations 
- Effet rebond ou glissement dans le panier snack
- Hover sur les boutons
- Animation du panier en temps réel

📱 Responsive Design
- Conception tablette par défaut
- Adaptation desktop via media queries
- Mixin SCSS pour scaling des polices 

♿ Accessibilité & SEO
Accessibilité
- Balises sémantiques : <main>, <section>, <nav>, <button>…
- Navigation clavier (tabindex)
- Attributs alt cohérents sur les images
- Contraste suffisant
- Texte non porté uniquement par une image
SEO
- Structure hiérarchique claire : h1, h2, h3…
- Balises meta, lang, title bien définies
- Arborescence de fichiers propre et lisible

🔄 Navigation & UX
- Boutons “Retour” ou “Modifier ma sélection” à chaque étape
- État du panier conservé entre les écrans via sauvegarde dans le localStorage

🌱 Retour d’expérience
Ce projet m’a permis de consolider et d’élargir mes compétences en développement front-end à travers une mise en situation concrète et complète. Voici les principaux apports :
- Maîtrise renforcée de JavaScript : j’ai appris à structurer mon code de manière modulaire, à manipuler le DOM dynamiquement, et à gérer les données via JSON et localStorage pour simuler une vraie logique métier.
- Approche UX/UI plus mature : en concevant une interface intuitive et responsive, j’ai intégré des animations fluides, des transitions visuelles et des retours utilisateurs pour améliorer l’expérience globale.
- Organisation du projet : j’ai structuré mon arborescence de fichiers, utilisé SCSS pour une meilleure lisibilité et réutilisabilité du code, et adopté une logique de composants visuels cohérente.
- Sensibilité à l’accessibilité et au SEO : j’ai intégré les bonnes pratiques sémantiques, pensé à la navigation clavier, et structuré mes pages pour qu’elles soient lisibles et accessibles, même dans un contexte de borne tactile.
- Gestion des états et des interactions complexes : entre la sélection des places, les filtres dynamiques, le panier snack et le récapitulatif final, j’ai appris à gérer des flux utilisateurs non linéaires tout en conservant la fluidité et la cohérence de l’application.
- Montée en autonomie : ce projet m’a permis de prendre des décisions techniques, de résoudre des bugs complexes, et de m’adapter aux contraintes du cahier des charges sans dépendre d’un backend.

## 👩‍💻 Démo en ligne

👉 https://christelle-charp.github.io/Borne_Cinema_Pathe/

## 👩‍💻 Auteur

**Christelle Charpinet**  
_Webecom – Promotion 2025_

