/* ================================================================
   PROJET DÉTAIL — Chargement du projet selon l'ID dans l'URL
   ================================================================ */

(function () {
  "use strict";

  const projets = {
    "kozer": {
      title: "Kozer",
      kicker: "Site web — Discussion anonyme · Décembre 2026 · GDCreation",
      desc:
        "Site pour discuter au hasard avec des inconnus partout en France, sans inscription : mise en relation par région, mini-jeux à deux en temps réel, GIF, messages vocaux, amis et outils de modération.",
      img: "images/kozer/cover.jpg",
      link: { href: "https://kozer.eu", label: "Visiter Kozer" },
      tech: ["Node.js", "WebSocket", "SQLite", "JavaScript", "HTML / CSS", "Stripe"],
      meta: [
        { label: "Rôle", value: "Conception et développement" },
        { label: "Studio", value: "GDCreation" },
        { label: "Date", value: "Décembre 2026" },
        { label: "Back end", value: "Node.js, WebSocket, SQLite" },
        { label: "Front end", value: "JavaScript, HTML, CSS" },
      ],
      contenu: [
        {
          h3: "Le concept",
          p:
            "Kozer met en relation deux personnes au hasard, partout en France. Pas de compte ni de mot de passe : on choisit un pseudo, sa région, et la discussion commence. On tombe en priorité sur quelqu'un de sa région.",
        },
        {
          figure: {
            src: "images/kozer/02-discussion.jpg",
            alt: "Kozer — une discussion entre Lucas et Léa",
            caption: "Une discussion : la région de l'autre personne, les boutons ami / bloquer / signaler et les jeux à deux.",
            wide: true,
          },
        },
        {
          h3: "Fonctionnalités",
          ul: [
            "Discussion en temps réel (WebSocket), GIF et messages vocaux",
            "8 mini-jeux à deux joués côté serveur : Morpion, 4 en ligne, Quiz, Dessin, Pendu, Motus, Bataille navale, jeu des bâtons",
            "Amis, badges, succès, cartes de région à collectionner et récompense quotidienne",
            "Boutique de personnalisation (photos, cadres, bulles) avec une monnaie virtuelle",
            "Version téléphone et ordinateur",
          ],
        },
        {
          gallery: [
            { src: "images/kozer/03-morpion.jpg", alt: "Kozer — partie de Morpion", caption: "Morpion en temps réel" },
            { src: "images/kozer/04-motus.jpg", alt: "Kozer — Motus en duel", caption: "Motus en duel : la grille de l'adversaire n'affiche que les couleurs" },
          ],
        },
        {
          figure: {
            src: "images/kozer/05-boutique.jpg",
            alt: "Kozer — la boutique de personnalisation",
            caption: "La boutique : photos, cadres, bulles, fonds et badges à débloquer avec les Kozys.",
            wide: true,
          },
        },
        {
          figure: {
            src: "images/kozer/06-mobile.jpg",
            alt: "Kozer — discussion sur téléphone",
            caption: "La version téléphone.",
            narrow: true,
          },
        },
        {
          h3: "Sécurité et modération",
          p:
            "Toute la logique des jeux tourne sur le serveur pour empêcher la triche. Les messages sont filtrés, limités contre le spam, et un bouton de signalement envoie la conversation à un espace modérateur avec bannissements et statistiques.",
        },
        {
          h3: "Technique",
          ul: [
            "Serveur Node.js sans framework, base SQLite avec sauvegardes automatiques",
            "Hébergement sur un serveur privé virtuel (VPS) derrière Caddy (HTTPS)",
            "Testé avec 500 utilisateurs simulés en même temps",
          ],
        },
      ],
    },
    "tamaia": {
      title: "TamaIA",
      kicker: "IA & Tourisme — Application mobile · Mars 2026",
      desc:
        "LLM de tourisme à Paris sous forme d'application mobile : architecture d'IA, entraînement sur datasets et réponses conversationnelles.",
      img: "images/tamaia/cover.png",
      tech: ["Python", "PyTorch", "Llama", "React", "LoRA", "Google Colab"],
      meta: [
        { label: "Équipe", value: "4 personnes" },
        { label: "Date", value: "Mars 2026" },
        { label: "Back end", value: "Python, PyTorch, Llama" },
        { label: "Front end", value: "React, CSS" },
        { label: "Entraînement", value: "LoRA, Google Colab" },
      ],
      contenu: [
        {
          h3: "Contexte et objectifs",
          p:
            "TamaIA est un LLM spécialisé dans le tourisme à Paris, conçu comme une application mobile. Le projet vise à mettre en place une architecture d'IA, à entraîner le modèle sur des datasets et à permettre une discussion avec l'utilisateur à partir de ses entrées.",
          ul: [
            "Architecture d'IA",
            "Apprentissage automatique",
            "Entrées utilisateurs",
          ],
        },
        {
          h3: "Architecture",
          p:
            "L'architecture sépare le back end et le front end, reliés par une API REST. Le back end s'appuie sur Llama, PyTorch et Python ; le front end sur React et CSS.",
        },
        {
          figure: {
            src: "images/tamaia/architecture.png",
            alt: "Architecture de TamaIA : back end, API REST et front end",
            caption:
              "Architecture : back end (Llama, PyTorch, Python), API REST et front end (React, CSS).",
            wide: true,
          },
        },
        {
          h3: "Back end — données et parsing",
          p:
            "Le back end part de fichiers CSV, effectue un parsing, prépare des paires question/réponse, puis entraîne le modèle. Les données sont structurées en JSON : catégorie, sous-catégorie, nom, localisation, adresse, coordonnées, avis et mots-clés.",
        },
        {
          figure: {
            src: "images/tamaia/backend.png",
            alt: "Pipeline du back end de TamaIA : CSV, parsing, questions/réponses et entraînement",
            caption:
              "Pipeline du back end : CSV, parsing, préparation des questions/réponses et entraînement.",
            wide: true,
          },
        },
        {
          figure: {
            src: "images/tamaia/donnees-json.png",
            alt: "Exemple de données JSON utilisé par TamaIA",
            caption:
              "Exemple de données JSON : catégorie, lieu, coordonnées, avis et mots-clés.",
            wide: true,
          },
        },
        {
          h3: "Back end — question/réponse",
          p:
            "Le back end transforme une question utilisateur en réponse. Exemple issu du support : « Où se situe Chez Gladines ? » → « Chez Gladines est un restaurant se situant à Chatelet ».",
        },
        {
          figure: {
            src: "images/tamaia/question-reponse.png",
            alt: "Exemple de question/réponse avec Chez Gladines",
            caption:
              "Exemple de question/réponse : localisation du restaurant Chez Gladines à Chatelet.",
            wide: true,
          },
        },
        {
          h3: "Front end — application mobile",
          p:
            "L'application mobile affiche la mascotte TamaIA, un accès à la caméra, à la carte et aux paramètres, ainsi qu'un chat. Les réponses du support portent par exemple sur l'hôtel Amour, les musées du 13e arrondissement ou des recommandations de parcs.",
        },
        {
          figure: {
            src: "images/tamaia/application-mobile.png",
            alt: "Application mobile TamaIA avec mascotte, caméra, carte, paramètres et chat",
            caption:
              "Application mobile : accès caméra, carte, paramètres et conversation avec TamaIA.",
            narrow: true,
          },
        },
        {
          h3: "Identification d'image",
          p:
            "Le front end permet d'envoyer une photo pour identification. Dans la démonstration, TamaIA reconnaît le Louvre avec une confiance de 95,94 %.",
        },
        {
          gallery: [
            {
              src: "images/tamaia/louvre.png",
              alt: "Photo du Louvre envoyée pour identification",
              caption: "Photo du Louvre envoyée pour identification.",
            },
            {
              src: "images/tamaia/identification-photo.png",
              alt: "Résultat de l'identification du Louvre par TamaIA",
              caption:
                "Résultat affiché : « Je reconnais louvre avec une confiance de 95.94 % ! »",
            },
          ],
        },
        {
          h3: "Entraînement",
          p:
            "L'entraînement est réalisé sur Google Colab avec la méthode LoRA. Le support cite les bibliothèques Unsloth et Hugging Face.",
        },
        {
          figure: {
            src: "images/tamaia/entrainement.png",
            alt: "Outils d'entraînement de TamaIA : Google Colab, Unsloth, LoRA et Hugging Face",
            caption:
              "Outils et méthode d'entraînement : Google Colab, Unsloth, LoRA et Hugging Face.",
            wide: true,
          },
        },
        {
          h3: "Résultat — sur-entraînement",
          p:
            "Le support identifie un sur-entraînement du modèle. Exemple : à la question « Recommandations de parcs dans le 6ème arrondissement ? », le modèle répond par une phrase sur l'ambiance, les touristes et les prix, issue d'une réponse apprise.",
        },
        {
          figure: {
            src: "images/tamaia/exemple-donnees.png",
            alt: "Exemple de paire instruction et sortie utilisé pour l'entraînement",
            caption:
              "Exemple de paire instruction / sortie utilisé dans les données d'entraînement.",
            wide: true,
          },
        },
        {
          figure: {
            src: "images/tamaia/sur-entrainement.png",
            alt: "Exemple de sur-entraînement dans le chat TamaIA",
            caption:
              "Exemple de sur-entraînement : la réponse sur l'ambiance du 6e arrondissement est réutilisée pour une question sur les parcs.",
            medium: true,
          },
        },
        {
          h3: "Améliorations",
          p: "Pistes d'amélioration identifiées dans le support :",
          ul: [
            "Ajout de la carte interactive dans le front",
            "Ajout d'autres API (Nearby, Time, etc.)",
            "Ajout d'une note sur les réponses du LLM",
            "Entraînement toutes les 100 données utilisateurs",
            "Amélioration du front (TamaIA qui change en fonction du contexte)",
          ],
        },
        {
          h3: "Équipe",
          p:
            "Projet réalisé en équipe de quatre personnes.",
        },
      ],
    },
    "go-solutions": {
      title: "GO Solutions",
      kicker: "PIM — Web + Mobile · Mai – juin 2026",
      desc:
        "Plateforme de centralisation des informations produits avec gestion des stocks, catalogue et scan de codes-barres.",
      img: "images/go_sol.png",
      tech: ["React Native", "React", "Vite", "Chart.js", "Firebase"],
      meta: [
        { label: "Durée", value: "6 semaines" },
        { label: "Rôle", value: "Développeur Full Stack" },
        { label: "Équipe", value: "3 développeurs" },
        { label: "Budget", value: "15 300 €" },
        { label: "Date", value: "Mai – juin 2026" },
      ],
      contenu: [
        {
          h3: "Contexte et objectifs",
          p:
            "GO Solutions est une plateforme PIM (Product Information Management) dont les objectifs sont de centraliser les données produits, gérer les catalogues, stocks et catégories, et offrir un accès web aux administrateurs, revendeurs et fournisseurs.",
        },
        {
          h3: "Solution proposée",
          p:
            "Une solution web + mobile connectées permettant la centralisation des informations produits, la gestion des stocks en temps réel, l'administration des utilisateurs et l'analyse via un dashboard.",
        },
        {
          h3: "Architecture technique",
          p:
            "L'application s'appuie sur Firebase pour l'authentification et le stockage des données. L'application mobile est développée en React Native, la plateforme web en React avec Vite, et la visualisation graphique repose sur Chart.js.",
        },
        {
          h3: "Fonctionnalités clés",
          ul: [
            "Centralisation des informations produits",
            "Gestion des catalogues, stocks et catégories",
            "Accès web dédié aux administrateurs, revendeurs et fournisseurs",
            "Gestion des stocks en temps réel",
            "Administration des utilisateurs",
            "Dashboard d'analyse et de suivi",
            "Scan de codes-barres (mobile et web)",
            "Collecte automatique d'informations via Open Food Facts",
          ],
        },
        {
          h3: "Choix technologiques",
          p:
            "Technologies retenues : React Native, React, Vite, Chart.js, Firebase. Alternatives envisagées : Angular, Ionic, ECharts, Supabase.",
        },
        {
          h3: "Bilan du projet",
          ul: [
            "Durée : environ 6 semaines",
            "Équipe : 3 développeurs",
            "Méthode : Agile, suivi sur Trello et GitHub",
            "Design : Figma",
            "Budget estimé : 15 300 €",
          ],
        },
      ],
    },
    "click-collect": {
      title: "Bato-Tibo — Click & Collect",
      kicker: "Refonte graphique — Application mobile · 17 – 28 novembre 2025",
      desc:
        "Refonte graphique de l'application de Click & Collect « Bateau Thibault », renommée « Bato-Tibo », pour une entreprise de pêche normande en circuit ultra-court.",
      img: "images/batotibo/cover.png",
      tech: ["TypeScript", "Angular", "Ionic"],
      meta: [
        { label: "Cadre", value: "CFA INSTA" },
        { label: "Équipe", value: "4 développeurs" },
        { label: "Durée", value: "2 semaines" },
        { label: "Rôle", value: "Développeur" },
        { label: "Méthode", value: "Kanban (Trello)" },
        { label: "Date", value: "17 – 28 novembre 2025" },
      ],
      contenu: [
        {
          h3: "Contexte et objectifs",
          p:
            "Ce projet est une refonte graphique de l'application de Click & Collect « Bateau Thibault », renommée « Bato-Tibo ». Elle s'adresse aux clients d'une entreprise de type AMAP, inscrite dans un circuit ultra-court de produits issus de la pêche en Normandie : du producteur directement au consommateur. L'interface d'origine était loin d'être attrayante et pouvait rebuter les clients ; l'objectif était donc de rendre l'application plus moderne, visuellement et dans ses fonctionnalités, pour donner envie aux clients de l'utiliser.",
        },
        {
          h3: "Équipe et gestion de projet",
          p:
            "Le projet a été mené par une équipe de quatre développeurs, dont moi, sur une durée de deux semaines.",
          ul: [
            "Diagramme de Gantt pour suivre l'avancement des tâches",
            "Tableau Kanban sur Trello, organisé en « À faire », « En cours » et « Fait »",
            "Partage du code sur GitHub",
            "Travail à distance sur un même IDE avec l'extension Live Share de Visual Studio Code",
            "Point quotidien le matin : liste des tâches restantes et répartition du travail",
          ],
          p2:
            "Les tâches principales : logo, charte graphique, maquette fonctionnelle (wireframe), développement, tests, document de synthèse et vidéo pitch.",
        },
        {
          figure: {
            src: "images/batotibo/trello.png",
            alt: "Tableau Kanban du projet Bato-Tibo sur Trello",
            caption:
              "Tableau Kanban du projet sur Trello : colonnes « À faire », « En cours » et « Fait ».",
          },
        },
        {
          h3: "Fonctionnalités",
          ul: [
            "Connexion à son compte utilisateur",
            "Contact direct avec l'entreprise",
            "Navigation dans toute l'application via la barre de navigation",
            "Consultation des produits, bateaux partenaires, restaurants partenaires et recettes",
            "Création d'une commande en sélectionnant les produits souhaités",
            "Visualisation puis validation de la commande sur la page panier",
          ],
        },
        {
          h3: "Conception graphique",
          p:
            "L'application repose sur un thème central : la mer. Le logo représente une vague, symbole de navigation, de fluidité et d'aventure. La charte graphique définit la direction artistique : palette de bleus et de verts, déclinaisons du logo, logo avec le nom de l'application et composants UI (boutons, navbar). La police choisie est « League Spartan ».",
        },
        {
          figure: {
            src: "images/batotibo/charte-graphique.png",
            alt: "Charte graphique de Bato-Tibo",
            caption:
              "Charte graphique : déclinaisons du logo, palette de couleurs, typographie et composants UI.",
          },
        },
        {
          h3: "Maquette fonctionnelle",
          p:
            "La maquette fonctionnelle a été réalisée par tous les membres de l'équipe, à partir de la charte graphique et des anciennes maquettes de « Le bateau de Thibault ». Elle couvre toutes les pages de l'application (connexion, accueil, produits, contact, etc.) et simule fidèlement le fonctionnement global : navigation, ouverture des modals, etc.",
        },
        {
          figure: {
            src: "images/batotibo/maquette.png",
            alt: "Maquette fonctionnelle de l'application Bato-Tibo",
            caption: "Maquette fonctionnelle : vue d'ensemble des écrans.",
          },
        },
        {
          h3: "Architecture technique",
          p:
            "Le projet devait utiliser le framework Ionic, basé sur Angular et TypeScript. Angular facilite la création d'applications web monopages, sans rechargement, et Ionic facilite la création d'applications mobiles.",
        },
        {
          h3: "Organisation du code",
          p:
            "Toutes les pages (accueil, panier, liste des produits, etc.) sont regroupées dans le dossier « app », chacune dans son propre dossier. Des composants réutilisables, comme la barre de navigation ou le header, sont partagés entre les pages. Le dossier « assets » contient les images, les logos et les fichiers JSON de données.",
        },
        {
          h3: "Stockage des données",
          p:
            "L'application utilise des fichiers JSON et le LocalStorage. Ce choix a rendu l'implémentation des fonctionnalités et les tests plus rapides qu'avec une vraie base de données, avec beaucoup moins de maintenance. Pour une version complète publiée sur les stores, une vraie base de données serait toutefois préférable, en particulier pour les informations utilisateurs.",
        },
        {
          h3: "Parcours utilisateur",
          p:
            "Au démarrage, l'utilisateur arrive sur la page d'accueil, ou sur la page de connexion s'il n'est pas encore connecté. La barre de navigation en bas de l'écran et le header en haut permettent de naviguer sur la quasi-totalité de l'application.",
          ul: [
            "Choix d'une catégorie : poissons, coquillages, crustacés ou promotions",
            "Consultation des produits et ajout direct au panier",
            "Consultation des recettes, des bateaux et des restaurants partenaires",
            "Visualisation et validation de la commande sur la page panier",
          ],
        },
        {
          gallery: [
            {
              src: "images/batotibo/accueil.png",
              alt: "Page d'accueil de Bato-Tibo",
              caption: "Accueil",
            },
            {
              src: "images/batotibo/connexion.png",
              alt: "Page de connexion de Bato-Tibo",
              caption: "Connexion",
            },
            {
              src: "images/batotibo/categories.png",
              alt: "Choix de catégorie dans Bato-Tibo",
              caption: "Catégories",
            },
            {
              src: "images/batotibo/produits.png",
              alt: "Liste des produits dans Bato-Tibo",
              caption: "Produits",
            },
          ],
        },
        {
          gallery: [
            {
              src: "images/batotibo/recettes.png",
              alt: "Liste des recettes dans Bato-Tibo",
              caption: "Recettes",
            },
            {
              src: "images/batotibo/recette-homard.png",
              alt: "Détail d'une recette de homard",
              caption: "Détail d'une recette",
            },
            {
              src: "images/batotibo/panier.png",
              alt: "Page panier de Bato-Tibo",
              caption: "Panier et validation",
            },
          ],
        },
        {
          h3: "Bilan et perspectives",
          p:
            "La refonte rend l'application plus moderne, à la fois visuellement et en termes de fonctionnalités. L'ajout des comptes utilisateurs servira de base à de futures fonctionnalités, comme un historique de commandes ou des offres exceptionnelles pour les clients fidèles.",
        },
        {
          h3: "Pistes d'amélioration",
          ul: [
            "Mieux organiser l'architecture du projet pour faciliter sa reprise par de futures équipes",
            "Permettre aux clients de proposer et partager leurs propres recettes, que l'entreprise pourrait valider ou supprimer",
          ],
        },
        {
          h3: "Outils et ressources",
          ul: [
            "Trello",
            "Figma",
            "GitHub",
            "Documentation Ionic",
            "Documentation Angular",
            "Vidéo pitch",
          ],
        },
      ],
    },
    "paint-wars": {
      title: "Paint Wars — LittleMac",
      kicker: "IA & Jeux — Robot autonome · 22 juin 2026",
      desc:
        "Robot autonome chargé de coloriser un maximum de cases dans une arène partagée, en comparant une architecture de subsomption et un algorithme génétique sur 10 arènes et 17 équipes.",
      img: "images/paint-wars/cover.png",
      tech: ["Python", "tetracomposibot", "NumPy", "Numba", "Matplotlib"],
      meta: [
        { label: "Cours", value: "IA & Jeux" },
        { label: "Date", value: "22 juin 2026" },
        { label: "Framework", value: "tetracomposibot" },
        { label: "Langage", value: "Python" },
        { label: "Approches", value: "Subsomption & génétique" },
        { label: "Arènes", value: "10" },
        { label: "Budget", value: "11 400 €" },
      ],
      contenu: [
        {
          h3: "Contexte et objectifs",
          p:
            "Paint Wars est un projet réalisé dans le cadre du cours d'IA & Jeux, avec pour objectif de développer une IA capable de colorier le plus de cases possible dans une arène partagée, inspirée du jeu Splatoon. Le robot, baptisé LittleMac en référence au personnage de Punch-Out!! (1984), doit se déplacer, gérer les murs et composer avec la présence d'autres robots.",
          p2:
            "Pour cela, deux approches ont été explorées : une architecture de subsomption, où les comportements sont définis et hiérarchisés à la main, et un algorithme génétique, où le comportement émerge par sélection et mutation. L'objectif est de comparer deux façons d'obtenir une IA intelligente pour ce problème : l'une fondée sur l'analyse du jeu, l'autre sur une optimisation automatique.",
        },
        {
          figure: {
            src: "images/paint-wars/arene.png",
            alt: "Aperçu de l'arène du projet Paint Wars",
            caption:
              "Aperçu de l'environnement virtuel : une arène en grille, des murs et des cases coloriées par les deux équipes.",
            narrow: true,
          },
        },
        {
          h3: "Analyse du besoin",
          p:
            "Avant l'implémentation, il a fallu identifier précisément ce dont le robot a besoin pour fonctionner dans l'arène.",
          ul: [
            "Perception : huit capteurs — front, front left, front right, rear, rear left, rear right, left, right — renvoient une distance normalisée entre -1 et 1. Chaque sensor détecte les murs, les robots alliés et les robots ennemis.",
            "Action : deux commandes seulement, une translation et une rotation, toutes deux normalisées entre -1 et 1.",
            "Mémoire : une équipe de robots dispose d'une seule case mémoire à allouer, et celle-ci doit être un entier. Impossible de stocker un historique complexe : toute la logique doit tenir dans cette unique case.",
            "Robustesse : 10 arènes de formes, tailles et dispositions d'obstacles variées, pour vérifier que LittleMac ne fonctionne pas seulement dans un environnement optimisé par hasard.",
          ],
          p2:
            "Ces contraintes poussent à des solutions ingénieuses, par exemple pour casser des boucles de comportement ou alterner certains réglages. Les 10 arènes de la simulation et le robot LittleMac :",
        },
        {
          gallery: [
            {
              src: "images/paint-wars/arene-01.jpg",
              alt: "Arène 1 de la simulation",
              caption: "Arène 1",
            },
            {
              src: "images/paint-wars/arene-02.jpg",
              alt: "Arène 2 de la simulation",
              caption: "Arène 2",
            },
            {
              src: "images/paint-wars/arene-03.jpg",
              alt: "Arène 3 de la simulation",
              caption: "Arène 3",
            },
            {
              src: "images/paint-wars/arene-04.jpg",
              alt: "Arène 4 de la simulation",
              caption: "Arène 4",
            },
            {
              src: "images/paint-wars/arene-05.jpg",
              alt: "Arène 5 de la simulation",
              caption: "Arène 5",
            },
            {
              src: "images/paint-wars/arene-06.jpg",
              alt: "Arène 6 de la simulation",
              caption: "Arène 6",
            },
            {
              src: "images/paint-wars/arene-07.jpg",
              alt: "Arène 7 de la simulation",
              caption: "Arène 7",
            },
            {
              src: "images/paint-wars/arene-08.jpg",
              alt: "Arène 8 de la simulation",
              caption: "Arène 8",
            },
            {
              src: "images/paint-wars/arene-09.jpg",
              alt: "Arène 9 de la simulation",
              caption: "Arène 9",
            },
            {
              src: "images/paint-wars/arene-10.jpg",
              alt: "Arène 10 de la simulation",
              caption: "Arène 10",
            },
            {
              src: "images/paint-wars/robot.jpg",
              alt: "Robot LittleMac dans la simulation",
              caption: "LittleMac",
            },
          ],
        },
        {
          h3: "Gestion de projet",
          p:
            "Le projet a été planifié sur 11 jours (J1 à J11) avec un diagramme de Gantt et un suivi sur GitHub. Les tâches se répartissent en prise en main (4 j/h), développement de la subsomption (4 j/h), tests de la subsomption (2 j/h), compétition (4 j/h), développement de l'algorithme génétique (6 j/h), entraînement de l'algorithme génétique (2 j/h), tests de l'algorithme génétique (6 j/h), récolte des chiffres (4 j/h) et préparation de la soutenance (6 j/h), pour un total de 38 jours/hommes.",
          p2:
            "Le budget est estimé à 11 400 € au total, sur la base d'un TJM junior de 300 €, soit 5 700 € par personne.",
        },
        {
          h3: "Choix technologiques",
          p:
            "Le projet a été développé en Python, imposé par le framework du cours : tetracomposibot. Ce framework fournit l'environnement de simulation — arène, déplacement des robots, calcul des capteurs et des scores — et embarque NumPy pour manipuler l'arène sous forme de matrices, ainsi que Numba pour accélérer les calculs par compilation juste-à-temps, indispensable pour lancer des centaines d'évaluations rapidement.",
          p2:
            "Côté code, plusieurs bibliothèques sont utilisées : math (notamment tanh) pour normaliser translation et rotation entre -1 et 1 ; random pour le bruit dans la subsomption et pour l'initialisation et les mutations du génétique ; matplotlib pour les graphiques d'évolution du score. Des alternatives ont été écartées : Tkinter, pas pensé pour du rendu temps réel ; CuPy, conçu pour du calcul massif ; Cython, code plus compliqué pour un résultat équivalent. D'autres pistes ont également été jugées trop avancées pour le besoin.",
        },
        {
          h3: "Architecture",
          p:
            "L'architecture repose sur tetracomposibot.py, lancé avec un fichier de configuration en ligne de commande. Ce fichier définit l'arène choisie et initialise les robots des deux équipes.",
          p2:
            "Le framework place les robots de l'équipe A et de l'équipe B dans une arène partagée, chacun à une extrémité. À chaque itération, la boucle récupère les capteurs, appelle la méthode step() de chaque robot, puis met à jour l'arène en enregistrant les cases coloriées. La simulation se poursuit jusqu'au nombre maximal d'itérations défini dans la configuration.",
        },
        {
          figure: {
            src: "images/paint-wars/architecture.jpg",
            alt: "Diagramme de l'architecture de simulation",
            caption:
              "Pipeline de simulation : arène partagée, robots A et B, boucle de simulation, mise à jour de l'arène, fin de simulation et score final.",
            wide: true,
          },
        },
        {
          h3: "Score et comparaison",
          p:
            "À la fin de la simulation, le framework calcule le score final de chaque équipe à partir des cases coloriées et désigne le vainqueur. Le pipeline est identique quelle que soit l'IA : il permet de faire s'affronter deux robots en subsomption, deux en génétique, ou un de chaque pour comparer les deux approches.",
        },
        {
          h3: "Réalisation — architecture de subsomption",
          p:
            "L'architecture de subsomption est un empilement de comportements simples, du plus général au plus prioritaire, où chaque règle peut écraser celle du niveau inférieur dès que ses conditions sont remplies. Les comportements de base gèrent l'évitement de mur, la rotation, la marche avant, la marche arrière et la poursuite.",
          ul: [
            "La règle de poursuite vérifie qu'un robot est détecté et qu'aucun des capteurs avant, avant-gauche, avant-droit, gauche ou droit ne voit un allié : on s'assure ainsi d'être face à un ennemi, et non en train de foncer sur un allié.",
            "Si la condition est remplie, LittleMac avance à pleine vitesse vers l'avant, avec une translation égale à la distance mesurée par le capteur frontal.",
            "Pour la rotation, les capteurs avant-gauche et gauche poussent la rotation vers la droite (coefficient +1, d'autant plus fort que 1 - distance est grand) ; les capteurs droit et avant-droit poussent vers la gauche (coefficient -1).",
          ],
        },
        {
          figure: {
            src: "images/paint-wars/subsomption.jpg",
            alt: "Hiérarchie des comportements de l'architecture de subsomption",
            caption:
              "Hiérarchie des comportements : chaque niveau peut écraser le précédent — évitement de mur, rotation, marche avant/arrière, poursuite.",
            wide: true,
          },
        },
        {
          figure: {
            src: "images/paint-wars/poursuite.jpg",
            alt: "Extrait de code de la stratégie de poursuite",
            caption:
              "Extrait de la stratégie de poursuite : translation frontale et somme des termes de rotation.",
            wide: true,
          },
        },
        {
          h3: "Résultats — subsomption",
          p:
            "LittleMac a été confronté à Professor X, le robot de référence, sur les 10 arènes, avec 2 manches par arène. Il remporte les 20 affrontements.",
          p2:
            "Lors de la compétition à 17 équipes, avec 10 arènes, 2 manches par arène et 20 points par affrontement, LittleMac obtient une moyenne de 15,15.",
        },
        {
          figure: {
            src: "images/paint-wars/resultats-professor-x.png",
            alt: "Résultats des affrontements entre LittleMac et Professor X",
            caption:
              "Résultats face à Professor X : 2 manches par arène, 20 victoires sur 20.",
            narrow: true,
          },
        },
        {
          figure: {
            src: "images/paint-wars/resultats-17-equipes.png",
            alt: "Matrice des résultats de la compétition à 17 équipes",
            caption:
              "Matrice des résultats de la compétition à 17 équipes ; la ligne LittleMac est surlignée.",
            wide: true,
          },
        },
        {
          h3: "Amélioration — stratégie de fuite",
          p:
            "Pour éviter que LittleMac reste bloqué, une stratégie de fuite a été ajoutée : lorsqu'un ennemi est détecté à l'arrière sans allié sur rear, rear_left ou rear_right, le robot incrémente sa variable mémoire. Une manœuvre forcée est déclenchée une fois sur 20 (memory % 20 == 0), avec translation maximale et rotation à -1 ; le reste du temps, une force répulsive et un bruit alterné cassent la trajectoire.",
          p2:
            "Le bruit alterne entre une valeur négative et sa valeur absolue selon la parité de la mémoire, et la rotation est normalisée avec tanh. Objectif : casser périodiquement la trajectoire pour éviter de rester bloqué.",
        },
        {
          figure: {
            src: "images/paint-wars/fuite-schema.jpg",
            alt: "Schéma de la stratégie de fuite",
            caption:
              "Logique de la stratégie de fuite : manœuvre forcée une fois sur 20, force répulsive et bruit alterné le reste du temps.",
          },
        },
        {
          figure: {
            src: "images/paint-wars/fuite-code.jpg",
            alt: "Code de la stratégie de fuite",
            caption:
              "Implémentation de la stratégie de fuite dans robot_challenger.py.",
          },
        },
        {
          h3: "Algorithme génétique",
          p:
            "La seconde approche repose sur un algorithme génétique : une population de solutions candidates évolue en sélectionnant les meilleures à chaque génération et en les faisant muter, jusqu'à obtenir une solution performante sans avoir à la programmer directement.",
          p2:
            "Un individu est représenté par un génome de 8 poids, un par capteur, dans l'intervalle [-1, 1]. MU désigne le nombre de parents et LAMBDA le nombre d'enfants ; les enfants sont injectés dans les parents de la nouvelle génération. Le processus est répété sur 500 générations. Le score récompense la translation et pénalise la rotation : score += log_sum_of_translation × (it_per_evaluation - |log_sum_of_rotation|).",
        },
        {
          figure: {
            src: "images/paint-wars/score-genetique.jpg",
            alt: "Ligne de scoring de l'algorithme génétique",
            caption: "Ligne de scoring utilisée pour évaluer les génomes.",
            wide: true,
          },
        },
        {
          h3: "Résultats — génétique",
          p:
            "Au terme de l'entraînement, le meilleur génome est [1, 1, 1, 1, -1, 1, 1, -1], avec un score maximal de 27 701 374,506685. La courbe montre une progression très rapide : le meilleur score se stabilise dès les premières évaluations.",
        },
        {
          figure: {
            src: "images/paint-wars/courbe-genetique.jpg",
            alt: "Courbe d'évolution du meilleur score de l'algorithme génétique",
            caption:
              "Évolution du meilleur score au fil des évaluations (max. 27 701 374,506685).",
            wide: true,
          },
        },
        {
          figure: {
            src: "images/paint-wars/meilleur-genome.jpg",
            alt: "Trace de l'arène obtenue avec le meilleur génome",
            caption:
              "Trace de l'arène obtenue avec le meilleur génome : [1, 1, 1, 1, -1, 1, 1, -1].",
            narrow: true,
          },
        },
        {
          h3: "Amélioration — algorithme génétique",
          p:
            "Trois améliorations ont été apportées : l'augmentation du nombre d'enfants (MU = 10, LAMBDA = 500), un génome plus étendu avec des poids décimaux dans {-1.0, -0.9, ..., 0.9, 1.0} ⊂ [-1, 1], et un nouveau système de scoring : score += |log_sum_of_translation| - 0.3 × |log_sum_of_rotation|.",
          p2:
            "Le meilleur génome obtenu est [0.9, 0.8, 1.0, 1.0, -1.0, 0.4, 0.8, -0.2], avec un score maximal de 69 771,317954 selon ce nouveau scoring.",
        },
        {
          figure: {
            src: "images/paint-wars/score-amelioration.jpg",
            alt: "Nouvelle ligne de scoring de l'algorithme génétique",
            caption:
              "Nouveau scoring : |log_sum_of_translation| - 0,3 × |log_sum_of_rotation|.",
          },
        },
        {
          figure: {
            src: "images/paint-wars/courbe-amelioration.jpg",
            alt: "Nouvelle courbe d'évolution du meilleur score",
            caption:
              "Nouvelle courbe d'évolution du meilleur score (max. 69 771,317954).",
          },
        },
        {
          figure: {
            src: "images/paint-wars/genomes-etendus.png",
            alt: "Génomes étendus et scores associés",
            caption:
              "Génomes étendus et scores associés ; le meilleur génome est [0.9, 0.8, 1.0, 1.0, -1.0, 0.4, 0.8, -0.2].",
            medium: true,
          },
        },
        {
          figure: {
            src: "images/paint-wars/arene-genome-etendu.png",
            alt: "Trace de l'arène obtenue avec le génome étendu",
            caption: "Trace de l'arène obtenue avec le génome étendu.",
            narrow: true,
          },
        },
        {
          h3: "Conclusion",
          p:
            "La stratégie de fuite permet d'améliorer LittleMac pour l'architecture de subsomption. Pour l'algorithme génétique, les gains viennent de l'augmentation du nombre d'enfants, d'un génome plus étendu et d'un système de scoring repensé.",
          p2:
            "Le projet montre deux façons complémentaires d'aborder une IA de jeu : une approche dirigée, où les comportements sont écrits et hiérarchisés, et une approche évolutionnaire, où la stratégie émerge de l'évaluation et de la sélection.",
        },
      ],
    },
    "tubo-meteo": {
      title: "Tubo la Météo",
      kicker: "Robotique — Objets connectés · 7 – 9 octobre 2026",
      desc:
        "Station météo connectée capable de mesurer son environnement et de s’orienter vers la lumière, avec application mobile dédiée.",
      img: "images/tubo.jpg",
      tech: ["ESP32-S3", "C++", "Bluetooth", "DHT11", "BH1750", "Servomoteurs", "LCD 1602"],
      meta: [
        { label: "Durée", value: "24 jours-homme (8 par personne)" },
        { label: "Rôle", value: "Développeur Embarqué" },
        { label: "Équipe", value: "3 personnes" },
        { label: "Cours", value: "Objets connectés" },
        { label: "Date", value: "7 – 9 octobre 2026" },
      ],
      contenu: [
        {
          h3: "Contexte et objectifs",
          p:
            "Réalisé dans le cadre du cours Objets connectés, le projet Tubo la météo consiste à concevoir une station météo connectée capable de mesurer son environnement et de s’orienter vers la lumière. Le projet a été réalisé en équipe de trois étudiants.",
        },
        {
          h3: "Objectifs du projet",
          ul: [
            "Mesurer en temps réel la température, l’humidité et la luminosité",
            "Orienter un panneau en direction de la source lumineuse",
            "Afficher les mesures sur le montage et sur une application mobile",
            "Proposer des fonctions supplémentaires : réveil et galerie",
          ],
        },
        {
          h3: "Architecture et matériel",
          p:
            "L’ESP32-S3 constitue le cerveau du système : il récupère les données des capteurs, pilote les composants et communique avec l’application mobile. Le montage comprend :",
          ul: [
            "Capteur DHT11 : température et humidité",
            "Capteur BH1750 : luminosité en lux",
            "Quatre photorésistances (haut, bas, gauche, droite) : repérage de la direction de la lumière",
            "Deux servomoteurs : orientation du panneau",
            "Écran LCD 1602 et buzzer : affichage et alarme",
            "Application mobile nommée Tubo",
          ],
          p:
            "L’alimentation 5 V de la carte ne suffisant pas pour les servomoteurs, une pile 18650 ou une alimentation externe a été utilisée.",
        },
        {
          gif: true
        },
        {
          h3: "Fonctionnement",
          p:
            "Les quatre photorésistances mesurent la lumière dans différentes directions. Le programme compare leurs valeurs deux à deux, puis commande les servomoteurs afin que le panneau se tourne vers le côté le plus lumineux. La station mesure également la température, l’humidité et la luminosité, affichées sur l’écran LCD et transmises au téléphone.",
        },
        {
          h3: "Application et communication",
          p:
            "La communication entre la station et le téléphone se fait en Bluetooth, sans nécessiter de box ni de connexion Internet. Une passerelle constituée d’un ESP32 câblé relie le montage au téléphone.",
          ul: [
            "Du montage vers l’application : température, humidité et luminosité",
            "De l’application vers le montage : réveil et commandes",
            "Fonctions de l’application : réveil, galerie et mode musique",
          ],
        },
        {
          h3: "Résultats et perspectives",
          p:
            "Les principales fonctions réalisées sont opérationnelles : mesures météorologiques, suivi de la lumière, affichage LCD, application mobile, réveil, galerie et mode musique. L’équipe envisage d’ajouter un capteur de pluie ou de pression, un historique des mesures, ainsi qu’une connexion Wi-Fi ou au cloud.",
        },
      ],
    },
  };

  // Récupérer l'ID depuis l'URL
  const params = new URLSearchParams(window.location.search);
  const projetId = params.get("id");

  const projet = projets[projetId];

  if (!projet) {
    document.body.innerHTML =
      "<div class='container' style='padding:60px 20px; text-align:center;'><h1>Projet introuvable</h1><p><a href='index.html' style='color:var(--accent); text-decoration:underline;'>Retour au portfolio</a></p></div>";
  } else {
    // Remplir le contenu
    document.title = `${projet.title} — GDCreation`;

    document.getElementById("projet-img").src = projet.img;
    document.getElementById("projet-img").alt = `Capture de ${projet.title}`;
    document.getElementById("projet-kicker").textContent = projet.kicker;
    document.getElementById("projet-title").textContent = projet.title;
    document.getElementById("projet-desc").textContent = projet.desc;

    // Lien vers le site du projet (s'il est en ligne)
    if (projet.link) {
      const a = document.createElement("a");
      a.href = projet.link.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = "btn btn-solid projet-visit";
      a.textContent = projet.link.label + " →";
      document.getElementById("projet-desc").after(a);
    }

    const techContainer = document.getElementById("projet-tech");
    projet.tech.forEach((t) => {
      const span = document.createElement("span");
      span.textContent = t;
      techContainer.appendChild(span);
    });

    const metaContainer = document.getElementById("projet-meta");
    projet.meta.forEach((m) => {
      const div = document.createElement("div");
      div.style.display = "flex";
      div.style.justifyContent = "space-between";
      div.style.borderBottom = "1px solid rgba(0,0,0,0.06)";
      div.style.padding = "8px 0";
      const label = document.createElement("span");
      label.textContent = m.label;
      label.style.color = "var(--muted)";
      const value = document.createElement("span");
      value.textContent = m.value;
      value.style.fontWeight = "700";
      div.appendChild(label);
      div.appendChild(value);
      metaContainer.appendChild(div);
    });

    const contenuContainer = document.getElementById("projet-contenu");
    projet.contenu.forEach((section) => {
      if (section.gif) {
        const gifWrap = document.createElement("div");
        gifWrap.className = "projet-gif-wrap";
        // Vidéo légère qui tourne en boucle comme un GIF (le GIF d'origine pèse 16 Mo)
        const gifImg = document.createElement("video");
        gifImg.src = "images/tubo-demo.mp4";
        gifImg.autoplay = true; gifImg.muted = true; gifImg.loop = true; gifImg.playsInline = true;
        gifImg.setAttribute("aria-label", "Démonstration Tubo la Météo");
        gifImg.className = "projet-gif";
        gifWrap.appendChild(gifImg);
        contenuContainer.appendChild(gifWrap);
        return;
      }

      if (section.figure) {
        const figure = document.createElement("figure");
        figure.className = "projet-figure";
        if (section.figure.wide) figure.classList.add("projet-figure--wide");
        if (section.figure.medium) figure.classList.add("projet-figure--medium");
        if (section.figure.narrow) figure.classList.add("projet-figure--narrow");
        const img = document.createElement("img");
        img.src = section.figure.src;
        img.alt = section.figure.alt || "";
        img.loading = "lazy";
        figure.appendChild(img);
        if (section.figure.caption) {
          const figcaption = document.createElement("figcaption");
          figcaption.textContent = section.figure.caption;
          figure.appendChild(figcaption);
        }
        contenuContainer.appendChild(figure);
        return;
      }

      if (section.gallery) {
        const gallery = document.createElement("div");
        gallery.className = "projet-gallery";
        section.gallery.forEach((item) => {
          const figure = document.createElement("figure");
          const img = document.createElement("img");
          img.src = item.src;
          img.alt = item.alt || "";
          img.loading = "lazy";
          figure.appendChild(img);
          if (item.caption) {
            const figcaption = document.createElement("figcaption");
            figcaption.textContent = item.caption;
            figure.appendChild(figcaption);
          }
          gallery.appendChild(figure);
        });
        contenuContainer.appendChild(gallery);
        return;
      }

      const h3 = document.createElement("h3");
      h3.textContent = section.h3;
      contenuContainer.appendChild(h3);

      if (section.p) {
        const p = document.createElement("p");
        p.textContent = section.p;
        contenuContainer.appendChild(p);
      }

      if (section.ul) {
        const ul = document.createElement("ul");
        section.ul.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          ul.appendChild(li);
        });
        contenuContainer.appendChild(ul);
      }

      if (section.p2) {
        const p2 = document.createElement("p");
        p2.textContent = section.p2;
        contenuContainer.appendChild(p2);
      }
    });

  }

  // Année dynamique dans le footer
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();