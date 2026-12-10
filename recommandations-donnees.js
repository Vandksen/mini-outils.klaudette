/* Recommandations — paquets de cartes de recommandation (recommandations.html).

   Un paquet = un thème (Rémunération, puis d'autres). Pour en ajouter un : un objet de plus
   dans RECO_PAQUETS, de la même forme. Pour ajouter une carte : un objet de plus dans « cartes ».

   Une carte :
     cle       identifiant court, unique dans le site ;
     titre     titre du recto ; sous : ligne sous le titre ;
     icone     nom d'une icône de commun.js (TRACES), ou « trace » : tracé SVG Phosphor (grille 256) ;
     accroche  phrase du recto ;
     mots      mots-clés de la recherche, sans accents (en plus des textes de la carte) ;
     mail      { titre : titre du bloc dans le mail,
                 accroche : première phrase du bloc,
                 conclusion : phrase de fin du bloc (facultative) } ;
     rubriques liste de { titre, court, detail?, liste?, apres? } :
                 court  : texte du verso et du mail « Court » ;
                 detail : texte du mail « Détaillé » (à défaut : court) ;
                 liste  : puces sous le texte détaillé ; apres : phrase après ces puces.

   Source : Notion de Simon, Le Fil d'Ariane / Rémunération (pages Chèques-vacances 2026, Cesu,
   Prévoyance). Montants de 2026 : à revoir chaque année. */
