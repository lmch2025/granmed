---
name: image-search
description: Recherche, sélection et intégration d'images haute résolution vérifiées (HTTP 200, Unsplash CDN) pour les articles de blog, guides et jeux. Garantit l'absence de duplication entre Hero et corps de texte, et vérifie la conformité des attributs ALT descriptifs et légendes sourcées.
---

# 📸 IMAGE SEARCH & ASSET CURATION — STANDARD GRANMED

## Règles d'Excellence Visuelle

1. **Unicité Absolue** : Aucune image ne doit être réutilisée entre deux articles différents.
2. **Zéro Duplication Hero vs Corps** : L'image Hero (`article.image`) ne doit JAMAIS réapparaître dans le corps (`article.contentHtml`). Le corps doit comporter une 2nde image distincte haute résolution.
3. **Disponibilité HTTP 200** : Toutes les URLs Unsplash doivent être valides et accessibles en ligne.
4. **Attribut ALT sémantique** : 8 à 16 mots descriptifs intégrant le mot-clé cible dans la langue exacte de l'article.
5. **Légende sourcée** : Chaque image dans le corps est encapsulée dans une balise `<figure>` avec un `<figcaption>` mentionnant la source et l'explication cognitive.
