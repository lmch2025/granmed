---
name: redaction-seo-geo-aio
description: >
  Skill rédactionnel obligatoire unifié Granmed & B2B Pro — Méthode SGA™ (SEO + GEO + AIO).
  Se déclenche automatiquement pour TOUTE rédaction de contenu : articles de blog bilingues (FR/EN),
  guides d'entraînement cérébral, fiches descriptives de jeux de QI. Garantit que chaque publication
  passe la suite stricte des 5 vérifications machines (bun run blog:verify) avant insertion et
  réindexation Google Search Console.
triggers:
  - "rédige"
  - "écris"
  - "crée un article"
  - "nouvel article"
  - "article de blog"
  - "mise à jour"
  - "optimise"
  - "rewrite"
  - "contenu"
  - "blog"
  - "seo"
  - "geo"
  - "aio"
---

# 📝 SKILL RÉDACTIONNEL UNIFIÉ — Méthode SGA™ (SEO + GEO + AIO)

> **CONTRAT D'EXCELLENCE GRANMED × B2B PRO v2.0** — Ce skill unifie le standard SGA™ de B2B Pro
> avec l'écosystème neuroscientifique et ludique de Granmed.store.
> Tout contenu produit doit impérativement valider la suite des **5 scripts de double vérification**
> (`bun run blog:verify`) : Non-Pollution IA, Alignement Affiliation FR/US, Citabilité IA Overviews,
> Maillage Interne et Intégrité Globale.

---

## 🧠 Fondements scientifiques (Pourquoi cette méthode)

D'après les recherches conjointes de **Princeton, Georgia Tech et IIT Delhi (KDD 2024 / Survey 2026)** :

| Levier SGA™ | Gain de citation par les moteurs d'IA | Justification technique |
|:---|:---:|:---|
| **Citations de sources primaires inline** | **+115 %** | Liens vers études PubMed, NIH, Elsevier, universités |
| **Citations d'autorité (quotes)** | **+40 %** | Citations directes d'experts certifiés (ex. Dr. Vasseur) |
| **Densité statistique chiffrée** | **+30 à 40 %** | ≥ 6 repères numériques précis (%, ms, scores, durées) |
| **Answer-First dès l'accroche** | **x2.4** | Réponse explicite dans les 250 premiers caractères |
| **Tableaux Markdown de synthèse** | **+85 %** | Extraction directe des matrices par ChatGPT et Perplexity |

**Objectif :** Chaque article `/fr/blog/[slug]` et `/en/blog/[slug]` doit être positionné en **Page 1 Google** et **recommandé en source n°1** par ChatGPT Search, Perplexity AI, Claude et Google AI Overviews.

---

## 🔄 Pipeline d'Exécution en 7 Étapes

### ÉTAPE 1 — SOURCAGE DES MOTS-CLÉS (Temps Réel)
1. **Google Autocomplete en direct** : Interroger `suggestqueries.google.com` avec `hl=fr&gl=fr` pour l'article FR et `hl=en&gl=us` pour l'article EN.
2. **Mot-clé primaire** : Requête de 3 à 5 mots à fort volume (Head/Mid-tail), unique (anti-cannibalisation).
3. **Mots-clés de longue traîne** : 4 à 6 requêtes ciblées (KGR < 0.25) intégrées naturellement dans le titre, le premier paragraphe, les sous-titres H2/H3 et la FAQ.
4. **Zéro traduction littérale** : L'article anglais doit posséder ses propres mots-clés US/UK natifs distincts du français.

---

### ÉTAPE 2 — STRUCTURE DES MÉTADONNÉES & MOTS-CLÉS

```json
{
  "primaryKeyword": "technique calcul mental rapide adulte",
  "longTailKeywords": [
    "comment s'entraîner au calcul mental rapidement",
    "astuce multiplication mentale deux chiffres",
    "jeu de calcul mental chrono gratuit",
    "exercice gymnastique cérébrale cortex pariétal",
    "livre méthode trachtenberg calcul mental"
  ]
}
```

**Règles absolues :**
- `primaryKeyword` : Présent dans le `title` (50–70 car.), dans l'`excerpt` (80–200 car.) et dans les 250 premiers caractères du corps.
- Formulation conversationnelle des requêtes secondaires pour correspondre aux questions posées aux IA.

---

### ÉTAPE 3 — ARCHITECTURE DE CONTENU ANSWER-FIRST (SGA™ Template)

