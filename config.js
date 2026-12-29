// Configuration du portail : diplômes, niveaux et labs. Modifiable à la main.
window.LABS_CONFIG = {
  "site": {
    "name": "Invethic Labs",
    "tagline": "Labs interactifs en électronique, réseaux, cybersécurité et intelligence artificielle. Choisissez votre diplôme et votre niveau, puis ouvrez un lab : tout fonctionne dans le navigateur, même sans internet.",
    "footer": "Ressources pédagogiques libres : électronique, réseaux, cybersécurité, IA",
    "github_org": "invethic",
    "show_repo_links": true
  },
  "parcours": [
    {
      "id": "sin",
      "diplome": "Bac STI2D",
      "niveau": "Terminale SIN",
      "theme": "Électronique et réseaux"
    },
    {
      "id": "ciel1",
      "diplome": "BTS CIEL option ER",
      "niveau": "1re année",
      "theme": "Électronique, réseaux, numérique"
    },
    {
      "id": "ciel2",
      "diplome": "BTS CIEL option ER",
      "niveau": "2e année",
      "theme": "Conversion, CRC, filtrage, AOP, transistors, PCB, maintenance"
    },
    {
      "id": "sno",
      "diplome": "CS Services Numériques aux Organisations",
      "niveau": "Post-bac",
      "theme": "Web, données, cybersécurité, IA, mesure d'audience"
    },
    {
      "id": "ing3-ia",
      "diplome": "Cycle ingénieur",
      "niveau": "3e année",
      "theme": "Module Culture de l'IA"
    },
    {
      "id": "ing3-cyber2",
      "diplome": "Cycle ingénieur",
      "niveau": "3e année",
      "theme": "Module Cybersécurité 2"
    },
    {
      "id": "ing4-ia2",
      "diplome": "Cycle ingénieur",
      "niveau": "4e année",
      "theme": "Module Intelligence artificielle 2 : réseaux de neurones"
    },
    {
      "id": "ing4-cyber1",
      "diplome": "Cycle ingénieur",
      "niveau": "4e année",
      "theme": "Module Cybersécurité 1"
    },
    {
      "id": "ing4-elec",
      "diplome": "Cycle ingénieur",
      "niveau": "4e année",
      "theme": "Module Conception de produits électroniques"
    }
  ],
  "labs": [
    {
      "file": "undercover.html",
      "repo": "lab-undercover-prison-break",
      "titre": "Serious game : Undercover Prison Break",
      "domaine": "Serious game",
      "desc": "Gardiens, complices infiltrés et hacker : trouvez qui ment avant l'évasion. Packs de mots par discipline.",
      "parcours": [
        "sin",
        "ciel1",
        "ciel2",
        "sno",
        "ing3-ia",
        "ing3-cyber2",
        "ing4-ia2",
        "ing4-cyber1",
        "ing4-elec"
      ]
    },
    {
      "file": "carte-tresor.html",
      "repo": "lab-carte-au-tresor",
      "titre": "Serious game : la carte au trésor",
      "domaine": "Serious game",
      "desc": "Explorez l'île, résolvez un défi par lieu, assemblez le code du coffre. Défis par discipline, par équipes.",
      "parcours": [
        "sin",
        "ciel1",
        "ciel2",
        "sno",
        "ing3-ia",
        "ing3-cyber2",
        "ing4-ia2",
        "ing4-cyber1",
        "ing4-elec"
      ]
    },
    {
      "file": "conversion.html",
      "repo": "lab-numeration",
      "titre": "Numération : binaire, décimal, hexadécimal",
      "domaine": "Électronique numérique",
      "desc": "Convertisseur pas à pas, complément à deux, entraînement chronométré.",
      "parcours": [
        "sin",
        "ciel1",
        "ciel2",
        "ing4-elec"
      ]
    },
    {
      "file": "can-cna.html",
      "repo": "lab-can-cna",
      "titre": "Conversion analogique numérique (CAN / CNA)",
      "domaine": "Électronique",
      "desc": "Échantillonnage, quantification, quantum, erreur, critère de Shannon, choix d'un convertisseur.",
      "parcours": [
        "sin",
        "ciel1",
        "ciel2",
        "ing4-elec"
      ]
    },
    {
      "file": "crc.html",
      "repo": "lab-crc",
      "titre": "Détection d'erreurs : parité, somme de contrôle, CRC",
      "domaine": "Électronique numérique",
      "desc": "Division polynomiale pas à pas, injection d'erreurs, comparaison des méthodes.",
      "parcours": [
        "ciel1",
        "ciel2",
        "ing3-cyber2",
        "ing4-elec"
      ]
    },
    {
      "file": "filtres.html",
      "repo": "lab-filtrage",
      "titre": "Filtrage : filtres RC passe-bas et passe-haut",
      "domaine": "Électronique",
      "desc": "Fréquence de coupure, diagramme de Bode, réponse à un signal bruité.",
      "parcours": [
        "sin",
        "ciel2",
        "ing4-elec"
      ]
    },
    {
      "file": "aop.html",
      "repo": "lab-aop",
      "titre": "Amplificateur opérationnel",
      "domaine": "Électronique",
      "desc": "Inverseur, non inverseur, suiveur, sommateur, comparateur : gain, saturation, chronogrammes.",
      "parcours": [
        "ciel2",
        "ing4-elec"
      ]
    },
    {
      "file": "transistor.html",
      "repo": "lab-transistor",
      "titre": "Transistor bipolaire en commutation",
      "domaine": "Électronique",
      "desc": "Dimensionner la résistance de base pour piloter une LED, un relais ou un moteur.",
      "parcours": [
        "sin",
        "ciel2",
        "ing4-elec"
      ]
    },
    {
      "file": "electronique.html",
      "repo": "lab-electronique-base",
      "titre": "Bases de l'électronique",
      "domaine": "Électronique",
      "desc": "Loi d'Ohm, puissance, code couleur des résistances, résistance de LED, pont diviseur.",
      "parcours": [
        "sin",
        "ciel1",
        "ciel2",
        "ing4-elec"
      ]
    },
    {
      "file": "pcb.html",
      "repo": "lab-conception-pcb",
      "titre": "Conception de circuits imprimés (PCB)",
      "domaine": "Conception électronique",
      "desc": "Largeur de piste, isolement, coût de nomenclature, contrôle des règles de conception.",
      "parcours": [
        "ciel2",
        "ing4-elec"
      ]
    },
    {
      "file": "maintenance.html",
      "repo": "lab-maintenance-electronique",
      "titre": "Maintenance électronique : diagnostic de pannes",
      "domaine": "Électronique",
      "desc": "Multimètre virtuel sur une carte en panne : mesurer, raisonner, trouver le composant défaillant.",
      "parcours": [
        "sin",
        "ciel2",
        "ing4-elec"
      ]
    },
    {
      "file": "reseau.html",
      "repo": "lab-reseau-dns-http",
      "titre": "Réseaux : DNS, HTTP et adressage IP",
      "domaine": "Réseaux",
      "desc": "Trajet d'une requête, HTTP contre HTTPS, codes de réponse, même réseau ou pas.",
      "parcours": [
        "sin",
        "ciel1",
        "sno",
        "ing4-cyber1"
      ]
    },
    {
      "file": "pare-feu.html",
      "repo": "lab-pare-feu",
      "titre": "Pare-feu et segmentation réseau",
      "domaine": "Cybersécurité",
      "desc": "Écrire les règles d'un pare-feu entre bureautique et atelier, puis tester des paquets réels et malveillants.",
      "parcours": [
        "ciel2",
        "sno",
        "ing3-cyber2",
        "ing4-cyber1"
      ]
    },
    {
      "file": "cyber.html",
      "repo": "lab-hameconnage-rancongiciel",
      "titre": "Hameçonnage et réponse à un rançongiciel",
      "domaine": "Cybersécurité",
      "desc": "Repérer les indices dans 4 messages, puis escape game de 20 minutes.",
      "parcours": [
        "ciel1",
        "sno",
        "ing3-cyber2",
        "ing4-cyber1"
      ]
    },
    {
      "file": "crypto.html",
      "repo": "lab-cryptographie",
      "titre": "Cryptographie et mots de passe",
      "domaine": "Cybersécurité",
      "desc": "César, Vigenère, force brute, fréquences, SHA-256, sel, attaque par dictionnaire.",
      "parcours": [
        "ciel1",
        "ciel2",
        "sno",
        "ing3-cyber2",
        "ing4-cyber1"
      ]
    },
    {
      "file": "atelier-web.html",
      "repo": "lab-atelier-web",
      "titre": "Atelier Web HTML et CSS",
      "domaine": "Web",
      "desc": "Éditeur avec aperçu en direct, vue mobile et vérification automatique des consignes.",
      "parcours": [
        "sin",
        "ciel1",
        "sno"
      ]
    },
    {
      "file": "sql.html",
      "repo": "lab-sql",
      "titre": "Bases de données et SQL",
      "domaine": "Données",
      "desc": "Vraie base SQLite dans le navigateur, 8 missions dont le droit à l'effacement RGPD.",
      "parcours": [
        "sno",
        "ing3-ia"
      ]
    },
    {
      "file": "audience.html",
      "repo": "lab-mesure-audience",
      "titre": "Mesure d'audience d'un site web",
      "domaine": "Web",
      "desc": "Mini site, données envoyées, tableaux de bord avec et sans cookies.",
      "parcours": [
        "sno"
      ]
    },
    {
      "file": "knn.html",
      "repo": "lab-ia-knn",
      "titre": "IA : les k plus proches voisins",
      "domaine": "Intelligence artificielle",
      "desc": "Placez un point, choisissez k, observez voisins, distances et normalisation.",
      "parcours": [
        "sno",
        "ing3-ia",
        "ing4-ia2"
      ]
    },
    {
      "file": "neurone.html",
      "repo": "lab-reseau-de-neurones",
      "titre": "IA : réseau de neurones",
      "domaine": "Intelligence artificielle",
      "desc": "Du perceptron au réseau multicouche : entraînez, observez la frontière de décision et la courbe d'erreur.",
      "parcours": [
        "ing3-ia",
        "ing4-ia2"
      ]
    }
  ]
};
