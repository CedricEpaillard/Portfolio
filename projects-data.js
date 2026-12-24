// ============================================================================
// DONNÉES DU PORTFOLIO — CÉDRIC EPAILLARD (RÉALISATIONS RÉELLES)
// ============================================================================

window.PORTFOLIO_PROJECTS = [
  {
    id: "delafosse-2026",
    num: "01",
    category: "communication",
    categoryLabel: "Communication & PAO",
    title: "Campagne Municipale Michaël Delafosse",
    year: "Jan. – Mars 2026",
    role: "Infographiste & Relations Presse",
    summary:
      "Mise en page complète de dossiers de presse thématiques (Projets Urbains, Jeunesse & Culture, Sport & Culture) et production rapide de visuels sociaux sous charte exigeante.",
    highlights: [
      "Conception et maquettage de 3 dossiers de presse complets (10 à 22 pages chacun) sous InDesign et Affinity Publisher.",
      "Intégration de cartes de mobilité (tramway/bustram), perspectives architecturales et portraits HD pour diffusion presse.",
      "Production en flux tendu de visuels et carrousels Instagram strictement conformes à la charte de campagne."
    ],
    tools: ["InDesign", "Affinity Publisher", "Photoshop", "Illustrator"],
    deliverables: ["3 dossiers de presse (10–22 p.)", "Visuels & carrousels Instagram", "Charte campagne en flux tendu"],
    coverImage: "assets/renders/delafosse_urbain_p1.jpg",
    gallery: [
      { src: "assets/renders/delafosse_urbain_p1.jpg", caption: "Dossier de presse — Projets Urbains & Mobilité (22 pages)" },
      { src: "assets/renders/delafosse_urbain_p3.jpg", caption: "Sommaire et hiérarchie typographique" },
      { src: "assets/renders/delafosse_urbain_p4.jpg", caption: "Page éditoriale — Prendre soin de Montpellier" },
      { src: "assets/renders/delafosse_jeunesse_p1.jpg", caption: "Dossier de presse — Jeunesse & Culture" },
      { src: "assets/renders/delafosse_sport_p1.jpg", caption: "Dossier de presse — Sport & Culture" }
    ]
  },
  {
    id: "opera-montpellier",
    num: "02",
    category: "communication",
    categoryLabel: "Communication & Projets",
    title: "Opéra Orchestre national Montpellier",
    year: "2023 – 2025 (2 ans)",
    role: "Assistant Communication & Projets Internes",
    summary:
      "Intranet conçu de zéro pour 416 salariés, campagnes Brevo (35 000 contacts, >40 % d'ouverture), newsletters internes et déclinaisons print/affiches de saison.",
    highlights: [
      "Co-construction complète de l'intranet interne (architecture, contenus, validation, déploiement) pour 416 salariés et intermittents.",
      "Pilotage de newsletters hebdomadaires sur 35 000 contacts (>40 % d'ouverture) et reporting KPIs sous Brevo.",
      "Réalisation de supports print & affiches (La Bohème, L'Opéra aux Étudiants, Chèque Cadeau, affiches A3/60×80) et 10 newsletters internes.",
      "Coordination logistique d'un food court étudiant réunissant 7 partenaires avec un budget zéro."
    ],
    tools: ["Brevo", "InDesign", "Photoshop", "Illustrator", "SharePoint / Intranet"],
    deliverables: ["Intranet 416 salariés", "35 000 contacts · > 40 % ouv.", "10 newsletters & print A3/A6"],
    coverImage: "assets/renders/opera_bohemes_p1.jpg",
    gallery: [
      { src: "assets/renders/opera_bohemes_p1.jpg", caption: "Déclinaison affiche — La Bohème (Opéra Berlioz)" },
      { src: "assets/renders/opera_flyer_p1.jpg", caption: "Flyer A6 — L'Opéra aux Étudiants (Opéra Comédie)" },
      { src: "assets/renders/opera_juin_p1.jpg", caption: "Programme A3 — Programmation Juin" },
      { src: "assets/renders/opera_cheque_p1.jpg", caption: "Support BAT — Chèque Cadeau 2023-2024" }
    ]
  },
  {
    id: "compilot-ia",
    num: "03",
    category: "web",
    categoryLabel: "Produit Web & IA Métier",
    title: "ComPilot — Copilote IA d'Audit & Livrables Com",
    year: "2026",
    role: "Conception Produit, Développement Full Stack React/TypeScript & IA Multimodale",
    summary:
      "Application web déployée sur Netlify qui audite visuellement et méthodologiquement les bilans et plans de communication PDF, génère les tableaux de collecte/budget Excel et édite de nouvelles slides 16:9 exportables en PowerPoint (.pptx) ou PDF fusionné.",
    highlights: [
      "Audit multimodal page par page : analyse simultanée du fond méthodologique (KPIs, plan média, budget N+1) et des défauts visuels (chevauchements, hiérarchie) via fonctions serverless background Netlify (15 min) et stockage Netlify Blobs.",
      "Interface synchronisée côte-à-côte : synthèse exécutive, 3 priorités n° 1 cliquables, plan de collecte « Quoi demander à qui » avec rédaction de mail en 1 clic et chat IA contextuel.",
      "Éditeur WYSIWYG de slides 16:9 : détection automatique de la couleur dominante du PDF, rédaction assistée applicable en 1 clic et choix précis de la position d'insertion dans le rail de miniatures.",
      "Triple export natif 100 % côté client : slides éditables PowerPoint (.pptx via pptxgenjs avec vrais tableaux natifs), PDF complet fusionné (.pdf via pdf-lib) et classeur Excel 4 onglets (.xlsx)."
    ],
    tools: ["React", "TypeScript", "Vite", "Netlify Functions", "IA Multimodale", "pptxgenjs / pdf-lib / ExcelJS"],
    deliverables: ["Audit PDF multimodal", "Éditeur slides 16:9 + .pptx / .pdf", "Export Excel 4 onglets"],
    coverImage: "assets/compilot_demo_workspace.png",
    gallery: [
      { src: "assets/compilot_demo_workspace.png", caption: "Vue synchronisée — Audit multimodal page par page, détection de défaut visuel et rail de miniatures (jeu de données fictif)" },
      { src: "assets/compilot_demo_synthese.png", caption: "Synthèse exécutive — 3 priorités n° 1, plan de collecte « Quoi demander à qui » et exports natifs (.pptx / .pdf / .xlsx)" },
      { src: "assets/compilot_demo_slide_export.png", caption: "Rendu 16:9 d'une slide générée — Charte auto-détectée (#1c4c5c) et tableau natif exporté en PowerPoint et PDF fusionné" }
    ],
    links: [
      { label: "Tester la démo interactive (0 €)", url: "https://compilot-com.netlify.app/?demo=1", primary: true }
    ]
  },
  {
    id: "backrooms-magazine",
    num: "04",
    category: "edition",
    categoryLabel: "Édition & PAO",
    title: "Les Backrooms — Magazine Éditorial",
    year: "2024",
    role: "Direction Artistique, Typographie & Mise en page (12 pages)",
    summary:
      "Magazine expérimental complet : couverture sombre et symbolique, sommaire en plan architectural labyrinthique, jeux typographiques autour des visuels et doubles pages immersives.",
    highlights: [
      "Conception de 12 pages sous InDesign et Photoshop : couverture, sommaire cartographique, dossiers (Level 0, L'Escalier Eschérien, Level 588, Smilers, Entité 1000, Level β).",
      "Typographie expressive : titres verticaux/horizontaux croisés, textes en perspective, habillage au contour des images et texte en spirale.",
      "Publication numérique interactive diffusée sur Calaméo."
    ],
    tools: ["InDesign", "Photoshop", "Illustrator"],
    deliverables: ["Magazine 12 pages", "Direction artistique complète", "Édition interactive Calaméo"],
    coverImage: "assets/renders/backrooms_p1.jpg",
    gallery: [
      { src: "assets/renders/backrooms_p1.jpg", caption: "Couverture « Les Backrooms »" },
      { src: "assets/renders/backrooms_p2.jpg", caption: "Sommaire en plan architectural labyrinthique" },
      { src: "assets/renders/backrooms_p4.jpg", caption: "Double page — Level 0" },
      { src: "assets/renders/backrooms_p6.jpg", caption: "L'Escalier Eschérien — Typographie sculpturale" },
      { src: "assets/renders/backrooms_p7.jpg", caption: "Level 588 — Direction chromatique pastel" },
      { src: "assets/renders/backrooms_p10.jpg", caption: "Entité 1000 — Trame et détourage typographique" }
    ],
    externalUrl: "https://www.calameo.com/read/00761721382a6f4dbdc6d",
    externalLabel: "Lire le magazine sur Calaméo",
    calameoCode: "00761721382a6f4dbdc6d"
  },
  {
    id: "archico-pompidou",
    num: "05",
    category: "edition",
    categoryLabel: "Édition & Signalétique",
    title: "Archi&Co N°12 & Exposition Matisse (Pompidou)",
    year: "2024 – 2025",
    role: "Conception Éditoriale, PAO & Signalétique d'Exposition",
    summary:
      "Création d'un magazine d'architecture et de design de 29 pages (Philippe Starck, Philippe Nigro, Dimore Studio) et planches vectorielles de signalétique pour l'exposition Matisse.",
    highlights: [
      "Magazine Archi&Co N°12 (29 pages sous InDesign) : grille éditoriale luxe, doubles pages grand format et dossiers designers.",
      "Signalétique vectorielle sous Illustrator (Centre Pompidou — Exposition Matisse 1941–1954) autour de silhouettes découpées minimalistes.",
      "Préparation complète des gabarits maîtres et des exports imprimeur."
    ],
    tools: ["InDesign", "Illustrator", "Photoshop"],
    deliverables: ["Magazine 29 pages", "Signalétique vectorielle d'expo", "Gabarits & exports print"],
    coverImage: "assets/renders/archico_mag_p1.jpg",
    gallery: [
      { src: "assets/renders/archico_mag_p1.jpg", caption: "Couverture Archi&Co N°12 — Janvier 2025 (Philippe Starck)" },
      { src: "assets/renders/archico_mag_p3.jpg", caption: "Double page intérieure — Architecture & Design" },
      { src: "assets/renders/archico_cedric_p1.jpg", caption: "Dossier éditorial complémentaire" },
      { src: "assets/renders/pompidou_sig_p1.jpg", caption: "Signalétique Pompidou — Exposition Matisse (planche 1)" },
      { src: "assets/renders/pompidou_sig_p2.jpg", caption: "Signalétique Pompidou — Exposition Matisse (planche 2)" }
    ]
  },
  {
    id: "mosaique-creations",
    num: "06",
    category: "edition",
    categoryLabel: "Studio, Mockups & Concours",
    title: "Agence Mosaïque, Campagnes & Concours Créa",
    year: "2024 – 2025",
    role: "Directeur Artistique, Mockups, Social Media & Vidéo",
    summary:
      "Identité complète de l'agence Mosaïque, campagnes d'affichage abribus et packaging (Liberté Auditive, Vinaria, BLOC Friends) et prix de création en temps limité (6h/10h de la Créa).",
    highlights: [
      "10h de la Créa — « Liberté auditive » : identité complète, fiche produit technique, persona et affiche abribus.",
      "6h de la Créa — Affiche illustrée « 40e anniversaire Comédie du Livre de Montpellier ».",
      "Campagnes abribus « Vinaria » et packaging « BLOC Friends » présentés en mockups photoréalistes.",
      "Création complète de l'agence Mosaïque : logo vectoriel, charte, visuels réseaux sociaux et 2 vidéos montées."
    ],
    tools: ["Photoshop", "Illustrator", "Premiere Pro", "After Effects"],
    deliverables: ["Affichages abribus & packaging", "Concours 10h & 6h de la Créa", "2 vidéos montées"],
    coverImage: "assets/10h_crea_mockup.jpg",
    gallery: [
      { src: "assets/10h_crea_mockup.jpg", caption: "10h de la Créa — Campagne abribus « Liberté auditive »" },
      { src: "assets/bus_stop_mockup.jpg", caption: "Campagne abribus — « Vinaria »" },
      { src: "assets/mailer_box_mockup.jpg", caption: "Packaging & identité — « BLOC Friends »" },
      { src: "assets/renders/6h_crea_p1.jpg", caption: "6h de la Créa — 40e anniversaire Comédie du Livre" },
      { src: "assets/renders/mosaique_port_p1.jpg", caption: "Agence Mosaïque — Identité & dossier portfolio" },
      { src: "assets/moodboard_ama_mia.png", caption: "Moodboard & direction artistique — Ama Mia" }
    ]
  },
  {
    id: "agent-cedric",
    num: "07",
    category: "web",
    categoryLabel: "Web, Python & Automatisation IA",
    title: "AgentCedric & Modèle IA Entraîné (Colab / Qwen)",
    year: "2025 – 2026",
    role: "Product Ops, Développement Python & Veille Emploi, Audit Web et Candidatures Automatisées",
    summary:
      "Application complète de recherche d'emploi salariée (Product Ops / Python / IA / Playwright) : veille multi-sources d'offres CDI/CDD, audit web & réseaux sociaux d'entreprises cibles, adaptation de dossiers et CV PDF A4 sur mesure et suivi Gmail/entretiens, couplée à l'entraînement sur Colab d'un modèle Qwen2.5-Coder-14B spécialisé.",
    highlights: [
      "Bénéfice métier (AgentCedric) : veille d'offres salariées (CDI/CDD local & Full Remote), repérage d'organisations via l'API INSEE, audit multi-pages de présence web/sociale, génération de dossiers et CV PDF A4 via Playwright et suivi de candidatures & entretiens.",
      "Distillation & RL (Google Colab A100) : entraînement GRPO sur 1 000 questions/étapes guidé par un modèle tuteur (27B/32B) pour spécialiser un Qwen2.5-Coder-14B (raisonnement compressé [LATENT], appel d'outils [SKILL], bilingue FR/EN).",
      "Benchmarks vérifiés EvalPlus (HumanEval Pass@1 : 86,59 %, HumanEval+ Pass@1 : 82,32 %), quantification GGUF Q4_K_M pour Ollama et publication publique sur Hugging Face.",
      "Ecceite (Google Colab) : pipeline éditorial automatisé reliant Google Sheets, Google Custom Search API et Gemini."
    ],
    tools: ["Python", "Streamlit", "Playwright", "Google Colab A100", "Ollama / GGUF", "Gemini / Groq"],
    deliverables: ["Veille Emploi & Audit Web", "Modèle 14B (86,59 % HumanEval)", "Interface Streamlit + PDF A4"],
    coverImage: "assets/schema_qwen_distillation.png",
    gallery: [
      { src: "assets/schema_qwen_distillation.png", caption: "Architecture d'entraînement GRPO : Tuteur 27B/32B -> 1 000 questions -> Qwen2.5-Coder-14B (86,59 % HumanEval)" },
      { src: "assets/schema_agentcedric_pipeline.png", caption: "Pipeline applicatif AgentCedric (INSEE + Audit Web + PDF A4) & Ecceite Colab" },
      { src: "assets/agentcedric_ui_capture.png", caption: "Interface réelle AgentCedric sous Streamlit (Tableau de bord automatisé)" }
    ],
    links: [
      { label: "Modèle Hugging Face (Qwen 14B)", url: "https://huggingface.co/otoroute/Qwen2.5-Coder-14B-Latent-Skill-Multilingual", primary: true },
      { label: "Code Portfolio sur GitHub", url: "https://github.com/CedricEpaillard/Portfolio", primary: false }
    ]
  },
  {
    id: "go-easy-ux",
    num: "08",
    category: "web",
    categoryLabel: "UX/UI, E-commerce & CRM",
    title: "UI Mobile, Go Easy & Conseil Web / CRM",
    year: "2019 – 2024",
    role: "Designer UI, Assistant E-commerce & Ancien consultant Web/CRM (activité clôturée)",
    summary:
      "Conception complète d'application mobile (maquettes d'écrans UX/UI et parcours utilisateur), refonte e-commerce SEO/Figma chez Go Easy et déploiement de sites vitrines & outils CRM.",
    highlights: [
      "Application mobile complète (« Votez. Simplement / L'espace des possibles ») : maquettage des écrans iOS/Android, système de composants, boutons et parcours sondage.",
      "Refonte e-commerce chez Go Easy : ergonomie UX, lisibilité produit, référencement naturel SEO, maquettes Figma et packagings.",
      "Création de sites web responsive from scratch (HTML/CSS/WordPress) et structuration CRM pour des PME (2019–2020, activité clôturée)."
    ],
    tools: ["Figma", "WordPress", "HTML / CSS", "CRM & SEO"],
    deliverables: ["Maquettes écrans App Mobile", "Refonte e-commerce & SEO", "Sites responsive & CRM"],
    coverImage: "assets/renders/app_ux_screens_1.jpg",
    gallery: [
      { src: "assets/renders/app_ux_screens_1.jpg", caption: "Écrans mobiles — Sondage en cours, résultats et création" },
      { src: "assets/renders/app_ux_screens_2.jpg", caption: "Architecture d'écrans et gabarits mobile (1 / 2 / 3)" },
      { src: "assets/renders/app_ux_buttons.jpg", caption: "Design System mobile — Boutons et barre de navigation" },
      { src: "assets/renders/app_ux_p1.jpg", caption: "Présentation concept — Votez. Simplement" }
    ]
  }
];

