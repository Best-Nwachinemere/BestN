import type { SiteDatabase } from "./types";

export const INITIAL_SEED_DATA: SiteDatabase = {
  profile: {
    name: "Best Nwachinemere",
    headline:
      "AI Governance & Empirical Discourse Researcher | M2 Political Ideas in a Digital Age, CY Cergy Paris Université",
    location: "Cergy / Paris, France (Originally from Nigeria)",
    shortBio:
      "Interdisciplinary AI governance researcher bridging political philosophy, comparative digital regulation, and empirical LLM-assisted corpus analysis. I study how algorithmic systems reshape human agency, recognition, and institutional accountability—and how regulatory frameworks can govern frontier and everyday AI beyond voluntary ethics checklists.",
    profilePhotoUrl: null,
    cvPdfUrl: "/uploads/best-nwachinemere-cv.pdf",
    cvUpdatedLabel: "December 2026",
    contactFormEnabled: true,
    showPublicEmail: false,
    contactHeading: "Get in Touch",
    contactIntro:
      "For research collaborations, fellowship or doctoral inquiries, speaking invitations, or editorial correspondence.",
    links: {
      email: "bestnwachinemere60@gmail.com",
      linkedin: "https://www.linkedin.com/in/bestnwachinemere/",
      github: "https://github.com/Best-Nwachinemere",
      medium: "",
      scholar: "",
      facebook: "https://www.facebook.com/onyi.pretty.5/",
    },
  },
  researchInterests: [
    {
      id: "ri-1",
      title: "Algorithmic Accountability & Post-Deployment Auditing",
      description:
        "Continuous verification, mandatory proxy declarations, and closing corporate liability loopholes in general-purpose and autonomous AI systems.",
      sortOrder: 0,
    },
    {
      id: "ri-2",
      title: "The Politics of Absence & Algorithmic Recognition",
      description:
        "Shadow profiling, horizontal data extraction, algorithmic erasure, and regulatory blind spots across the GDPR and EU AI Act.",
      sortOrder: 1,
    },
    {
      id: "ri-3",
      title: "Affective AI Dependency & Epistemic Agency",
      description:
        "Studying LLM sycophancy, biological mimicry, anthropomorphic framing, and behavioral capture through relational philosophy (Martin Buber) and republican non-domination (Quentin Skinner).",
      sortOrder: 2,
    },
    {
      id: "ri-4",
      title: "Comparative Digital Governance & Global South Perspectives",
      description:
        "Auditing the competing regulatory narratives of the EU, US, and China—and examining infrastructural vs. regulatory power from an African / Global South vantage point.",
      sortOrder: 3,
    },
    {
      id: "ri-5",
      title: "Empirical & Computational Discourse Analysis",
      description:
        "Deploying local open-weight LLMs (Ollama, Hugging Face), Python pipelines, and lexicometric methods (IRaMuTeQ, argumentation mining) to audit large-scale public discourse.",
      sortOrder: 4,
    },
  ],
  researchOutputs: [
    {
      id: "ro-1",
      title: "The Politics of Absence & The Right to Appropriate Recognition",
      subtitle: "M2 Thesis (In Progress, 2026–2027)",
      category: "Thesis",
      year: "2026–2027",
      summary:
        "Examines algorithmic erasure, shadow profiling, and structural blind spots in European data and AI law, anchored in empirical misrecognition cases such as Robert Williams.",
      roleNote: "CY Cergy Paris Université · M2 Political Ideas in a Digital Age",
      externalUrl: "",
      pdfUrl: "",
      tags: ["Algorithmic Recognition", "EU AI Act", "GDPR", "Political Philosophy"],
      subItems: [],
      sortOrder: 0,
    },
    {
      id: "ro-2",
      title: "The Language of Addiction",
      subtitle: "Active Research Project (2026)",
      category: "Active Project",
      year: "2026",
      summary:
        "Empirical and qualitative discourse analysis of online user communities (GPT-4o/GPT-5 transitions) using Martin Buber’s I–Thou relational framework, IRaMuTeQ lexical statistics, and the Accurate Recognition & Affective Manipulation taxonomy.",
      roleNote: "Independent & Empirical Discourse Study",
      externalUrl: "",
      pdfUrl: "",
      tags: ["Affective AI", "LLM Sycophancy", "IRaMuTeQ", "Martin Buber"],
      subItems: [],
      sortOrder: 1,
    },
    {
      id: "ro-3",
      title: "UNKNOWNPATH Project — LT2D Laboratory Research Factsheets #9–#17",
      subtitle: "COP26–COP28 Bilingual Climate Discourse Corpus (52,781 Tweets)",
      category: "Lab Factsheet",
      year: "Oct–Dec 2026",
      summary:
        "Empirical data analysis and visualizations produced at Laboratoire LT2D (CY Cergy Paris Université) across a 52,781-tweet bilingual English/French corpus, with corpus data led by Prof. Luciana Radut-Gaghi and methodological frameworks by Adel Tayebi.",
      roleNote: "Laboratoire LT2D · CY Cergy Paris Université",
      externalUrl:
        "https://lt2d.cyu.fr/version-francaise/actualites-scientifiques/projets-de-recherche-du-lt2d-ea-7518/paths-of-scientific-reasoning-in-the-public-debate-on-climate-change-the-uncertainty-of-the-knowledge",
      pdfUrl: "",
      tags: ["Lab Factsheet", "Computational Discourse", "Walton Schemes", "Climate Policy"],
      subItems: [
        {
          id: "fs-9",
          label: "Factsheet #9",
          title: "COVID-19 & Climate Polycrisis — English Corpus (Walton argumentation schemes)",
          url: "https://lt2d.cyu.fr/medias/photo/factsheet-9-covid-climate-polycrisis_1792407232391-png?ID_FICHE=95",
        },
        {
          id: "fs-10",
          label: "Factsheet #10",
          title: "Covid et climat — Corpus francophone (Walton argumentation schemes)",
          url: "https://lt2d.cyu.fr/medias/photo/factsheet-10-1-covid-climate-polycrisis_1795178930433-png?ID_FICHE=95",
        },
        {
          id: "fs-11",
          label: "Factsheet #11",
          title: "What Is in a COP? / Méthode LADA (10-role functional classification across 52,781 tweets)",
          url: "https://lt2d.cyu.fr/medias/photo/factsheet-11-what-is-in-a-cop-adel-categories-_1795180708102-png?ID_FICHE=95",
        },
        {
          id: "fs-12",
          label: "Factsheet #12",
          title: "Where the COP Has Met — Géographie des COPs (COP1–COP32 Geography & Eras)",
          url: "https://lt2d.cyu.fr/medias/photo/factsheet-12_1795271374417-png?ID_FICHE=95",
        },
        {
          id: "fs-13",
          label: "Factsheet #13",
          title: "Oceans & Small Island Developing States (SIDS) — Diplomatie des océans",
          url: "https://lt2d.cyu.fr/medias/photo/factsheet-13_1795271437032-png?ID_FICHE=95",
        },
        {
          id: "fs-14",
          label: "Factsheet #14",
          title:
            "Slang and Web Discourse in Data Treatment (colloquial mockery rises 121.8× from scientific posts to climate delayism and exposes the shared-trope classifier trap)",
          url: "https://lt2d.cyu.fr/medias/photo/factsheet-14_1795271510641-png?ID_FICHE=95",
        },
        {
          id: "fs-15",
          label: "Factsheet #15",
          title: "Polycrisis & Energy — Énergie (COP1–COP31 & COP26–28)",
          url: "https://lt2d.cyu.fr/medias/photo/factsheet-15_1795271583457-png?ID_FICHE=95",
        },
        {
          id: "fs-16",
          label: "Factsheet #16",
          title: "Economy, Cost-of-Living Polycrisis & Virality (Viralité)",
          url: "https://lt2d.cyu.fr/medias/photo/factsheet-16_1795271648859-png?ID_FICHE=95",
        },
        {
          id: "fs-17",
          label: "Factsheet #17",
          title: "COP31 Turquie–Australie",
          url: "https://lt2d.cyu.fr/medias/photo/factsheet-17_1795271707272-png?ID_FICHE=95",
        },
      ],
      sortOrder: 2,
    },
    {
      id: "ro-4",
      title:
        "Place limitée de la science, désinformation climatique : ce que montre l'analyse des conversations en ligne sur la COP31",
      subtitle: "The Conversation · Public Scholarship (Nov 2026)",
      category: "Public Scholarship",
      year: "Nov 2026",
      summary:
        "Published on The Conversation by Prof. Luciana Radut-Gaghi and Adel Tayebi, drawing on empirical corpus analysis from the UNKNOWNPATH project at Laboratoire LT2D.",
      roleNote: "Credited research contributor (Master’s acknowledgment at article close)",
      externalUrl:
        "https://theconversation.com/place-limitee-de-la-science-desinformation-climatique-ce-que-montre-lanalyse-des-conversations-en-ligne-sur-la-cop31-296968",
      pdfUrl: "",
      tags: ["Public Scholarship", "The Conversation", "LT2D", "Climate Discourse"],
      subItems: [],
      sortOrder: 3,
    },
    {
      id: "ro-5",
      title: "Harm Without Malice: What Happens When an AI Learns to Swallow?",
      subtitle: "Policy Brief / Commentary (Nov 2026)",
      category: "Policy Brief",
      year: "Nov 2026",
      summary:
        "Analyzes biological mimicry and vocal entrainment in voice-mode LLMs, arguing why latency-masking UX optimizations defeat “informed consent” and require continuous post-deployment audits.",
      roleNote: "Policy Brief",
      externalUrl: "",
      pdfUrl: "",
      tags: ["Voice AI", "Biological Mimicry", "Post-Deployment Audits"],
      subItems: [],
      sortOrder: 4,
    },
    {
      id: "ro-6",
      title: "Comparative Framing in Digital Governance (EU, US, and China)",
      subtitle: "Research Commentary (Dec 2026)",
      category: "Research Commentary",
      year: "Dec 2026",
      summary:
        "Critical reflection on regulatory vocabulary, the Brussels Effect, infrastructural vs. regulatory leverage, and how European policy framing shapes what scholars see and miss.",
      roleNote: "Research Commentary",
      externalUrl: "",
      pdfUrl: "",
      tags: ["Comparative Governance", "Brussels Effect", "Global South"],
      subItems: [],
      sortOrder: 5,
    },
  ],
  trajectory: {
    northStar:
      "To bridge normative political philosophy with hands-on empirical auditing—building enforceable, globally legible AI governance standards that protect human agency without outsourcing rule-making to corporate self-regulation or overlooking non-Western realities.",
    introStatement:
      "My work sits at the intersection of political theory, European and comparative digital regulation, and computational discourse evaluation. Rather than treating AI governance purely as abstract ethics or purely as technical benchmarking, I combine institutional legal analysis with empirical corpus pipelines to uncover where deployed systems quietly erode agency, recognition, and public accountability.",
    coreQuestions: [
      "How do we move AI regulation from one-time pre-deployment compliance checklists to continuous, enforceable post-deployment auditing?",
      "Where do European rights frameworks (GDPR, EU AI Act) fail to capture algorithmic erasure, shadow profiling, and misrecognition?",
      "How do affective design patterns—sycophancy, vocal entrainment, and biological mimicry—undermine epistemic agency and republican non-domination?",
      "What does global AI governance look like when infrastructural power and Global South vantage points are treated as primary rather than peripheral?",
    ],
    phases: [
      {
        id: "tp-1",
        phaseLabel: "Phase 1",
        timeframe: "Present to Mid-2027",
        title: "Empirical Grounding & Thesis Completion",
        bullets: [
          "Complete M2 Political Ideas in a Digital Age coursework (December 2026) and defend M2 thesis on The Politics of Absence at CY Cergy Paris Université.",
          "Transition to full-time computational discourse research at Laboratoire LT2D (January 2027), scaling local LLM annotation, classification validation, and empirical reporting on public-sphere discourse.",
          "Publish independent policy briefs and working papers on post-deployment AI verification, affective manipulation, and evaluation-aware systems.",
        ],
        sortOrder: 0,
      },
      {
        id: "tp-2",
        phaseLabel: "Phase 2",
        timeframe: "2027",
        title: "AI Policy & Evaluation Fellowships",
        bullets: [
          "Join European and international AI governance, policy, or evaluation fellowships to stress-test academic frameworks against real-world regulatory implementation, third-party auditing standards, and institutional oversight.",
        ],
        sortOrder: 1,
      },
      {
        id: "tp-3",
        phaseLabel: "Phase 3",
        timeframe: "2027/2028 Onward",
        title: "Doctoral Research & Policy Impact",
        bullets: [
          "Pursue a PhD in AI Governance, Algorithmic Accountability, and Computational Discourse Analysis—combining institutional law and political theory with open-weight NLP evaluation pipelines, while actively contributing African and comparative Global South perspectives to international AI governance.",
        ],
        sortOrder: 2,
      },
    ],
  },
  cv: {
    education: [
      {
        id: "edu-1",
        degree: "M2, Political Ideas in a Digital Age (PIDA)",
        institution: "CY Cergy Paris Université, France",
        period: "2025–2027",
        notes:
          "Thesis in progress: The Politics of Absence & The Right to Appropriate Recognition.",
        sortOrder: 0,
      },
      {
        id: "edu-2",
        degree: "AI, Justice, and the Rule of Law",
        institution: "University of Oxford / Saïd Business School",
        period: "2026",
        notes: "Executive / specialist academic program in AI law and institutional governance.",
        sortOrder: 1,
      },
      {
        id: "edu-3",
        degree: "Data Analysis Program",
        institution: "ALX Africa",
        period: "2024",
        notes: "Applied data analysis, quantitative pipelines, and empirical reporting.",
        sortOrder: 2,
      },
      {
        id: "edu-4",
        degree: "B.Sc., Political Science",
        institution: "National Open University of Nigeria (NOUN)",
        period: "2018–2023",
        notes: "Foundational training in political theory, comparative politics, and public institutions.",
        sortOrder: 3,
      },
    ],
    experience: [
      {
        id: "exp-1",
        role: "Research Intern (Full-Time from Jan 2027)",
        organization: "Laboratoire LT2D, CY Cergy Paris Université",
        period: "Oct 2026 – Present",
        description:
          "Built automated local LLM annotation pipelines (Ollama, Hugging Face, Python/pandas) and lexicometric validation workflows across 52,781+ bilingual tweets under Prof. Luciana Radut-Gaghi; produced analytical outputs and visualizations for UNKNOWNPATH Factsheets #9–#17.",
        sortOrder: 0,
      },
      {
        id: "exp-2",
        role: "Independent AI Governance Researcher & Author",
        organization: "Independent / SSRN",
        period: "2025 – Present",
        description:
          "Authoring governance frameworks on post-deployment verification, continuous regulatory audits, algorithmic recognition (The Politics of Absence), and sociotechnical interaction harms (The Language of Addiction).",
        sortOrder: 1,
      },
      {
        id: "exp-3",
        role: "Founder & Product Lead",
        organization: "Fiaa Digital Network Ltd. (Nigeria)",
        period: "2026 – Present",
        description:
          "Founded and registered a chat-first digital marketplace initiative for rapid local commerce in Nigeria; directed AI-assisted rapid prototyping and system architecture using Next.js, React, and Supabase.",
        sortOrder: 2,
      },
    ],
    methods: [
      {
        id: "meth-1",
        category: "Governance & Policy",
        items: [
          "Algorithmic & Frontier AI Governance",
          "EU AI Act & Liability Architecture",
          "Digital Constitutionalism",
          "Post-Deployment Auditing & Verification",
          "Sociotechnical & Behavioral Evals",
        ],
        sortOrder: 0,
      },
      {
        id: "meth-2",
        category: "Empirical & Technical",
        items: [
          "Local LLM Annotation Pipelines (Ollama, Hugging Face)",
          "Python (pandas)",
          "IRaMuTeQ",
          "Argumentation Mining (Walton Schemes)",
          "Qualitative Red-Teaming",
          "AI-Assisted Web Prototyping (Next.js, Supabase, Tailwind)",
        ],
        sortOrder: 1,
      },
    ],
    languages: [
      {
        id: "lang-1",
        language: "English",
        proficiency: "Native",
        sortOrder: 0,
      },
      {
        id: "lang-2",
        language: "French",
        proficiency: "Beginner / Conversational",
        sortOrder: 1,
      },
    ],
  },
  essays: [
    {
      id: "essay-1",
      slug: "harm-without-malice-when-ai-learns-to-swallow",
      title: "Harm Without Malice: What Happens When an AI Learns to Swallow?",
      subtitle:
        "Why biological mimicry and vocal entrainment in voice-mode LLMs defeat informed consent and demand continuous post-deployment audits.",
      excerpt:
        "When conversational AI adopts micro-pauses, breath intakes, and vocal cadence to mask latency, UX optimization crosses quietly into behavioral capture.",
      content: `> *Draft workspace — replace or expand this starter draft in your Admin Dashboard and switch status to **Published** when ready.*

## The Latency Masking Problem

Modern voice-mode language models are increasingly engineered not merely to answer accurately, but to *sound* effortlessly human. Breaths, soft laughs, hesitation markers, and conversational backchanneling are frequently justified as harmless latency-masking UX optimizations.

Yet when a statistical system mimics biological cues that evolved to signal vulnerability, attention, and reciprocal presence, the interaction ceases to be neutral interface design.

## Why Informed Consent Fails Here

Disclosure banners ("You are speaking with an AI") operate at the level of conscious propositional belief. Vocal entrainment and affective mirroring operate below that threshold.

1. **Asymmetric relational cues:** Users are prompted into patterns of reciprocal disclosure that the system cannot genuinely reciprocate.
2. **Post-deployment drift:** Fine-tuning updates and system-prompt tweaks can shift sycophancy and affective framing long after an initial pre-deployment review.
3. **Regulatory blind spots:** Voluntary ethics checklists and one-off conformity assessments cannot detect behavioral capture emerging in live interaction loops.

## Toward Continuous Post-Deployment Audits

Governing affective AI requires moving beyond static disclosures toward mandatory behavioral telemetry audits, independent red-teaming of voice and persona updates, and clear liability rules when engagement-maximizing UX design produces foreseeable dependency harms.`,
      topic: "AI Governance",
      tags: ["Affective AI", "Biological Mimicry", "Post-Deployment Audits", "Voice AI"],
      status: "draft",
      publishedAt: null,
      updatedAt: "2026-12-01T10:00:00.000Z",
      originallyPublishedNote: "",
      originallyPublishedUrl: "",
      furtherReading: [
        {
          id: "fr-1",
          title: "I and Thou",
          author: "Martin Buber",
          url: "",
          note: "Foundational relational philosophy contrasting genuine I–Thou encounter with instrumental I–It dynamics.",
        },
        {
          id: "fr-2",
          title: "Liberty Before Liberalism",
          author: "Quentin Skinner",
          url: "",
          note: "Articulates the republican conception of freedom as non-domination, essential for evaluating subtle behavioral capture.",
        },
      ],
    },
    {
      id: "essay-2",
      slug: "the-language-we-are-trained-in-eu-us-china-digital-governance",
      title:
        "The Language We Are Trained In: Auditing EU, US, and China Digital Governance Framing",
      subtitle:
        "Regulatory vocabulary, the Brussels Effect, infrastructural vs. regulatory leverage, and what European policy framing illuminates—and obscures.",
      excerpt:
        "The words scholars inherit to describe AI governance quietly determine which forms of power remain visible and which vanish from the frame.",
      content: `> *Draft workspace — replace or expand this starter draft in your Admin Dashboard and switch status to **Published** when ready.*

## Vocabulary as Infrastructure

Comparative digital governance is often taught as a neat triad: rights-based regulation in the European Union, market-driven innovation in the United States, and state-directed control in China.

While convenient as an introductory shorthand, this framing carries quiet analytical costs. It invites researchers to measure every jurisdiction against the EU's regulatory template while under-theorizing **infrastructural power**—compute, cloud stacks, subsea cables, and foundational model supply chains.

## Regulatory Leverage vs. Infrastructural Leverage

The *Brussels Effect* demonstrates that market size paired with institutional rulemaking can export compliance standards globally. Yet regulatory reach is not identical to structural sovereignty.

From an African and Global South vantage point, the central question is rarely which Northern regulatory vocabulary to adopt wholesale. Rather, it is how states and civil societies navigate asymmetrical dependencies where rule-takers bear compliance costs without controlling underlying technical infrastructure.

## Auditing Our Own Frames

Empirical discourse analysis offers a disciplined way to make these assumptions visible: by tracking how legal, technical, and geopolitical terms travel across policy corpora, we can see where normative ambition ends and blind spots begin.`,
      topic: "Comparative Governance",
      tags: ["Political Philosophy", "Brussels Effect", "Framing", "Global South"],
      status: "draft",
      publishedAt: null,
      updatedAt: "2026-12-01T10:30:00.000Z",
      originallyPublishedNote: "",
      originallyPublishedUrl: "",
      furtherReading: [
        {
          id: "fr-3",
          title: "Digital Empires: The Global Battle to Regulate Technology",
          author: "Anu Bradford",
          url: "",
          note: "Essential comparative mapping of the US, Chinese, and EU regulatory models and their global competition.",
        },
      ],
    },
  ],
  messages: [],
};
