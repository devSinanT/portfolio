/* =========================================================
   Sprachumschaltung DE / EN

   1) UI-Texte: Elemente mit data-i18n="schluessel" (siehe UI).
   2) Inhalte: Jeder Text der Seite, der in TEXT steht, wird
      automatisch übersetzt – egal ob er im HTML auf Deutsch
      oder Englisch steht. Auch alt- und aria-label-Attribute.
   Neuer Inhalt: einfach ein Paar { de: '…', en: '…' } in TEXT
   ergänzen. Der Text muss exakt dem im HTML entsprechen.
   ========================================================= */
window.I18N = (function () {
  const UI = {
    'nav.projects':   { de: 'Projekte', en: 'Projects' },
    'nav.motivation': { de: 'Motivation', en: 'Motivation' },
    'nav.experience': { de: 'Erfahrung', en: 'Experience' },
    'nav.highlights': { de: 'Highlights', en: 'Highlights' },
    'nav.interests':  { de: 'Interessen', en: 'Interests' },
    'nav.profile':    { de: 'Überblick', en: 'Overview' },
    'nav.contact':    { de: 'Kontakt', en: 'Contact' },
    'sec.profile':    { de: 'Auf einen Blick', en: 'At a Glance' },
    'nav.menu':       { de: 'Menü', en: 'Menu' },
    'nav.close':      { de: 'Schließen', en: 'Close' },
    'cta.cv':         { de: 'Lebenslauf', en: 'Download CV' },
    'cta.cvLong':     { de: 'Lebenslauf herunterladen', en: 'Download CV' },
    'cta.email':      { de: 'E-Mail', en: 'Email' },
    'cta.emailMe':    { de: 'Schreib mir', en: 'Email me' },
    'email.copied':   { de: 'E-Mail kopiert', en: 'Email copied' },
    'nm.explore':     { de: 'Infrastruktur erkunden', en: 'Explore the Infrastructure' },
  };

  const TEXT = [
    /* ---------- Bedienelemente (aria-label) ---------- */
    { de: 'Menü', en: 'Menu' },

    /* ---------- Hero ---------- */
    { de: 'IT-Security-Enthusiast', en: 'IT Security Enthusiast' },
    { de: 'Werkstudent', en: 'Working Student' },
    { de: 'Bachelorstudent', en: 'Bachelor Student' },
    { de: 'Snowboardlehrer', en: 'Snowboard Instructor' },
    { de: 'Entdecker', en: 'Explorer' },
    { de: 'Systemdenker', en: 'Systems Thinker' },
    { de: 'B. Sc. Wirtschaftsinformatik', en: 'B.Sc. Business Informatics' },

    /* ---------- Statement ---------- */
    { de: 'Ein neugieriger Kopf, der entdeckt, was die Welt zu bieten hat.', en: 'Just a curious mind exploring what the world has to offer.' },
    { de: 'Vielseitige Interessen, große Ambitionen und keine Absicht, stehen zu bleiben.', en: 'Many interests, big ambitions, and no intention of standing still.' },

    /* ---------- Projekt 1: Homelab ---------- */
    { de: 'Persönliches Cybersecurity Homelab', en: 'Personal Cybersecurity Homelab' },
    { de: 'Eigenprojekt', en: 'Personal Project' },
    { de: 'IT-Infrastruktur', en: 'IT Infrastructure' },
    { de: 'In Entwicklung · seit Sep. 2026', en: 'In Development · since Sep. 2026' },
    { de: 'Aufbau und Betrieb einer virtualisierten IT-Infrastruktur zur praktischen Vertiefung meiner Kenntnisse in Cybersecurity, Netzwerktechnik und Systemadministration. Die Umgebung umfasst virtuelle Systeme und containerisierte Dienste.',
      en: 'Building and operating a virtualized IT infrastructure to deepen my practical knowledge of cybersecurity, networking and system administration. The environment comprises virtual systems and containerized services.' },
    { de: 'Konzeption, Implementierung & Betrieb', en: 'Design, Implementation & Operations' },
    { de: 'Architekturprinzipien', en: 'Architectural Principles' },
    { de: 'Die Konzeption der Infrastruktur orientiert sich an etablierten Prinzipien für einen sicheren, modularen und kontrollierbaren IT-Betrieb.',
      en: 'The infrastructure design follows established principles for secure, modular and manageable IT operations.' },

    /* ---------- Projekt 2: EasyCart ---------- */
    { de: 'EasyCart – smarter Einkaufsplaner', en: 'EasyCart – smart shopping planner' },
    { de: 'Teamprojekt', en: 'Team project' },
    { de: 'Full-Stack Web-App', en: 'Full-stack web app' },
    { de: 'Abgeschlossen · Feb. 2025', en: 'Completed · Feb 2025' },
    { de: 'Entwicklung eines webbasierten Einkaufsplaners im Rahmen eines studentischen Teamprojekts in Zusammenarbeit mit AEB. Die Anwendung bündelt Einkaufsbedarfe, erstellt automatisch Einkaufslisten und unterstützt die Bestellplanung. Das Full-Stack-Projekt wurde mit einem Stipendium ausgezeichnet.',
      en: 'Development of a web-based shopping planner as part of a student team project in collaboration with AEB. The application consolidates shopping needs, automatically generates shopping lists and supports order planning. The full-stack project was awarded a scholarship.' },
    { de: 'Okt. 2024 – Feb. 2025', en: 'Oct 2024 – Feb 2025' },
    { de: 'EasyCart Web-App in Aktion', en: 'EasyCart web app in action' },

    /* ---------- Projekt 3: Snowboard ---------- */
    { de: 'DSV-Snowboard-Lehrer', en: 'DSV Snowboard Instructor' },
    { de: 'Ehrenamtlich', en: 'Volunteer' },
    { de: 'Beim Ski-Verein Hohenacker verbinde ich meine Leidenschaft für den Snowboardsport mit ehrenamtlichem Engagement. Als ausgebildeter DSV-Snowboardlehrer gebe ich Kurse und bringe darüber hinaus meine IT-Kenntnisse bei der Weiterentwicklung der Vereinswebsite und der Software für den jährlichen Skibasar ein.',
      en: 'At Ski-Verein Hohenacker, I combine my passion for snowboarding with volunteering. As a qualified DSV snowboard instructor, I teach snowboarding courses and contribute my IT skills to improving the club’s website and the software used for its annual ski equipment sale.' },
    { de: 'SV Hohenacker · Ehrenamtliches Engagement & DSV-Snowboardlehrer Grundstufe', en: 'SV Hohenacker · Volunteer work & DSV snowboard instructor (basic level)' },
    { de: 'Sinan als DSV-Snowboardlehrer auf der Piste', en: 'Sinan as a DSV snowboard instructor on the slopes' },

    /* ---------- Motivation ---------- */
    { de: 'IT-Sicherheit ist kein Ziel. Sie ist ein kontinuierlicher Prozess des Lernens, Anpassens und Verbesserns.',
      en: 'IT security is not a destination. It is a continuous process of learning, adapting and improving.' },
    { de: 'Was mich an der Cybersicherheit besonders fasziniert, ist ihre Vielseitigkeit. Neben technischen Themen wie Netzwerken, Systemen und Sicherheitsmechanismen spielen auch menschliches Verhalten und Psychologie eine wichtige Rolle. Gerade dieses Zusammenspiel macht das Gebiet für mich so interessant.',
      en: 'What particularly fascinates me about cybersecurity is its diversity. Beyond technical topics such as networks, systems and security mechanisms, human behavior and psychology also play an important role. It’s this combination that makes the field so interesting to me.' },
    { de: 'Mir gefällt, dass es in der IT-Sicherheit nicht die eine richtige Lösung gibt. Es gibt immer etwas Neues zu lernen, bestehende Ansätze zu hinterfragen oder Dinge besser zu machen. Genau das motiviert mich, mich auch außerhalb meines Studiums und meiner Arbeit mit diesen Themen auseinanderzusetzen.',
      en: 'I like that there is no single right answer in cybersecurity. There is always something new to learn, an existing approach to question or something to improve. That’s what motivates me to explore these topics beyond my studies and professional work.' },
    { de: 'Diese Neugier begleitet mich auch außerhalb der IT. Ob beim Snowboarden, Motorradfahren oder Kraftsport – ich probiere gerne Neues aus, stelle mich Herausforderungen und möchte mich in dem, was ich mache, weiterentwickeln.',
      en: 'This curiosity extends beyond IT. Whether it’s snowboarding, riding motorcycles or strength training, I enjoy trying new things, challenging myself and getting better at what I do.' },
    { de: 'Ich glaube nicht, dass der Lernprozess jemals wirklich endet.', en: 'I don’t believe the learning process ever truly ends.' },

    /* ---------- Mindset ---------- */
    { de: 'Was selbstverständlich scheint, verdient es, hinterfragt zu werden.',
      en: 'What seems obvious deserves to be questioned.' },
    { de: 'Persönliches Wachstum beginnt außerhalb der Komfortzone.',
      en: 'Personal growth begins outside the comfort zone.' },
    { de: 'Möglichkeiten entstehen durch Eigeninitiative, nicht durch Abwarten.',
      en: 'Opportunities are created through initiative, not by waiting.' },

    /* ---------- Erfahrung ---------- */
    { de: 'seit 03/2025', en: 'Since 03/2025' },
    { de: 'seit 10/2023', en: 'Since 10/2023' },
    { de: 'Bachelorarbeit', en: 'Bachelor Thesis' },
    { de: 'Universität Stuttgart · LBBW', en: 'University of Stuttgart · LBBW' },
    { de: 'Einsatz von KI zur Verbesserung der Effektivität und Effizienz von SIEM-Systemen bei Anomalieerkennung und Alert-Handling in SOCs.',
      en: 'Using AI to improve the effectiveness and efficiency of SIEM systems for anomaly detection and alert handling in SOCs.' },
    { de: 'Werkstudent IT-Governance & Cyber Defense', en: 'Working Student IT Governance & Cyber Defense' },
    { de: 'Im ersten Jahr lag mein Fokus auf IT-Risikomanagement, IT-Compliance und IT-Governance – und mit ihm wuchs mein Interesse an IT-Sicherheit. Im zweiten Jahr verlagerte sich mein Schwerpunkt auf operative Cybersecurity, Sicherheitstechnologien und technische Grundlagen.',
      en: 'In my first year, I focused on IT risk management, IT compliance and IT governance – and my interest in cybersecurity grew with it. In my second year, my focus shifted to operational cybersecurity, security technologies and technical fundamentals.' },
    { de: 'Universität Stuttgart', en: 'University of Stuttgart' },
    { de: 'Durch die Grundlagen der Informatik und praktische Erfahrungen in der Softwareentwicklung entstand meine Begeisterung für Technologie. Im Laufe des Studiums erweiterte ich meine Perspektive um digitale Produkte, Entrepreneurship und betriebswirtschaftliche Themen.',
      en: 'My enthusiasm for technology grew through the fundamentals of computer science and hands-on experience in software development. Throughout my studies, I broadened my perspective to digital products, entrepreneurship and business.' },
    { de: 'Solo-Motorradreise', en: 'Solo Motorcycle Trip' },
    { de: 'Europa · 2 Wochen', en: 'Europe · 2 weeks' },
    { de: 'Zwei Wochen allein durch Frankreich, Italien, die Schweiz und Österreich, mit dem Auto und dem Motorrad auf dem Anhänger. Bergpässe, neue Orte und niemand, der den Plan vorgibt. Die Reise hat mir gezeigt, wie gut ich mich auf mich selbst verlassen kann.',
      en: 'Two weeks on my own through France, Italy, Switzerland and Austria, by car with the motorcycle on a trailer. Mountain passes, new places and nobody else setting the plan. The trip showed me how well I can rely on myself.' },
    { de: 'Ferienjob', en: 'Student job' },
    { de: 'Mit dem Abitur und dem Erreichen der Volljährigkeit begann eine prägende Phase meiner persönlichen Entwicklung. Rückblickend gehört das darauffolgende Jahr bis heute zu den lehrreichsten meines Lebens.',
      en: 'Finishing school and turning 18 marked the beginning of a formative period in my personal development. Looking back, the following year remains one of the most valuable learning experiences of my life.' },
    { de: 'Mein erster Einblick, wie eng Geschäftsprozesse, IT und operative Abläufe zusammenhängen. Genau dieses Zusammenspiel hat mein Interesse an Wirtschaftsinformatik geweckt – und am Ende den Ausschlag für mein Studium gegeben.',
      en: 'My first look at how closely business processes, IT and day-to-day operations depend on each other. That interplay got me interested in business informatics – and in the end it was the reason I chose my degree.' },

    /* ---------- Highlights ---------- */
    { de: 'Sinan mit dem Motorrad auf einer Passstraße in den Alpen', en: 'Sinan riding his motorcycle on an Alpine pass road' },
    { de: 'Sinan mit dem DFB-Pokal vor dem Wappen des VfB Stuttgart', en: 'Sinan with the DFB Cup in front of the VfB Stuttgart crest' },
    { de: 'Durch die LBBW als Sponsor des VfB Stuttgart hatte ich die Chance, nach dem DFB-Pokalsieg den Pokal aus nächster Nähe zu sehen.',
      en: 'With LBBW as a sponsor of VfB Stuttgart, I had the chance to see the DFB Cup trophy up close after VfB won it.' },
    { de: 'Kreuzheben auf der Wettkampfbühne einer Landesmeisterschaft im Kraftdreikampf', en: 'Deadlift on the platform at a state powerlifting championship' },
    { de: 'Kraftdreikampf-Wettkampf', en: 'Powerlifting Competition' },
    { de: 'Aus Beständigkeit wurde mehr: Mein Hobby Kraftsport habe ich so konsequent weiterentwickelt, dass ich an einer Landesmeisterschaft im Kraftdreikampf teilgenommen habe.',
      en: 'Consistency turned into more: I developed my strength training hobby to the point where I competed in a state powerlifting championship.' },
    { de: 'Vortragsreihe „Entrepreneurship“', en: 'Lecture series “Entrepreneurship”' },
    { de: 'Jede Woche andere Gründer und Experten aus den unterschiedlichsten Branchen: In der Vortragsreihe an der Uni habe ich aus erster Hand erfahren, wie aus Ideen Unternehmen werden und worauf es bei Innovation und Wachstum in der Praxis ankommt.',
      en: 'Different founders and experts from a wide range of industries every week: in this lecture series at university I learned first-hand how ideas turn into companies and what really matters for innovation and growth in practice.' },
    { de: 'Über das Programm der Wissensfabrik – Unternehmen für Deutschland e. V. habe ich ein Start-up bei der Markteintrittsstrategie für ein digitales Produkt unterstützt. Im Fokus standen direkter Kundenzugang, B2B-Vertrieb und ein Plan für langfristiges Wachstum.',
      en: 'Through the Wissensfabrik – Unternehmen für Deutschland e. V. program, I helped a start-up develop a market entry strategy for a digital product, focusing on direct customer access, B2B sales and a plan for long-term growth.' },

    /* ---------- Überschriften & Labels ---------- */
    { de: 'Aktuell', en: 'Current' },
    { de: 'Skills & Interessen', en: 'Skills & Interests' },
    { de: 'Interessen', en: 'Interests' },
    { de: 'Natur', en: 'Nature' },
    { de: 'Gesundheit', en: 'Health' },
    { de: 'Psychologie & Verhalten', en: 'Psychology & Behavior' },
    { de: 'Sport & Leistung', en: 'Sports & Performance' },
    { de: 'Informatik-Grundlagen', en: 'Computer Science Fundamentals' },
    { de: 'Programmierung & Softwareentwicklung', en: 'Programming & Software Development' },
    { de: 'IT-Infrastruktur & Systeme', en: 'IT Infrastructure & Systems' },
    { de: 'IT-Governance, Risk & Compliance', en: 'IT Governance, Risk & Compliance' },
    { de: 'Projektmanagement', en: 'Project Management' },
    { de: 'IT-Infrastruktur & Systems Engineering', en: 'IT Infrastructure & Systems Engineering' },
    { de: 'KI in der Cybersecurity', en: 'AI in Cybersecurity' },
    { de: 'Künstliche Intelligenz', en: 'Artificial Intelligence' },
    { de: 'Automatisierung', en: 'Automation' },
    { de: 'Netzwerksicherheit', en: 'Network Security' },
    { de: 'Virtualisierung & Container', en: 'Virtualization & Containers' },
    { de: 'Analytisches Denken', en: 'Analytical Thinking' },
    { de: 'Kritisches Denken', en: 'Critical Thinking' },
    { de: 'Problemlösung', en: 'Problem Solving' },
    { de: 'Eigeninitiative', en: 'Proactivity' },
    { de: 'Anpassungsfähigkeit', en: 'Adaptability' },
    { de: 'Selbstreflexion', en: 'Self-Reflection' },
    { de: 'Kompetenzbereiche', en: 'Areas of Competence' },
    { de: 'Im Fokus', en: 'Current Focus' },
    { de: 'Türkisch', en: 'Turkish' },
    { de: 'Französisch', en: 'French' },
    { de: 'Sprachen', en: 'Languages' },
    { de: 'Deutsch', en: 'German' },
    { de: 'Englisch', en: 'English' },
    { de: 'Muttersprache', en: 'Native' },
  ];

  /* Nachschlagen: Originaltext (egal welche Sprache) → Eintrag */
  const LOOKUP = new Map();
  for (const e of TEXT) { LOOKUP.set(e.de, e); LOOKUP.set(e.en, e); }

  let lang = 'de';
  try { lang = localStorage.getItem('portfolio-lang') || 'de'; } catch (e) {}

  const t = (key) => (UI[key] && UI[key][lang]) || key;

  // Einmal beim Start: alle übersetzbaren Textknoten und Attribute merken
  const nodes = [], attrs = [];
  const collect = () => {
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => {
        const p = n.parentElement;
        if (!p || p.closest('script, style, [data-i18n]')) return NodeFilter.FILTER_REJECT;
        return LOOKUP.has(n.nodeValue.trim()) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    let n;
    while ((n = tw.nextNode())) nodes.push({ n, e: LOOKUP.get(n.nodeValue.trim()) });
    document.querySelectorAll('[alt], [aria-label]').forEach((el) => {
      ['alt', 'aria-label'].forEach((a) => {
        const v = el.getAttribute(a);
        if (v && LOOKUP.has(v.trim())) attrs.push({ el, a, e: LOOKUP.get(v.trim()) });
      });
    });
  };

  const apply = () => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (el.dataset.copied) return;
      const v = UI[el.dataset.i18n];
      if (v && v[lang]) el.textContent = v[lang];
    });
    for (const { n, e } of nodes) {
      const m = n.nodeValue.match(/^(\s*)[\s\S]*?(\s*)$/);
      const next = m[1] + e[lang] + m[2];
      if (n.nodeValue !== next) n.nodeValue = next;
    }
    for (const { el, a, e } of attrs) el.setAttribute(a, e[lang]);
    const toggle = document.getElementById('nav-toggle');
    const panel = document.getElementById('nav-panel');
    if (toggle) toggle.textContent = t(panel && panel.classList.contains('open') ? 'nav.close' : 'nav.menu');
    document.querySelectorAll('.lang-switch button').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  };

  const subs = [];
  const onChange = (fn) => subs.push(fn);

  const set = (l) => {
    lang = l;
    try { localStorage.setItem('portfolio-lang', l); } catch (e) {}
    apply();
    subs.forEach((fn) => fn(lang));
  };

  const init = () => {
    collect();
    document.querySelectorAll('.lang-switch button').forEach((b) => b.addEventListener('click', () => set(b.dataset.lang)));
    apply();
  };

  return { init, t, set, onChange, get lang() { return lang; } };
})();