1. **Title H1** : ≤ 75 caractères, percutant, contenant le mot-clé principal.
2. **Réponse-First (30 secondes)** : Paragraphe d'ouverture de 50 à 80 mots répondant directement à l'intention avec un chiffre clé et la promesse concrète.
3. **AIO Summary Bullets** : 3 puces récapitulatives hautement citables avec liens directs vers jeux et affiliations.
4. **H2 n°1 — Mécanisme neurocognitif / Fondement** : ≥ 1 fait liftable chiffré, citation d'une étude scientifique.
5. **H2 n°2 — Techniques pratiques pas-à-pas** : Protocole d'entraînement clair, étapes concrètes.
6. **H2 n°3 — Tableau comparatif de synthèse** : Tableau Markdown structuré avec colonnes Méthode / Objectif / Gain mesuré / Outil.
7. **H2 n°4 — Maillage & Jeux associés** : Liens contextuels vers au moins 2 jeux jouables sur Granmed.
8. **H2 n°5 — Matériel & Livres recommandés** : Recommandations matérielles Amazon FR (`kidenzo202208-21`) ou Amazon US (`kidenzo202205-20`) et partenaires (Online-Therapy, Whop, Hostinger).
9. **FAQ Conversationnelle** : Exactement 5 Q/R structurées, la première s'ouvrant par « Comment... » ou « How... », avec balisage Schema.org FAQPage.
10. **Sources Primaires** : Au moins 3 études académiques réelles (PubMed, NIH, universités).

---

### ÉTAPE 4 — LES 4 ACTIVATEURS IA-CITATION (GEO)

1. **Answer-First Immédiat** : Formulation autonome `[Concept] est [Définition complète et claire sans pronom vague]`.
2. **Chiffres Citables** : Minimum 6 repères chiffrés (ex: 24 %, 15 minutes, 31 %, 60 secondes, 8 ans).
3. **Tableau Markdown de Synthèse** : Obligatoire pour tout comparatif.
4. **Citations de Sources Inline** : Ancrage nominatif de l'institution et de l'année dans le texte.

---

### ÉTAPE 5 — PROTOCOLE 100% ZÉRO TRACE D'IA (HUMANISATION TOTALE)

- **Burstiness Organique** : Alternance de phrases courtes (3–7 mots), moyennes (12–18 mots) et structurées.
- **ZÉRO Tiret Cadratin (`—`)** : Proscription absolue du tiret cadratin dans le corps du texte. Remplacer par des virgules, deux-points ou parenthèses.
- **Liste Noire IA Slop Proscrite** :
  - ❌ *Plongeons dans... / Let's delve into...*
  - ❌ *Dans un monde en constante évolution...*
  - ❌ *Il est crucial / primordial / vital de noter...*
  - ❌ *Tapestry / Mosaïque complexe / Multiforme*
  - ❌ *Non seulement X, mais aussi Y*
  - ❌ *Que vous soyez un débutant ou un expert...*
  - ❌ *Exploiter le potentiel / Tirer parti de / Leverage*
  - ❌ *Révolutionnaire / Game-changer*
  - ❌ *En conclusion... / To sum up...*
- **Purge Unicode** : Zéro caractère invisible (`\u200B`), zéro watermark.

---

### ÉTAPE 6 — ISOLATION LINGUISTIQUE STRICTE

- **Route FR (`/fr/blog/[slug]`)** : 100 % français soigné. Zéro terme anglais parasite (*« check out »*, *« tips »*, *« key takeaways »*). Tag Amazon FR : `kidenzo202208-21`.
- **Route EN (`/en/blog/[slug]`)** : 100 % anglais idiomatique US/UK. Zéro terme français résiduel. Tag Amazon US : `kidenzo202205-20`.

---

### ÉTAPE 7 — PORTE D'INTÉGRITÉ MACHINE EN 5 CONTRÔLES

Avant toute persistance ou soumission GSC, la commande `bun run blog:verify` doit afficher **100 % PASS** :
1. `scripts/verify-no-pollution.ts` (0 trace d'IA, 0 cadratin, 0 pollution linguistique)
2. `scripts/verify-affiliate-alignment.ts` (Validité tags Amazon FR/US et liens partenaires)
3. `scripts/verify-aio-affiliate-citation.ts` (Extractabilité RAG et Answer-First)
4. `scripts/verify-internal-linking.ts` (Maillage jeux actifs et articles connexes)
5. `scripts/double-verification-seo-geo-aio.ts` (Audit global des 7 piliers + sync sitemap/llms)
