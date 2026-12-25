import type { Content } from "./types";

export const fr: Content = {
  lang: "fr",
  ogLocale: "fr_FR",
  routes: {
    home: "/",
    services: "/services",
    work: "/realisations",
    projects: "/projets",
    about: "/a-propos",
    contact: "/contact",
  },
  meta: {
    home: {
      title: "MBTG Lab : sites internet, automatisation et logiciels sur mesure",
      description:
        "MBTG Lab crée des sites internet, des assistants WhatsApp et des logiciels sur mesure pour les entreprises. Parlez-nous de votre projet et recevez un devis.",
    },
    services: {
      title: "Services",
      description:
        "Création de sites internet, automatisations et IA, logiciels sur mesure : les trois offres de MBTG Lab, avec des exemples concrets.",
    },
    work: {
      title: "Réalisations",
      description: "Les projets livrés par MBTG Lab : FABI Conciergerie, 2TF Groupe et le logiciel Voltaura.",
    },
    projects: {
      title: "Nos projets",
      description:
        "Les projets internes de MBTG Group : Recharge Express, location de batteries portables, et Neurafrik, média francophone sur l’IA.",
    },
    about: {
      title: "À propos",
      description: "MBTG Group, le rôle de MBTG Lab, notre vision et notre méthode de travail.",
    },
    contact: {
      title: "Contact",
      description: "Demandez un devis ou un rendez-vous à MBTG Lab pour votre site, votre automatisation ou votre logiciel.",
    },
  },
  nav: [
    { page: "services", label: "Services" },
    { page: "work", label: "Réalisations" },
    { page: "projects", label: "Nos projets" },
    { page: "about", label: "À propos" },
  ],
  ui: {
    skip: "Aller au contenu",
    menu: "Menu",
    close: "Fermer",
    mainNav: "Navigation principale",
    home: "Accueil",
    discuss: "Discuter de votre projet",
    imagePending: "Visuel à venir",
    visit: "Voir le site",
    newTab: "nouvel onglet",
    delivered: "Ce que nous avons livré",
    whatsapp: "Écrire sur WhatsApp",
    whatsappPending: "WhatsApp : numéro à renseigner",
    whatsappMessage: "Bonjour MBTG Lab, je souhaite discuter d’un projet.",
    footer: "Le pôle de développement technologique de MBTG Group.",
    notFound: {
      title: "Cette page n’existe pas",
      text: "L’adresse a peut-être changé. Vous pouvez repartir de l’accueil.",
      back: "Revenir à l’accueil",
    },
  },
  home: {
    title: "Des solutions numériques pour faire avancer votre entreprise",
    intro:
      "MBTG Lab conçoit des sites internet, des automatisations et des logiciels adaptés à votre façon de travailler. Vous décrivez le besoin, nous construisons l’outil.",
    primary: "Découvrir nos services",
    services: {
      title: "Trois façons de vous aider",
      intro: "Commencez par ce qui vous fait perdre le plus de temps ou de clients aujourd’hui.",
      more: "Voir le détail des services",
    },
    work: {
      title: "Projets livrés",
      intro: "Deux sites et un logiciel, conçus pour des clients au Sénégal et au Canada.",
      more: "Voir les réalisations",
    },
    projects: {
      title: "Nous développons aussi nos propres projets",
      intro: "Ils sont encore en construction. Nous y appliquons les mêmes méthodes que pour nos clients.",
      more: "Découvrir nos projets",
    },
  },
  closing: {
    title: "Parlez-nous de votre projet",
    text: "Quelques lignes suffisent pour commencer. Chaque devis est établi selon votre besoin.",
  },
  services: {
    title: "Services",
    intro: "Trois offres, à prendre séparément ou à combiner. Nous partons toujours de votre activité, jamais d’un modèle tout fait.",
    items: [
      {
        id: "sites",
        title: "Création de sites internet",
        summary: "Un site clair et rapide, qui présente votre activité et amène des demandes.",
        detail:
          "Nous concevons des sites faciles à consulter sur téléphone, simples à mettre à jour et pensés pour être trouvés sur les moteurs de recherche.",
        examples: [
          { title: "Site vitrine", text: "Présenter vos services et recevoir des demandes de devis." },
          { title: "Catalogue", text: "Classer vos produits et permettre de se renseigner en un geste." },
          { title: "Réservation", text: "Afficher vos disponibilités et recevoir les demandes en ligne." },
          { title: "E-commerce", text: "Vendre, encaisser et suivre les commandes." },
        ],
        cta: "Parler de votre site",
      },
      {
        id: "automatisation",
        title: "Automatisations et IA",
        summary: "Des réponses plus rapides à vos clients, et moins de tâches répétitives pour votre équipe.",
        detail:
          "Nous relions les outils que vous utilisez déjà et confions les étapes répétitives à un assistant. Votre équipe garde la main sur ce qui compte.",
        examples: [
          { title: "Assistant WhatsApp", text: "Répondre aux questions courantes et transmettre le reste à une personne." },
          { title: "Demandes clients", text: "Rassembler les messages au même endroit et n’en oublier aucun." },
          { title: "Relances", text: "Envoyer un rappel pour un devis ou un rendez-vous sans y penser." },
          { title: "Documents", text: "Remplir devis, comptes rendus et tableaux à partir de vos données." },
        ],
        cta: "Parler de votre automatisation",
      },
      {
        id: "logiciels",
        title: "Logiciels sur mesure",
        summary: "Un outil qui suit votre organisation, quand les tableurs ne suffisent plus.",
        detail:
          "Nous développons des applications métier autour de vos étapes réelles : qui saisit, qui valide, qui consulte. L’outil évolue ensuite avec votre activité.",
        examples: [
          { title: "CRM", text: "Suivre chaque client, du premier contact à la facture." },
          { title: "Tableau de bord", text: "Voir l’état de votre activité sans consolider de fichiers." },
          { title: "Outil de gestion", text: "Gérer stocks, équipes, interventions ou locations." },
          { title: "Application métier", text: "Traiter un besoin propre à votre secteur." },
        ],
        cta: "Parler de votre logiciel",
      },
    ],
  },
  work: {
    title: "Réalisations",
    intro: "Des projets livrés à des clients. Nous ne présentons que ce que nous avons réellement développé.",
    items: [
      {
        slug: "fabi-conciergerie",
        name: "FABI Conciergerie",
        kind: "Site de réservation, Dakar",
        summary:
          "FABI propose des appartements en location courte durée à Dakar et accompagne leurs propriétaires. Le site s’adresse à ces deux publics.",
        delivered: [
          "Catalogue des appartements avec fiches détaillées",
          "Demande de réservation en ligne",
          "Espace d’information pour les propriétaires",
          "Contact direct par WhatsApp",
        ],
        image: { src: "/images/realisations/fabi-conciergerie.webp", alt: "Page d’accueil du site FABI Conciergerie", width: 1920, height: 1080 },
        url: null,
      },
      {
        slug: "2tf-groupe",
        name: "2TF Groupe",
        kind: "Site vitrine et catalogue, Sénégal",
        summary:
          "2TF Groupe fournit et pose des revêtements de sols et de murs, et distribue les peintures Procolor. Le site réunit ces deux activités.",
        delivered: [
          "Présentation des solutions de sols et de murs",
          "Catalogue des peintures Procolor",
          "Galerie de chantiers",
          "Demande de devis",
        ],
        image: { src: "/images/realisations/2tf-groupe.webp", alt: "Page d’accueil du site 2TF Groupe", width: 1920, height: 1080 },
        url: "https://www.2tfgroupe.com",
      },
      {
        slug: "voltaura",
        name: "Voltaura",
        kind: "Logiciel de gestion, Canada",
        summary:
          "Voltaura loue des batteries portables en libre-service. Nous avons développé le parcours de location pour ses clients et le logiciel qui pilote l’activité.",
        delivered: [
          "Parcours de location et de paiement sur téléphone, en français et en anglais",
          "Suivi des locations, des paiements et des retours",
          "Gestion et carte des stations",
          "Tableau de bord pour l’exploitant",
        ],
        image: { src: "/images/realisations/voltaura.webp", alt: "Parcours de location Voltaura sur téléphone, en français et en anglais", width: 1920, height: 1080 },
        url: null,
      },
    ],
  },
  projects: {
    title: "Nos projets",
    cta: "En discuter avec nous",
    intro: "Ces projets appartiennent à MBTG Group. Ils sont en cours de développement et ne figurent donc pas parmi nos réalisations.",
    items: [
      {
        slug: "recharge-express",
        name: "Recharge Express",
        status: "En préparation",
        summary: "La location de batteries portables en libre-service, dans les restaurants, cafés et lieux qui accueillent du public.",
        detail: [
          "Le client scanne un QR code, paie depuis son téléphone, prend une batterie, puis la rapporte.",
          "MBTG Lab conçoit l’environnement logiciel : location, paiements et suivi des retours. Le service n’est pas encore lancé.",
        ],
        image: { src: "/images/projets/recharge-express.webp", alt: "Borne de comptoir à huit batteries portables", width: 1600, height: 1200 },
      },
      {
        slug: "neurafrik",
        name: "Neurafrik",
        status: "En développement",
        summary: "Notre média francophone consacré à l’intelligence artificielle, à la technologie et à l’innovation.",
        detail: [
          "Neurafrik explique simplement les outils numériques et l’actualité technologique aux étudiants, aux entrepreneurs et aux professionnels.",
          "Le projet a commencé par des vidéos éducatives sur TikTok et continue de se construire.",
        ],
        image: null,
      },
    ],
  },
  about: {
    title: "À propos",
    intro: "Nous rendons les nouvelles technologies utiles aux entreprises, concrètement.",
    group: {
      title: "MBTG Group",
      text: [
        "MBTG Group est un groupe entrepreneurial sénégalais. Il développe des solutions digitales pour ses clients et lance ses propres projets technologiques et médiatiques.",
      ],
    },
    lab: {
      title: "Le rôle de MBTG Lab",
      text: [
        "MBTG Lab est le pôle technologique du groupe. C’est ici que les sites, les automatisations et les logiciels sont conçus et développés, pour nos clients comme pour nos projets internes.",
      ],
    },
    vision: {
      title: "Notre vision",
      text: [
        "Développer des solutions adaptées aux réalités africaines et soutenir la transformation digitale des organisations, au Sénégal d’abord, puis au-delà.",
      ],
    },
    method: {
      title: "Comment nous travaillons",
      steps: [
        { title: "Comprendre", text: "Un premier échange pour cerner votre activité, vos contraintes et le résultat attendu." },
        { title: "Proposer", text: "Une solution décrite simplement, avec un périmètre clair et un devis adapté." },
        { title: "Construire", text: "Un développement par étapes. Vous voyez l’avancement et validez au fur et à mesure." },
        { title: "Accompagner", text: "Mise en ligne, prise en main par votre équipe, puis corrections et évolutions." },
      ],
    },
  },
  contact: {
    title: "Discutons de votre projet",
    intro: "Décrivez votre besoin en quelques lignes. Nous reviendrons vers vous pour préciser le projet et préparer un devis.",
    direct: "Vous préférez nous écrire directement ?",
    form: {
      goal: { label: "Vous souhaitez", options: ["Un devis", "Un rendez-vous"] },
      name: "Nom",
      company: "Entreprise",
      email: "E-mail",
      phone: "Téléphone ou WhatsApp",
      type: {
        label: "Type de projet",
        placeholder: "Choisir",
        options: [
          { value: "sites", label: "Site internet" },
          { value: "automatisation", label: "Automatisation ou IA" },
          { value: "logiciels", label: "Logiciel sur mesure" },
          { value: "autre", label: "Autre, ou à définir ensemble" },
        ],
      },
      message: "Votre besoin",
      messageHint: "Votre activité, ce que vous voulez améliorer, vos délais éventuels.",
      optional: "facultatif",
      privacy: "Ces informations servent uniquement à répondre à votre demande.",
      submit: "Envoyer la demande",
      sending: "Envoi en cours…",
      success: {
        title: "Votre demande est envoyée",
        text: "Merci. Nous vous répondrons à l’adresse indiquée.",
        again: "Envoyer une autre demande",
      },
      failure: "L’envoi n’a pas abouti. Votre texte est conservé : réessayez, ou envoyez-le autrement.",
      sendByEmail: "Envoyer par e-mail",
      sendByWhatsapp: "Envoyer par WhatsApp",
      errors: {
        name: "Indiquez votre nom.",
        email: "Indiquez une adresse e-mail valide.",
        type: "Choisissez un type de projet.",
        message: "Décrivez votre besoin en quelques mots.",
      },
    },
  },
  demo: {
    caption: "Exemple illustratif",
    chat: {
      title: "WhatsApp",
      client: "Bonjour, avez-vous une table pour six samedi soir ?",
      bot: "Bonjour ! Oui, à 19 h 30 ou à 21 h. Quel horaire préférez-vous ?",
      reply: "21 h, au nom de Diop.",
      confirm: "C’est noté. L’équipe vous confirme la réservation.",
    },
    request: {
      title: "Nouvelle demande",
      rows: [
        ["Client", "Diop"],
        ["Demande", "Table pour six"],
        ["Créneau", "Samedi, 21 h"],
      ],
      status: "À confirmer",
    },
    site: {
      brand: "Maison Teranga",
      nav: ["Chambres", "Séjour", "Accès"],
      title: "Une maison calme, près de la mer",
      text: "Choisissez vos dates, nous confirmons votre séjour.",
      fields: [
        ["Arrivée", "Vendredi"],
        ["Départ", "Dimanche"],
      ],
      button: "Demander une réservation",
    },
    app: {
      title: "Interventions",
      tabs: ["Aujourd’hui", "Semaine", "Clients"],
      head: ["Client", "Tâche", "État"],
      rows: [
        ["Résidence A", "Entretien", "Terminé"],
        ["Boutique B", "Installation", "En cours"],
        ["Bureau C", "Devis", "À valider"],
        ["Atelier D", "Dépannage", "Planifié"],
      ],
    },
  },
};
