// Tableau de projets
const projets = [
    {
        id: 1,
        titre: "Exo Dream Events",
        description: "Projet d'apprenstissage HTML et CSS pour créer un site structuré et esthétique.",
        technologies: ["HTML", "CSS"],
        lien: "https://exo-css-mariage-git-main-mathurins-projects-c46a20b9.vercel.app",
        image: "./assets/img/image3.png",
        statut: "Achevé"
    },
    {
        id: 2,
        titre: "Mon Premier Projet",
        description: "Mon premier projet en html et css sur le display flexbox.",
        technologies: ["HTML", "CSS"],
        lien: "https://exo-travelcorp-git-main-mathurins-projects-c46a20b9.vercel.app",
        image: "./assets/img/image.png",
        statut: "Achevé"
    },
    {
        id: 3,
        titre: "Page Rainbow Photo",
        description: "Projet pour apprendre comment placer des images en background et mettre en forme un formulaire, aussi première approche du la gestion de plusieurs pages.",
        technologies: ["HTML", "CSS"],
        lien: "https://tp-css-rainbow-photo.vercel.app/",
        image: "./assets/img/image2.png",
        statut: "Achevé"
    },
    {
        id: 4,
        titre: "Projet StarWars ",
        description: "Projet d'apprentissage du css et de ces effets.",
        technologies: ["HTML", "CSS"],
        lien: "https://repo3-git-main-mathurins-projects-c46a20b9.vercel.app",
        image: "./assets/img/image4.png ",
        statut: "Achevé"
    },
    {
        id: 5,
        titre: "Manipulation du DOM",
        description: "Projet d'apprentissage de la manipulation du DOM avec JavaScript.",
        technologies: ["HTML", "CSS", "JavaScript"],
        lien: "https://galerie-de-produit-dom-git-main-mathurins-projects-c46a20b9.vercel.app",
        image: "./assets/img/image6.png",
        statut: "Achevé"
    },
    {
        id: 6,
        titre: "Exo modal en js",
        description: "Projet d'apprentissage de la gestion des événements en JavaScript.",
        technologies: ["HTML", "CSS", "JavaScript"],
        lien: "https://exo-modal-js-git-main-mathurins-projects-c46a20b9.vercel.app",
        image: "./assets/img/image7.png",
        statut: "Achevé"
    }
];

// Sélectionner le conteneur et le compteur
const containerProjets = document.getElementById('container-projets');
const totalProjetCounter = document.getElementById('total-projets');

// Mettre à jour le compteur de projets
function mettreAJourCompteur() {
    totalProjetCounter.textContent = projets.length;
}

// Fonction pour créer une carte de projet
function creerCarteProjet(projet) {
    const carte = document.createElement('div');
    carte.classList.add('carte-projet');
    carte.setAttribute('data-statut', projet.statut);
    carte.setAttribute('data-id', projet.id);

    // Image
    const image = document.createElement('img');
    image.src = projet.image;
    image.alt = projet.titre;
    image.classList.add('projet-image');
    carte.appendChild(image);

    // Contenu
    const contenu = document.createElement('div');
    contenu.classList.add('projet-contenu');

    // Titre
    const titre = document.createElement('h3');
    titre.textContent = projet.titre;
    contenu.appendChild(titre);

    // Badge statut
    const badge = document.createElement('span');
    badge.classList.add('badge', `badge-${projet.statut.replace(' ', '_')}`);
    badge.textContent = projet.statut;
    contenu.appendChild(badge);

    // Description
    const description = document.createElement('p');
    description.textContent = projet.description;
    contenu.appendChild(description);

    // Technologies
    const techDiv = document.createElement('div');
    techDiv.classList.add('technologies');
    for (let i = 0; i < projet.technologies.length; i++) {
        const tech = document.createElement('span');
        tech.classList.add('tech-tag');
        tech.textContent = projet.technologies[i];
        techDiv.appendChild(tech);
    }
    contenu.appendChild(techDiv);

    // Lien
    const lien = document.createElement('a');
    lien.href = projet.lien;
    lien.target = "_blank";
    lien.textContent = "Voir le projet";
    lien.classList.add('btn-voir');
    contenu.appendChild(lien);

    carte.appendChild(contenu);

    return carte;
}

// Afficher tous les projets
function afficherProjets() {
    containerProjets.innerHTML = '';
    for (let i = 0; i < projets.length; i++) {
        const carteProjet = creerCarteProjet(projets[i]);
        carteProjet.style.animation = `slideInUp 0.6s ease-out ${i * 0.1}s both`;
        containerProjets.appendChild(carteProjet);
    }
    mettreAJourCompteur();
}

// Animation lors du scroll
function observerProjets() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, options);

    document.querySelectorAll('.carte-projet').forEach(carte => {
        observer.observe(carte);
    });
}

// Smooth scroll pour les liens de navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Effect de navbar au scroll
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Initialiser l'affichage
afficherProjets();
observerProjets();
