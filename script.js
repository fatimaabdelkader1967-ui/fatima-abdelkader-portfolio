// =============================================
// FATIMA ABDELKADER — PORTFOLIO
// Bilingual FR / EN
// =============================================

// ---- TRANSLATIONS ----
const translations = {
  fr: {
    // Nav
    nav_about:   "Profil",
    nav_exp:     "Expérience",
    nav_skills:  "Compétences",
    nav_edu:     "Formation",
    nav_contact: "Contact",

    // Hero
    hero_tag:   "Global Executive",
    hero_title: "Director, Global Customer Service<br/>CX Transformation · IA & Stratégie Omnicanal",
    stat1: "ans d'expérience",
    stat2: "marques gérées",
    stat3: "OTIF amélioré",
    stat4: "précision commandes",
    cta_contact: "Me contacter",
    cta_exp:     "Voir mon parcours",

    // About
    about_label: "À propos",
    about_title: "Profil Exécutif",
    about_p1: "Cadre dirigeante internationale avec <strong>30+ ans d'expérience</strong> dans la transformation du service client en levier de croissance stratégique pour des marques premium <strong>B2B et B2C</strong>.",
    about_p2: "Experte en conception de service omnicanal, optimisation Order-to-Cash et transformation digitale à grande échelle — avec un historique constant de déploiements CRM, ERP, portails B2B et automatisation qui réduisent les coûts, accélèrent les cycles et élèvent l'expérience client.",
    about_p3: "Je complète actuellement un programme de <strong>consultante IA</strong> (Studeria) pour renforcer ma capacité d'intégration stratégique de l'IA et mes compétences no-code. J'inspire des équipes multicultureles hautes performances et pilote l'alignement transversal autour d'une culture résolument orientée client.",
    lang_fr: "Français — Natif",
    lang_en: "Anglais — C2",
    lang_it: "Italien — C2",
    lang_es: "Espagnol — B2",
    card1_title: "Leadership",
    card1_text:  "Management d'équipes jusqu'à 30 personnes, multiculturelles et multilingues",
    card2_title: "IA & Automation",
    card2_text:  "Déploiement de chatbots, voice AI et workflows no-code dans des environnements CS",
    card3_title: "Data & KPI",
    card3_text:  "Dashboards BI 360°, OKR stratégiques, pilotage par la donnée au niveau board",
    card4_title: "International",
    card4_text:  "EMEA, EEMEA, global — expérience dans 6 pays et de multiples marchés B2B/B2C",

    // Experience
    exp_label: "Parcours",
    exp_title: "Expérience Professionnelle",
    badge_latest: "Dernier poste",

    job1_date:  "Jan 2024 — Juil 2025",
    job1_title: "Director, Global Customer Service & Sales Operations",
    job1_loc:   "France & Europe",
    job1_b1:    "Conception et pilotage d'une fonction CS mondiale unifiée sur <strong>6 marques premium</strong>, 20+ collaborateurs",
    job1_b2:    "Intégration IA et automatisation no-code : chatbot, voice automation, process automation",
    job1_b3:    "Déploiement d'un modèle omnicanal et portail B2B Elastic Suite",
    job1_b4:    "Dashboards BI 360° combinant KPIs opérationnels et métriques CLV",
    job1_b5:    "Collaboration transverse avec Commercial & Marketing",
    job1_r2:    "Couverture commandes +25%",
    job1_r3:    "Créances en retard -35%",

    job2_date:  "Sep 2020 — Jan 2024",
    job2_title: "Director, B2B & B2C Customer Operations — EEMEA",
    job2_loc:   "Sophia Antipolis, France",
    job2_b1:    "Création from scratch d'une équipe de <strong>15 personnes</strong> B2B & B2C (EEMEA + Europe Ouest)",
    job2_b2:    "Transformation digitale : plateforme B2B, CRM, workflows crédit et litiges",
    job2_b3:    "Lead OTC pour implémentation ERP — continuité opérationnelle assurée",
    job2_b4:    "Gouvernance BPO/3PL et création d'un écosystème de dashboards décisionnels",
    job2_r1:    "Précision 98%",
    job2_r3:    "Commandes non traitées -30%",
    job2_r4:    "Coûts -10%",

    job3_date:  "Mar 2018 — Août 2020",
    job3_title: "Director, Customer Service — EMEA B2B",
    job3_loc:   "Londres, Royaume-Uni",
    job3_b1:    "Restructuration et management d'une équipe de <strong>30 personnes</strong> (satisfaction interne 90%)",
    job3_b2:    "Comptes clés stratégiques : <strong>Amazon, Zalando, Sports Direct, Decathlon, ECI</strong>",
    job3_b3:    "Stratégie satisfaction client : rétention +20%, litiges -20%",
    job3_b4:    "Coaching, mentoring et programme de reconnaissance des performances",

    job4_date:  "Avr 2008 — Avr 2016",
    job4_title: "Director, Customer Service EMEA — Multi-Marques B2B & B2C",
    job4_loc:   "Suisse",
    job4_b1:    "Management de <strong>30 personnes</strong> sur 3 marques premium EMEA (wholesale + e-commerce)",
    job4_b2:    "Satisfaction client +15%, productivité équipe +25% via KPI tracking",
    job4_b3:    "30+ concessions ECI déployées en 12 mois avec toutes les transactions EDI requises",
    job4_b4:    "Implémentation CRM + programme retours produits (-20% litiges)",

    job5_date:  "Oct 2006 — Avr 2008",
    job5_title: "EMEA Customer Relationship Coordinator",
    job5_loc:   "Suisse",
    job5_b1:    "Gestion de portefeuille B2B international dans le secteur dentaire",
    job5_b2:    "Revenus +20% via account management proactif",
    job5_b3:    "Taux de litige -30% grâce à la gestion des réclamations",

    job6_date:     "1993 — 2006",
    job6_title:    "Export Sales, Opérations & Traduction",
    job6_company2: "Traductrice indépendante",
    job6_loc:      "Italie",
    job6_b1:       "9 ans en ventes export internationales, logistique, relation client",
    job6_b2:       "Lead ISO 9001 — marchés européens",
    job6_b3:       "Traduction technique multilingue FR / EN / IT",

    // Skills
    skills_label:      "Expertise",
    skills_title:      "Compétences",
    skills_core_title: "Compétences clés",
    skills_tech_title: "Stack technologique",
    sk1: "Stratégie CS Globale", sk2: "Transformation CX", sk3: "Architecture Omnicanal",
    sk4: "IA & Automatisation", sk5: "Order-to-Cash", sk6: "Stratégie BPO",
    sk7: "Gestion CLV", sk8: "Conduite du changement", sk9: "Cadres KPI / OKR",
    sk10: "Pilotage par la donnée", sk11: "CX Marques Premium", sk12: "Collaboration transverse",
    tech_auto:  "IA & Automation",
    tech_other: "Autres",
    accounts_title: "Comptes clés gérés",

    // Education
    edu_label:   "Académique",
    edu_title:   "Formation & Certifications",
    edu1_title:  "Master — Langues Étrangères appliquées au Commerce International",
    edu1_sub:    "Anglais · Italien",
    edu2_title:  "Baccalauréat A5",
    edu2_sub:    "Anglais · Italien · Espagnol",
    edu3_year:   "En cours — 2026",
    edu3_title:  "Programme AI Consultant",
    edu3_sub:    "Stratégie IA · Intégration business · No-code",
    edu3_badge:  "Certification en cours",
    edu4_year:   "Complété",
    edu4_title:  "No-Code & Automation",
    edu4_sub:    "Workflows automatisés · Optimisation CS · Productivité équipes",

    // Brands
    brands_label: "Portfolio",
    brands_title: "Marques accompagnées",

    // Contact
    contact_label: "Contact",
    contact_title: "Travaillons ensemble",
    contact_intro: "Disponible pour des missions de direction, conseil en transformation CX, stratégie IA ou accompagnement d'équipes service client.",
    cv_label:      "Curriculum Vitæ",
    cv_download:   "Télécharger le PDF",

    // Footer
    footer_copy: "© 2026 Fatima Abdelkader · Global Customer Service Director",
  },

  en: {
    // Nav
    nav_about:   "Profile",
    nav_exp:     "Experience",
    nav_skills:  "Skills",
    nav_edu:     "Education",
    nav_contact: "Contact",

    // Hero
    hero_tag:   "Global Executive",
    hero_title: "Director, Global Customer Service<br/>CX Transformation · AI & Omnichannel Strategy",
    stat1: "years of experience",
    stat2: "brands led",
    stat3: "OTIF improvement",
    stat4: "order accuracy",
    cta_contact: "Get in touch",
    cta_exp:     "View my career",

    // About
    about_label: "About",
    about_title: "Executive Profile",
    about_p1: "Senior global executive with <strong>30+ years</strong> turning customer service into a strategic growth engine for premium <strong>B2B and B2C</strong> brands.",
    about_p2: "Expert in omnichannel service design, Order-to-Cash optimisation, and large-scale digital transformation — with a consistent track record of deploying CRM, ERP, B2B portals, and automation that cut costs, accelerate cycle times, and elevate customer experience.",
    about_p3: "Currently completing an <strong>AI Consultant programme</strong> (Studeria) to sharpen strategic AI integration and no-code capability. Inspires high-performance multicultural teams and drives cross-functional alignment around a customer-obsessed culture.",
    lang_fr: "French — Native",
    lang_en: "English — C2",
    lang_it: "Italian — C2",
    lang_es: "Spanish — B2",
    card1_title: "Leadership",
    card1_text:  "Managing teams of up to 30 people, multicultural and multilingual",
    card2_title: "AI & Automation",
    card2_text:  "Deploying chatbots, voice AI and no-code workflows in CS environments",
    card3_title: "Data & KPI",
    card3_text:  "360° BI dashboards, strategic OKRs, board-level data-driven decision making",
    card4_title: "International",
    card4_text:  "EMEA, EEMEA, global — experience across 6+ countries and multiple B2B/B2C markets",

    // Experience
    exp_label: "Career",
    exp_title: "Professional Experience",
    badge_latest: "Most recent",

    job1_date:  "Jan 2024 — Jul 2025",
    job1_title: "Director, Global Customer Service & Sales Operations",
    job1_loc:   "France & Europe",
    job1_b1:    "Architected and led a unified global CS function across <strong>6 premium brands</strong>, managing 20+ team members",
    job1_b2:    "AI integration and no-code automation: chatbot, voice automation, process automation",
    job1_b3:    "Omnichannel service model and B2B portal (Elastic Suite) deployment",
    job1_b4:    "360° BI dashboards combining operational KPIs with CLV-oriented strategic metrics",
    job1_b5:    "Cross-functional collaboration with Commercial and Marketing teams",
    job1_r2:    "Order coverage +25%",
    job1_r3:    "Overdue receivables -35%",

    job2_date:  "Sep 2020 — Jan 2024",
    job2_title: "Director, B2B & B2C Customer Operations — EEMEA",
    job2_loc:   "Sophia Antipolis, France",
    job2_b1:    "Built from scratch a new <strong>15-person</strong> B2B & B2C CS team (EEMEA + Western Europe)",
    job2_b2:    "Digital transformation: B2B platform, CRM, credit control and dispute resolution workflows",
    job2_b3:    "OTC stream lead for ERP implementation — operational continuity maintained",
    job2_b4:    "BPO/3PL governance and dashboard ecosystem creation for data-driven decisions",
    job2_r1:    "Order accuracy 98%",
    job2_r3:    "Unfulfilled orders -30%",
    job2_r4:    "Operational costs -10%",

    job3_date:  "Mar 2018 — Aug 2020",
    job3_title: "Director, Customer Service — EMEA B2B",
    job3_loc:   "London, United Kingdom",
    job3_b1:    "Restructured and led a team of <strong>30 people</strong>, achieving 90% internal satisfaction rate",
    job3_b2:    "Strategic key accounts: <strong>Amazon, Zalando, Sports Direct, Decathlon, ECI</strong>",
    job3_b3:    "Customer satisfaction strategy: retention +20%, disputes -20%",
    job3_b4:    "Coaching, mentoring and team performance recognition programme",

    job4_date:  "Apr 2008 — Apr 2016",
    job4_title: "Director, Customer Service EMEA — Multi-Brand B2B & B2C",
    job4_loc:   "Switzerland",
    job4_b1:    "Led CS department across <strong>3 premium brands</strong> in EMEA — wholesale and e-commerce, team of 30",
    job4_b2:    "Customer satisfaction +15%, team productivity +25% via KPI tracking",
    job4_b3:    "30+ ECI concessions deployed within 12 months including all EDI transactions",
    job4_b4:    "CRM implementation + product returns programme (-20% disputes)",

    job5_date:  "Oct 2006 — Apr 2008",
    job5_title: "EMEA Customer Relationship Coordinator",
    job5_loc:   "Switzerland",
    job5_b1:    "International B2B client portfolio management in the dental sector",
    job5_b2:    "Revenue +20% through proactive account management",
    job5_b3:    "Dispute rate -30% through proactive complaint management",

    job6_date:     "1993 — 2006",
    job6_title:    "Export Sales, Operations & Translation",
    job6_company2: "Freelance Translator",
    job6_loc:      "Italy",
    job6_b1:       "9 years in international export sales, logistics, and client relationship management",
    job6_b2:       "ISO 9001 stream lead — European markets",
    job6_b3:       "Multilingual technical translation FR / EN / IT",

    // Skills
    skills_label:      "Expertise",
    skills_title:      "Skills",
    skills_core_title: "Core Competencies",
    skills_tech_title: "Technology Stack",
    sk1: "Global CS Strategy", sk2: "CX Transformation", sk3: "Omnichannel Architecture",
    sk4: "AI & Automation Integration", sk5: "Order-to-Cash", sk6: "BPO Strategy",
    sk7: "CLV Management", sk8: "Change Management", sk9: "KPI / OKR Frameworks",
    sk10: "Data-Driven Leadership", sk11: "Premium Brand CX", sk12: "Cross-Functional Collaboration",
    tech_auto:  "AI & Automation",
    tech_other: "Other",
    accounts_title: "Key Accounts Managed",

    // Education
    edu_label:   "Academic",
    edu_title:   "Education & Certifications",
    edu1_title:  "Master's Degree — Foreign Languages Applied to International Commerce",
    edu1_sub:    "English · Italian",
    edu2_title:  "French Baccalauréat A5",
    edu2_sub:    "English · Italian · Spanish",
    edu3_year:   "In progress — 2026",
    edu3_title:  "AI Consultant Programme",
    edu3_sub:    "AI Strategy · Business Integration · No-code",
    edu3_badge:  "Certification in progress",
    edu4_year:   "Completed",
    edu4_title:  "No-Code & Automation",
    edu4_sub:    "Automated workflows · CS optimisation · Team productivity",

    // Brands
    brands_label: "Portfolio",
    brands_title: "Brands I've Led",

    // Contact
    contact_label: "Contact",
    contact_title: "Let's work together",
    contact_intro: "Available for executive roles, CX transformation consulting, AI strategy advisory or customer service team leadership.",
    cv_label:      "Curriculum Vitæ",
    cv_download:   "Download PDF",

    // Footer
    footer_copy: "© 2026 Fatima Abdelkader · Global Customer Service Director",
  }
};

