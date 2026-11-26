# La Roselière — One-page moderne

Site one-page statique (HTML/CSS/JS vanilla, aucune dépendance ni build) pour l'**Hôtel*** & Restaurant La Roselière**, 20 Boucle de la Ramée, ZAC de Chesnes Ouest, 38070 Saint-Quentin-Fallavier.

- Français, mobile-first, responsive
- Style élégant et chaleureux : crème, vert profond, rose poudré, doré ; titres Playfair Display, texte Jost
- Sections : hero, chiffres clés, la maison, chambres, restaurant, événements, accès, contact + réservation
- SEO : meta description, Open Graph, JSON-LD (Hotel + Restaurant), canonical
- Accessibilité : navigation clavier, `aria`, lien « aller au contenu », contrastes, `prefers-reduced-motion`

## Structure

```
laroseliere-onepage/
├── index.html      # la page unique
├── styles.css      # tous les styles (mobile-first)
├── script.js       # menu mobile, header, animations, formulaire mailto
└── README.md
```

## Déploiement

1. Uploader `index.html`, `styles.css` et `script.js` à la racine de l'hébergement (GitHub Pages, Netlify, Vercel, ou à la place du WordPress actuel sur laroseliere.com).
2. Ouvrir `https://laroseliere.com/` — aucune configuration requise. Le site fonctionne aussi en ouvrant simplement `index.html` en local.

## Points à personnaliser avant mise en ligne

- **E-mail** : `contact@laroseliere.com` est utilisé dans le formulaire, les liens `mailto:` et le JSON-LD (à vérifier/remplacer si besoin — occurrences dans `index.html` et `script.js`).
- **Téléphone** : `04 74 95 44 85` (liens `tel:+33474954485`).
- **Photos** : des images Unsplash sont utilisées en placeholder avec dégradé de secours. Remplacer les URL `images.unsplash.com/...` dans `index.html` par les vraies photos de l'hôtel (hébergées par ex. dans `assets/`).
- **Tarif « dès 90 € »** : à ajuster selon vos offres du moment.
- **Horaires du restaurant** : « lundi–jeudi soir, week-end sur réservation » (à confirmer).

## Fonctionnement du formulaire

Le formulaire de réservation ne nécessite aucun backend : à l'envoi, la messagerie du visiteur s'ouvre avec la demande pré-remplie (`mailto:`). Alternative directe : bouton « Appeler ».
