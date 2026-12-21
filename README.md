# Portfolio — Guillaume (développeur informatique)

Site vitrine mono-page avec une esthétique **éditoriale / fanzine technique** :
papier crème, encre noire, accent ambre, typographie marquée, grille asymétrique.

## 📁 Structure

```
Portefolio/
├── index.html          # Page unique
├── css/
│   └── style.css       # Design éditorial (pas de framework CSS)
├── js/
│   └── script.js       # Interactivité vanilla JS
└── README.md
```

## ✨ Différences par rapport à un portfolio "template"

- Pas de dégradés néons, pas d'ombres portées génériques, pas de boutons arrondis partout
- Typographie : **Space Grotesk** (titres) + **IBM Plex Mono** (détails, code)
- Fond crème (`#fdfaf5`) avec accent ambre brûlé (`#d97706`)
- Grille de projets asymétrique (une carte large, deux petites)
- Timeline de formation à gauche, cartes à droite
- Curseur de typing dans le hero qui affiche des idées de projets
- Pied de page avec une note manuscrite

## 🖼️ Images (placeholders pour l'instant)

Le site utilise actuellement des images temporaires (`placehold.co`) à trois endroits :

| Élément | Fichier suggéré | Largeur conseillée |
|---------|-----------------|--------------------|
| Portrait (section À propos) | `images/portrait.jpg` | 400×400 px |
| Projet 1 (gestionnaire) | `images/projet1.jpg` | 800×400 px |
| Projet 2 (portfolio artiste) | `images/projet2.jpg` | 500×300 px |
| Projet 3 (API Météo) | `images/projet3.jpg` | 500×300 px |

Pour les activer, crée un dossier `images/` à la racine, y place tes fichiers, puis remplace les URLs `src` dans `index.html` par par exemple :

```html
<img src="images/portrait.jpg" alt="Portrait de Guillaume" class="portrait-placeholder">
```

### Identité
Dans `index.html`, remplacez :
- Le prénom **Guillaume** (titre, logo, footer, texte)
- L'email `contact@monportfolio.fr`
- Les liens GitHub / LinkedIn (bas de formulaire de contact)

### Projets
Dans `index.html`, section `#projets` : modifiez les titres, descriptions, technos et liens des cartes `.project-card`. Une carte peut prendre 2 colonnes (`class="project-card span-2"`).

### Couleurs
Dans `css/style.css`, éditez les variables CSS en début de fichier :
- `--bg` : fond global
- `--accent` : couleur principale (ambre par défaut)
- `--ink` : texte principal

### Formulaire
Le formulaire simule actuellement un envoi (message de succès après 1.2s).
Pour un vrai envoi :
- Décommentez le bloc `mailto` dans `js/script.js` (ouverture du client email)
- Ou connectez-le à Formspree / EmailJS en remplaçant le `setTimeout` par un `fetch`.

## 🌐 Mise en ligne

Site 100% statique, aucun serveur requis.

- **GitHub Pages** : poussez le dépôt, activez Pages dans Settings > Pages
- **Netlify** : glissez le dossier sur [netlify.com/drop](https://app.netlify.com/drop)
- **Vercel** : connectez votre dépôt GitHub à [vercel.com](https://vercel.com)

## 📱 Responsive

Le site s'adapte aux mobiles (menu hamburger, colonnes empilées, typo redimensionnée).

---

Bonne fin d'études et bonne chance pour vos recherches ! 🎓