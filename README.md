# Invethic Labs

Labs interactifs en électronique, réseaux, cybersécurité et intelligence artificielle, avec deux serious games. Chaque lab est **une seule page HTML autonome** : elle fonctionne en ligne comme en local (clé USB, lecteur réseau), sans installation ni connexion internet.

## Utiliser

- **En local** : ouvrir `index.html` dans Firefox, Chrome ou Edge.
- **En ligne** : publier ce dossier tel quel sur GitHub Pages (Settings, Pages, branche `main`, dossier racine), Vercel ou tout hébergement statique.
- L'élève choisit son diplôme puis son niveau ; l'adresse retient le choix et peut être partagée, par exemple `index.html#ciel2`.

## Parcours

| Identifiant | Diplôme | Niveau et module |
|---|---|---|
| `sin` | Bac STI2D | Terminale SIN : électronique et réseaux |
| `ciel1` | BTS CIEL option ER | 1re année |
| `ciel2` | BTS CIEL option ER | 2e année : conversion, CRC, filtrage, AOP, transistors, PCB, maintenance |
| `sno` | CS Services Numériques aux Organisations | Web, données, cyber, IA, mesure d'audience |
| `ing3-ia` | Cycle ingénieur | 3e année : Culture de l'IA |
| `ing3-cyber2` | Cycle ingénieur | 3e année : Cybersécurité 2 |
| `ing4-ia2` | Cycle ingénieur | 4e année : IA 2, réseaux de neurones |
| `ing4-cyber1` | Cycle ingénieur | 4e année : Cybersécurité 1 |
| `ing4-elec` | Cycle ingénieur | 4e année : Conception de produits électroniques |

## Labs et dépôts GitHub associés

Chaque carte du portail affiche un bouton « PPT et TD » vers `https://github.com/<github_org>/<repo>`. Créez les dépôts suivants (ou modifiez les noms dans `config.js`) :

| Lab | Fichier | Dépôt |
|---|---|---|
| Undercover Prison Break | undercover.html | lab-undercover-prison-break |
| La carte au trésor | carte-tresor.html | lab-carte-au-tresor |
| Numération | conversion.html | lab-numeration |
| CAN / CNA | can-cna.html | lab-can-cna |
| Parité, somme de contrôle, CRC | crc.html | lab-crc |
| Filtrage RC | filtres.html | lab-filtrage |
| Amplificateur opérationnel | aop.html | lab-aop |
| Transistor en commutation | transistor.html | lab-transistor |
| Bases de l'électronique | electronique.html | lab-electronique-base |
| Conception PCB | pcb.html | lab-conception-pcb |
| Maintenance électronique | maintenance.html | lab-maintenance-electronique |
| Réseaux DNS, HTTP, IP | reseau.html | lab-reseau-dns-http |
| Pare-feu et segmentation | pare-feu.html | lab-pare-feu |
| Hameçonnage et rançongiciel | cyber.html | lab-hameconnage-rancongiciel |
| Cryptographie | crypto.html | lab-cryptographie |
| Atelier Web | atelier-web.html | lab-atelier-web |
| SQL | sql.html | lab-sql |
| Mesure d'audience | audience.html | lab-mesure-audience |
| IA kNN | knn.html | lab-ia-knn |
| Réseau de neurones | neurone.html | lab-reseau-de-neurones |

Structure conseillée pour chaque dépôt : `README.md`, `ppt/`, `td/` (Word), `corrige/` (si vous publiez les corrigés), et un lien vers la page du lab.

## Personnaliser

- `config.js` : nom du site, organisation GitHub, diplômes, niveaux, liste des labs et parcours associés. Modifiable à la main, sans reconstruire.
- Pour masquer les boutons GitHub : `"show_repo_links": false`.
- Les dossiers `python/` contiennent des versions des labs à exécuter dans Thonny, EduPython ou IDLE.

Les sources (pages, packs de mots et de défis des jeux, script de construction) sont fournies à part. `python3 build.py <sortie> <sql-wasm-inline.js>` régénère le site.

## Contenu fictif

Les organisations, personnes, adresses, domaines et mots de passe des exemples sont fictifs.

Voir `THIRD_PARTY.md` pour les composants tiers.
