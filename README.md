# La Roselière — Site one-page

Site one-page statique (HTML/CSS/JS vanilla, aucune dépendance ni build) pour l'**Hôtel*** & Restaurant La Roselière**, 20 Boucle de la Ramée, ZAC de Chesnes Ouest, 38070 Saint-Quentin-Fallavier.

- Français, mobile-first, responsive
- DA « hôtel chaleureux et élégant » inspirée de hoteleurope.net : crème chaud `#F7F2E9`, encre `#17150F`, accents issus du logo (orange `#E8890C`, rose `#D6116A`, vert `#7A9A1E`, violet `#5B2A86`, doré `#C9A227`) ; titres en capitales serif *Cormorant Garamond*, texte *Jost*
- Logo officiel intégré (`assets/logo-la-roseliere.png`) : favicon, header, hero et pied de page
- Structure façon site d'hôtel de charme : hero plein écran + « Scroll », accroche, offres, sections alternées image/texte (maison, chambres, restaurant, événements), galerie, accès, contact + formulaire de réservation
- SEO : meta description, Open Graph, JSON-LD (Hotel + Restaurant), canonical
- Accessibilité : `aria`, lien « aller au contenu », focus visibles, `prefers-reduced-motion`

## Structure

```
├── index.html                  # la page unique
├── styles.css                  # tous les styles (mobile-first)
├── script.js                   # menu mobile, header, animations, formulaire mailto
├── assets/
│   └── logo-la-roseliere.png   # logo officiel (favicon + header + hero + footer)
└── README.md
```

## Aperçu sans mise en ligne

1. Télécharger le ZIP du dépôt (bouton vert « Code » → « Download ZIP"), décompresser
2. Ouvrir `index.html` dans un navigateur, ou lancer `python3 -m http.server 8000` dans le dossier puis ouvrir http://localhost:8000
3. Sur mobile (même Wi-Fi) : ouvrir `http://<IP-de-l'ordinateur>:8000`

## Déploiement (quand vous serez prêt)

Uploader `index.html`, `styles.css`, `script.js` et `assets/` à la racine de l'hébergement (GitHub Pages, Netlify, Vercel, ou à la place du WordPress actuel sur laroseliere.com).

## Points à personnaliser avant mise en ligne

- **E-mail** : `contact@laroseliere.com` en placeholder (formulaire, liens `mailto:`, JSON-LD) — à vérifier/remplacer
- **Téléphone** : `04 74 95 44 85` (`tel:+33474954485`)
- **Photos** : images Unsplash en placeholder avec dégradés de secours — remplacer les URL `images.unsplash.com/...` dans `index.html` par vos vraies photos (les déposer dans `assets/`)
- **Tarif « dès 90 € »** et horaires du restaurant à confirmer

## Fonctionnement du formulaire

Aucun backend : à l'envoi, la messagerie du visiteur s'ouvre avec la demande pré-remplie (`mailto:`). Alternative : bouton « Appeler ».