// ---- APPLY LANGUAGE ----
let currentLang = localStorage.getItem('fa_lang') || 'fr';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('fa_lang', lang);
  document.documentElement.lang = lang;
  const t = translations[lang];

  // Plain text
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // Inner HTML (for bold etc.)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Toggle active button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

// ---- LANG BUTTONS ----
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
});

// Init on load
applyLang(currentLang);


// ---- NAVBAR ----
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('nav-mobile');

window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 50
    ? 'rgba(13,13,13,0.98)'
    : 'rgba(13,13,13,0.92)';
});

hamburger.addEventListener('click', () => navMobile.classList.toggle('open'));
navMobile.querySelectorAll('a').forEach(l => l.addEventListener('click', () => navMobile.classList.remove('open')));

// Active nav on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
  navLinks.forEach(l => {
    l.style.color = l.getAttribute('href') === `#${current}` ? '#C9A84C' : '';
  });
});

// ---- TIMELINE ANIMATION ----
const timelineItems = document.querySelectorAll('.timeline-item');
const tlObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
    }
  });
}, { threshold: 0.1 });
timelineItems.forEach(item => tlObserver.observe(item));

// ---- REVEAL ANIMATION ----
const revealEls = document.querySelectorAll('.about-card, .skill-group, .edu-card, .brand-item, .account, .contact-item');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '0';
      entry.target.style.transform = 'translateY(15px)';
      setTimeout(() => {
        entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, 80);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// ---- CURSOR GLOW ----
const cursor = document.createElement('div');
cursor.style.cssText = `position:fixed;width:300px;height:300px;background:radial-gradient(circle,rgba(201,168,76,0.04) 0%,transparent 70%);pointer-events:none;transform:translate(-50%,-50%);z-index:0;`;
document.body.appendChild(cursor);
document.addEventListener('mousemove', e => { cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px'; });