// Galerie Atelier : Magazine interactif + Vraies vidéos MP4 + Mockups
window.PORTFOLIO_MEDIA = [
  {
    id: "video-mosaique-rs",
    type: "video",
    category: "video",
    title: "Montage Social Media — Agence Mosaïque",
    caption: "Format court dynamique rythmé pour les réseaux sociaux (Premiere Pro & After Effects).",
    src: "assets/video_rs_mosaique_web.mp4",
    poster: "assets/video_rs_mosaique_poster.jpg"
  },
  {
    id: "video-pub-maya",
    type: "video",
    category: "video",
    title: "Spot Publicitaire — Projet Maya",
    caption: "Réalisation vidéo complète : tournage, étalonnage et montage publicitaire.",
    src: "assets/video_pub_maya_web.mp4",
    poster: "assets/video_pub_maya_poster.jpg"
  },
  {
    id: "calameo-preview",
    type: "calameo",
    category: "edition",
    title: "Feuilleter « Les Backrooms » (12 pages)",
    caption: "Magazine expérimental complet : typographie architecturale, noir & blanc brutaliste et pages immersives.",
    url: "https://www.calameo.com/read/00761721382a6f4dbdc6d",
    calameoCode: "00761721382a6f4dbdc6d",
    posterImg: "assets/renders/backrooms_p1.jpg"
  },
  {
    id: "showcase-abribus-orillon",
    type: "image",
    category: "edition",
    title: "Abribus 10h de la Créa — Liberté auditive",
    caption: "Conception, accroche et mise en situation abribus réalisée en 10 heures chrono.",
    src: "assets/10h_crea_mockup.jpg"
  },
  {
    id: "showcase-vinaria",
    type: "image",
    category: "edition",
    title: "Campagne Affichage — Vinaria",
    caption: "Création publicitaire grand format et intégration mockup urbain.",
    src: "assets/bus_stop_mockup.jpg"
  }
];