window.RECO_PAQUETS = [
  {
    cle: "remuneration",
    nom: "Rémunération",
    maj: "Plafonds 2026",
    cartes: [
      {
        cle: "cheques-vacances",
        titre: "Chèques-vacances",
        sous: "Dirigeant / TNS",
        // Phosphor Suitcase Simple, graisse Fill.
        trace: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM176,200H80V72h96Z",
        mots: "cheques vacances ancv loisirs voyage tourisme tns exoneration csg crds",
        accroche: "Jusqu'à 540 € par an pour les loisirs et les vacances, presque sans prélèvements.",
        mail: {
          titre: "Chèques-vacances (dirigeant / TNS)",
          accroche: "Vous n'avez pas encore profité des chèques-vacances, une opportunité fiscalement avantageuse pour les dirigeants."
        },
        rubriques: [
          { titre: "Intérêt", court: "Optimiser votre rémunération avec un avantage fiscal et social, en finançant vos loisirs et vos vacances." },
          { titre: "Plafond indicatif", court: "Jusqu'à 540 € en 2026 (500 € en 2025)." },
          { titre: "Fiscalité", court: "Minimale : pour 540 € de chèques-vacances, environ 52 € de CSG-CRDS.",
            detail: "Minimale : les chèques-vacances sont exonérés d'impôt sur le revenu et de la plupart des cotisations sociales. Pour 540 € de chèques-vacances, vous ne payez qu'environ 52 € de CSG-CRDS." },
          { titre: "Flexibilité", court: "Valables pour de nombreuses activités de loisirs et de tourisme." },
          { titre: "Mise en œuvre", court: "Commande sur cheque-vacances.com, dans la limite du plafond.",
            detail: "La commande se fait en ligne :",
            liste: [
              "se rendre sur le site cheque-vacances.com ;",
              "créer ou ouvrir l'espace de commande ;",
              "choisir le montant à commander, dans la limite du plafond ;",
              "commander et conserver le récapitulatif de commande (preuve de paiement, facture ou attestation)."
            ] }
        ]
      },
      {
        cle: "cesu",
        titre: "Cesu préfinancé",
        sous: "Services à la personne",
        icone: "maison",
        mots: "cesu prefinance services a la personne menage jardinage bricolage garde enfants soutien scolaire credit impot 50 7db 7dr",
        accroche: "Jusqu'à 2 591 € par an sans charges ni impôt, et 50 % de crédit d'impôt sur le reste.",
        mail: {
          titre: "Cesu préfinancé",
          accroche: "Vous n'avez pas encore profité du Cesu préfinancé, une opportunité fiscalement avantageuse pour les dirigeants."
        },
        rubriques: [
          { titre: "Aide exonérée", court: "Versée par l'entreprise, déductible de son résultat ; pour vous, ni cotisations ni impôt jusqu'à 2 591 € par an.",
            detail: "L'aide versée par l'entreprise sous forme de Cesu préfinancé est déductible de son résultat. Pour vous, elle n'est soumise ni aux cotisations sociales ni à l'impôt sur le revenu, dans la limite de 2 591 € par an et par bénéficiaire depuis le 1er janvier 2026 (2 540 € en 2025). Son montant ne peut pas dépasser le coût réel des services rendus." },
          { titre: "Crédit d'impôt", court: "50 % de ce qui reste à votre charge, dans la limite de 12 000 € par an et par foyer, majorée selon le foyer.",
            detail: "Les sommes versées pour des services à la personne ouvrent droit à un crédit d'impôt de 50 % des dépenses réellement supportées, dans la limite de 12 000 € par an et par foyer fiscal. Ce plafond est majoré de 1 500 € par enfant à charge (750 € en résidence alternée) et par membre du foyer de plus de 65 ans, sans dépasser 15 000 €. Il est porté à 20 000 € si un membre du foyer détient une carte d'invalidité à 80 % ou plus. Le crédit d'impôt se déduit de votre impôt et vous est restitué s'il lui est supérieur." },
          { titre: "Pas de cumul", court: "Le Cesu reçu se déclare en case 7DR et se déduit des dépenses de la case 7DB.",
            detail: "Le crédit d'impôt ne porte que sur ce qui reste à votre charge : le Cesu préfinancé reçu se déclare en case 7DR et se déduit des dépenses déclarées en case 7DB." },
          { titre: "Services éligibles", court: "Ménage, jardinage, bricolage, garde d'enfants de plus de 3 ans, soutien scolaire, repas, courses…",
            detail: "Les Cesu sont utilisables pour les services suivants :",
            liste: [
              "entretien de la maison et travaux ménagers ;",
              "petits travaux de jardinage ;",
              "travaux de petit bricolage ;",
              "garde d'enfants de plus de 3 ans à domicile ;",
              "soutien scolaire ou cours à domicile ;",
              "soins d'esthétique à domicile pour les personnes dépendantes ;",
              "préparation de repas à domicile ;",
              "livraison de repas à domicile ;",
              "livraison de courses à domicile ;",
              "collecte et livraison à domicile de linge repassé ;",
              "assistance administrative à domicile ;",
              "accompagnement des enfants de plus de 3 ans dans leurs déplacements."
            ] },
          { titre: "Attention", court: "En présence de salariés, les Cesu bénéficient à l'ensemble des salariés, selon les mêmes règles d'attribution." },
          { titre: "En savoir plus", court: "cesu.urssaf.fr",
            detail: "https://www.cesu.urssaf.fr/info/accueil/cesu-prefinance.html" }
        ]
      },
      {
        cle: "prevoyance",
        titre: "Prévoyance du dirigeant",
        sous: "Arrêt, invalidité, décès",
        icone: "securite",
        mots: "prevoyance arret de travail maladie accident invalidite deces capital rente assurance madelin protection foyer",
        accroche: "Maintenir votre revenu et protéger votre foyer en cas de coup dur.",
        mail: {
          titre: "Prévoyance individuelle du dirigeant : sécuriser votre revenu en cas de coup dur",
          accroche: "Votre niveau de protection personnelle en cas d'arrêt de travail, d'invalidité ou de décès mérite une attention particulière. En tant qu'indépendant ou dirigeant, les régimes obligatoires offrent souvent une couverture limitée, avec des délais de carence et des prestations plafonnées.",
          conclusion: "Revenez vers nous avant toute mise en place : nous pourrons cartographier votre protection actuelle et définir un niveau de garanties cohérent avec vos revenus, vos charges et votre situation familiale."
        },
        rubriques: [
          { titre: "Objectif", court: "Maintenir un revenu et protéger votre foyer si un accident ou une maladie vous empêche de travailler." },
          { titre: "Les trois risques", court: "Arrêt de travail, invalidité, décès.",
            liste: [
              "arrêt de travail : les indemnités du régime obligatoire sont souvent insuffisantes face aux charges personnelles et aux dépenses courantes ;",
              "invalidité : le risque principal est la durée, avec une perte durable de capacité de gains ;",
              "décès : éviter la fragilisation financière du foyer, voire de l'entreprise, par le versement d'un capital ou d'une rente."
            ] },
          { titre: "Fiscalité", court: "Selon le statut, certaines cotisations sont déductibles, sous conditions ; la sécurisation passe avant.",
            detail: "Selon votre statut, certaines cotisations peuvent être déductibles, dans des limites et sous conditions. L'intérêt principal reste la sécurisation : l'optimisation fiscale ne vient qu'en second." },
          { titre: "Pourquoi pour un dirigeant", court: "Votre revenu dépend de votre capacité à travailler ; les charges, elles, continuent.",
            liste: [
              "vos revenus dépendent de votre capacité à travailler : un accident peut interrompre brutalement l'activité ;",
              "les charges, elles, continuent : loyer, crédits, dépenses familiales, scolarité ;",
              "la trésorerie de l'entreprise n'a pas vocation à remplacer durablement un revenu personnel, et elle peut être déjà mobilisée pour l'exploitation."
            ] },
          { titre: "Le diagnostic avant la solution", court: "Revenu à protéger, prestations existantes, charges fixes, scénarios, personnes à charge.",
            detail: "Avant de choisir un contrat, le bon réflexe est d'établir une vue d'ensemble :",
            liste: [
              "quel revenu net faut-il protéger ?",
              "quelles prestations sont déjà prévues par vos régimes obligatoires ?",
              "quelles charges fixes sont incontournables, personnelles et, si besoin, liées à l'entreprise ?",
              "quels scénarios couvrir : 30 jours d'arrêt, 6 mois, 2 ans, invalidité, décès ?",
              "qui dépend financièrement de vous ?"
            ],
            apres: "Cette approche évite d'être sous-couvert, ou au contraire de payer une couverture mal calibrée." }
        ]
      }
    ]
  }
];
