/* =========================================================
   Interaktiver Netzplan (Projekt 1: Homelab)
   Inhalte: NODES / VLANS / UI unten – jeweils { de, en }.
   Bewusst ohne IP-Adressen, Hostnamen oder Versionen.
   ========================================================= */
(function () {
  'use strict';
  const root = document.getElementById('netmap');
  if (!root) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = () => (window.I18N && window.I18N.lang === 'en' ? 'en' : 'de');
  const tr = (o) => (o == null ? '' : typeof o === 'string' ? o : o[L()]);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* ---------- Icons (24×24, Linien) ---------- */
  const ICONS = {
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    router: '<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 16.5h.01M10.5 16.5h.01M12 13V9M8.6 7.2a4.8 4.8 0 0 1 6.8 0M6.2 4.8a8.2 8.2 0 0 1 11.6 0"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>',
    switch: '<rect x="2" y="8" width="20" height="8" rx="2"/><path d="M6 12h.01M9.5 12h.01M13 12h.01M16.5 12h.01"/>',
    wifi: '<path d="M4.5 10a10.5 10.5 0 0 1 15 0M7.8 13.4a6 6 0 0 1 8.4 0M11.2 16.8a1.2 1.2 0 0 1 1.6 0"/><path d="M12 20h.01"/>',
    server: '<rect x="4" y="4" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><path d="M8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4"/>',
    nas: '<ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.5M17.5 14a5 5 0 0 1 3 5"/>',
    cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
    chart: '<path d="M3 17l5-6 4 3 6-8M3 21h18"/>',
    proxy: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    dns: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10v4M7 10h1.2a2 2 0 0 1 0 4H7M12 14v-4l3 4v-4M17 10.5c0-.6.5-.5 1-.5.6 0 1 .3 1 .8 0 1-2 .8-2 2 0 .5.5.7 1 .7.6 0 1-.2 1-.6"/>',
    media: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="9.5" r="1.5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.4 15h9.2"/>',
    laptop: '<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M3 19h18"/>',
    pc: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    tablet: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 18h2"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    game: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 12.5h3M8.5 11v3M15 11.5h.01M17 13.5h.01"/>',
  };
  const icon = (name, x, y, s) =>
    '<g class="nm-ico" transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + ICONS[name] + '</g>';

  /* ---------- Netzsegmente ---------- */
  const VLANS = {
    priv:   { c: '#a5b4fc', t: 'Trusted Network',
      d: { de: 'Netzwerksegment für vertrauenswürdige Endgeräte mit bedarfsgerecht definierten Zugriffsberechtigungen.',
           en: 'Network segment for trusted end devices with access permissions defined according to their requirements.' } },
    iot:    { c: '#f5c542', t: 'IoT Network',
      d: { de: 'Separiertes Netzwerksegment für Geräte mit eingeschränktem Vertrauensniveau und begrenzten Kommunikationsberechtigungen.',
           en: 'Separate network segment for devices with a limited trust level and restricted communication permissions.' } },
    guest:  { c: '#c9a0ff', t: 'Guest Network',
      d: { de: 'Separierter Netzwerkzugang für externe Nutzer ohne regulären Zugriff auf interne Ressourcen.',
           en: 'Separate network access for external users without regular access to internal resources.' } },
    server: { c: '#8fe3b0', t: 'Server Network',
      d: { de: 'Netzwerksegment für interne Server, virtuelle Systeme und bereitgestellte Anwendungen.',
           en: 'Network segment for internal servers, virtual systems and hosted applications.' } },
    lab:    { c: '#f472b6', t: 'Lab Network',
      d: { de: 'Isoliertes Netzwerksegment für technische Experimente, Sicherheitstests und die Evaluierung neuer Technologien.',
           en: 'Isolated network segment for technical experiments, security testing and the evaluation of new technologies.' } },
    mgmt:   { c: '#ff8a7a', t: 'Management Network',
      d: { de: 'Dediziertes Netzwerksegment für administrative Zugriffe und die Verwaltung zentraler Infrastrukturkomponenten.',
           en: 'Dedicated network segment for administrative access and the management of core infrastructure components.' } },
  };

  /* ---------- Komponenten ----------
     t = Name (Info-Bereich), m = kürzere Beschriftung im Plan (optional)
     s = Unterzeile (Info-Bereich), ms = kürzere Unterzeile im Plan (optional) */
  const NODES = {
    internet: { k: 'h', x: 150, y: 14, w: 180, h: 50, ic: 'globe', vl: [],
      t: 'Network Access', s: { de: 'Externe Anbindung', en: 'External Connectivity' }, role: { de: 'Netzzugang', en: 'Network Access' },
      d: { de: 'Anbindung der Infrastruktur an das Internet und Übergang zu einer nicht vertrauenswürdigen Netzwerkumgebung.',
           en: 'Connects the infrastructure to the internet and establishes the boundary to an untrusted network environment.' } },
    router: { k: 'h', x: 150, y: 90, w: 180, h: 50, ic: 'router', vl: [], p: 'internet',
      t: 'Network Gateway', s: 'NAT · Routing', role: 'Gateway',
      d: { de: 'Vermittlung zwischen internen und externen Netzwerken durch Routing und Adressübersetzung. Die weiterführende Durchsetzung von Sicherheitsrichtlinien erfolgt über eine dedizierte Firewall.',
           en: 'Connects internal and external networks through routing and network address translation. Additional security policies are enforced by a dedicated firewall.' } },
    firewall: { k: 'h', x: 150, y: 166, w: 180, h: 50, ic: 'shield', vl: ['mgmt'], p: 'router',
      t: 'Network Firewall', s: { de: 'Zugriffskontrolle · Segmentierung', en: 'Access Control · Segmentation' }, ms: { de: 'Zugriffskontrolle', en: 'Access Control' },
      role: { de: 'Zentrale Sicherheitsinstanz', en: 'Central Security Control' },
      d: { de: 'Durchsetzung zentraler Sicherheitsrichtlinien und Kontrolle der Kommunikation zwischen unterschiedlichen Netzwerksegmenten auf Basis definierter Regelwerke.',
           en: 'Enforces centralized security policies and controls communication between network segments based on defined rules.' },
      pts: { de: ['Routing und Filterung zwischen Netzwerksegmenten', 'Umsetzung des Default-Deny-Prinzips', 'Zugriffsbeschränkung nach dem Least-Privilege-Prinzip', 'Kontrollierter externer Zugriff'],
             en: ['Routing and filtering between network segments', 'Implementation of the default-deny principle', 'Access restrictions based on the principle of least privilege', 'Controlled remote access'] } },
    vpn: { k: 'h', x: 342, y: 166, w: 130, h: 50, tx: 40, ic: 'lock', vl: [], p: 'firewall', side: true,
      t: 'Secure Remote Access', m: 'Remote Access', s: { de: 'VPN · Authentifizierung', en: 'VPN · Authentication' }, ms: 'VPN',
      role: { de: 'Sicherer Fernzugriff', en: 'Secure Remote Access' },
      d: { de: 'Verschlüsselter und authentifizierter Fernzugriff auf freigegebene interne Ressourcen. Interne Anwendungen werden nicht unmittelbar öffentlich exponiert.',
           en: 'Provides encrypted and authenticated remote access to authorized internal resources. Internal applications are not directly exposed to the public internet.' } },
    switch: { k: 'h', x: 150, y: 242, w: 180, h: 50, ic: 'switch', vl: ['mgmt'], p: 'firewall',
      t: 'Managed Switch', s: 'Layer 2 · VLANs', role: { de: 'Zentrale Netzwerkverteilung', en: 'Central Network Distribution' },
      d: { de: 'Zentrale Verteilung des Netzwerkverkehrs und logische Segmentierung auf Layer 2 mittels virtueller lokaler Netzwerke.',
           en: 'Provides centralized network traffic distribution and logical Layer 2 segmentation through virtual local area networks.' } },
    hausnetz: { k: 'v', x: 12, y: 330, w: 140, h: 76, ic: 'wifi', vl: ['priv', 'iot', 'guest'], p: 'switch',
      t: 'Wireless Infrastructure', s: 'Wi-Fi · Access Points', role: { de: 'Drahtlose Netzwerkanbindung', en: 'Wireless Connectivity' },
      d: { de: 'Bereitstellung drahtloser Netzwerkzugänge mit logischer Trennung unterschiedlicher Gerätegruppen und Nutzungsbereiche.',
           en: 'Provides wireless network connectivity with logical separation of different device groups and usage areas.' },
      pts: { de: ['Zentral strukturierte WLAN-Infrastruktur', 'Segmentbezogene drahtlose Netzwerkzugänge'],
             en: ['Centrally structured wireless infrastructure', 'Segment-specific wireless network access'] } },
    proxmox: { k: 'v', x: 170, y: 330, w: 140, h: 76, ic: 'server', vl: ['server', 'lab', 'mgmt'], p: 'switch',
      t: 'Virtualization Platform', s: 'Hypervisor · Compute', role: { de: 'Server-Plattform', en: 'Server Platform' },
      d: { de: 'Abstrahierte Bereitstellung von Rechenressourcen für virtuelle Systeme, containerisierte Anwendungen und isolierte Testumgebungen.',
           en: 'Provides abstracted computing resources for virtual systems, containerized applications and isolated test environments.' },
      pts: { de: ['Hypervisor-basierte Virtualisierung', 'Flexible Bereitstellung virtueller Systeme', 'Wiederherstellung definierter Systemzustände mittels Snapshots', 'Logische Isolation von Test- und Anwendungsumgebungen'],
             en: ['Hypervisor-based virtualization', 'Flexible provisioning of virtual systems', 'Restoration of defined system states through snapshots', 'Logical isolation of testing and application environments'] } },
    nas: { k: 'v', x: 328, y: 330, w: 140, h: 76, ic: 'nas', vl: ['server', 'mgmt'], p: 'switch',
      t: 'Network Storage', s: 'Storage · Backup', role: { de: 'Zentrale Datenhaltung', en: 'Centralized Data Storage' },
      d: { de: 'Zentralisierte Datenhaltung und Bereitstellung von Speicherressourcen für Anwendungen, persönliche Daten und Datensicherung.',
           en: 'Provides centralized data storage and storage resources for applications, personal data and backups.' },
      pts: { de: ['Zentrale Bereitstellung von Speicherressourcen', 'Datensicherung virtueller Systeme und Anwendungen', 'Unterstützung strukturierter Wiederherstellungsprozesse'],
             en: ['Centralized provisioning of storage resources', 'Backup of virtual systems and applications', 'Support for structured recovery processes'] } },
    clients: { k: 'clients', x: 12, y: 436, w: 140, h: 214, ic: 'users', vl: ['priv', 'iot', 'guest'], p: 'hausnetz',
      t: 'Clients', s: { de: 'Endgeräte', en: 'End Devices' }, role: { de: 'Netzwerkteilnehmer', en: 'Network Participants' },
      d: { de: 'Anbindung von Endgeräten an unterschiedliche Netzwerksegmente unter Berücksichtigung ihrer Funktion, Vertrauensstufe und Zugriffsanforderungen.',
           en: 'Connects end devices to different network segments according to their function, trust level and access requirements.' } },
    services: { k: 'group', x: 170, y: 436, w: 298, h: 214, ic: 'cube', vl: ['server', 'lab'], p: 'proxmox',
      t: 'Compute & Services', s: 'Virtual Machines · Containers', role: { de: 'Anwendungs- und Dienstebene', en: 'Application and Service Layer' },
      d: { de: 'Modularer Betrieb virtueller Systeme und containerisierter Anwendungen mit bedarfsgerechter Ressourcenbereitstellung und logischer Isolation. Wähle einen Dienst für weitere Details.',
           en: 'Modular operation of virtual systems and containerized applications with flexible resource allocation and logical isolation. Select a service for further details.' } },
    mon: { k: 'chip', x: 180, y: 474, w: 134, h: 46, ic: 'chart', vl: ['server'], p: 'services',
      t: 'Infrastructure Monitoring', m: 'Monitoring', role: { de: 'Systemüberwachung', en: 'System Monitoring' },
      d: { de: 'Kontinuierliche Erfassung und Analyse von Systemmetriken, Verfügbarkeit und Ressourcenauslastung zur frühzeitigen Erkennung von Störungen und Ressourcenengpässen.',
           en: 'Continuous collection and analysis of system metrics, availability and resource utilization to support early detection of disruptions and resource bottlenecks.' } },
    proxy: { k: 'chip', x: 324, y: 474, w: 134, h: 46, ic: 'proxy', vl: ['server'], p: 'services',
      t: 'Reverse Proxy', role: { de: 'Anwendungszugriff', en: 'Application Access' },
      d: { de: 'Zentralisierte Weiterleitung von Anfragen und TLS-Terminierung für interne Webanwendungen. Unterstützt eine einheitliche und kontrollierte Bereitstellung von Diensten.',
           en: 'Provides centralized request routing and TLS termination for internal web applications, supporting consistent and controlled service delivery.' } },
    dns: { k: 'chip', x: 180, y: 530, w: 134, h: 46, ic: 'dns', vl: ['server'], p: 'services',
      t: 'DNS & Filtering', m: 'DNS & Filter', role: { de: 'Namensauflösung und Filterung', en: 'Name Resolution and Filtering' },
      d: { de: 'Zentrale Namensauflösung und richtlinienbasierte Filterung von DNS-Anfragen zur Unterstützung von Datenschutz und Netzwerksicherheit.',
           en: 'Provides centralized name resolution and policy-based DNS filtering to support privacy and network security.' } },
    media: { k: 'chip', x: 324, y: 530, w: 134, h: 46, ic: 'media', vl: ['server'], p: 'services',
      t: 'Self-Hosted Applications', m: 'Self-Hosted', role: { de: 'Eigenständig betriebene Anwendungen', en: 'Self-Hosted Applications' },
      d: { de: 'Eigenständige Bereitstellung und Verwaltung von Anwendungen innerhalb der eigenen Infrastruktur unter Berücksichtigung von Datenschutz, Datensouveränität und Unabhängigkeit von externen Plattformen.',
           en: 'Independent deployment and management of applications within the local infrastructure, emphasizing privacy, data sovereignty and independence from external platforms.' } },
    auto: { k: 'chip', x: 180, y: 586, w: 134, h: 46, ic: 'gear', vl: ['server'], p: 'services',
      t: 'IT Automation', role: { de: 'Prozessautomatisierung', en: 'Process Automation' },
      d: { de: 'Automatisierung wiederkehrender Administrations-, Wartungs- und Sicherungsprozesse zur Reduzierung manueller Aufwände und Standardisierung betrieblicher Abläufe.',
           en: 'Automation of recurring administration, maintenance and backup processes to reduce manual effort and standardize operational workflows.' } },
    lab: { k: 'chip', x: 324, y: 586, w: 134, h: 46, ic: 'flask', vl: ['lab'], p: 'services',
      t: 'Cybersecurity Lab', m: 'Security Lab', role: { de: 'Experimentier- und Testumgebung', en: 'Experimental and Testing Environment' },
      d: { de: 'Isolierte Experimentierumgebung zur Untersuchung von Angriffs- und Verteidigungsmechanismen, Durchführung kontrollierter Sicherheitstests und Evaluierung von Sicherheitstechnologien.',
           en: 'An isolated experimental environment for investigating attack and defense mechanisms, conducting controlled security tests and evaluating security technologies.' } },
  };

  const DEVICES = [
    { ic: 'laptop', t: 'Laptop', x: 52, y: 478 }, { ic: 'pc', t: 'PC', x: 112, y: 478 },
    { ic: 'phone', t: 'Smartphone', x: 52, y: 538 }, { ic: 'tablet', t: 'Tablet', x: 112, y: 538 },
    { ic: 'bulb', t: 'IoT', x: 52, y: 598 }, { ic: 'game', t: 'Gaming', x: 112, y: 598 },
  ];

  /* ---------- Zwei Layouts ----------
     tall = Hochformat (Handy / schmale Spalte), Koordinaten stehen direkt in NODES/DEVICES
     wide = Querformat (Desktop): [x, y, w, h, Textversatz] */
  const WIDE = {
    vpn:      [434, 10, 180, 50, 46],
    internet: [14, 86, 180, 50], router: [224, 86, 180, 50], firewall: [434, 86, 180, 50], switch: [644, 86, 180, 50],
    hausnetz: [14, 190, 180, 76], proxmox: [355, 190, 180, 76], nas: [760, 190, 186, 76],
    clients:  [14, 300, 180, 160], services: [224, 300, 442, 160],
    mon: [234, 344, 134, 46], proxy: [378, 344, 134, 46], dns: [522, 344, 134, 46],
    media: [234, 400, 134, 46], auto: [378, 400, 134, 46], lab: [522, 400, 134, 46],
  };
  // Reihenfolge wie DEVICES: Laptop, PC, Smartphone, Tablet, IoT, Gaming (Smartphone mittig, längstes Label)
  const WIDE_DEV = [[44, 340], [164, 340], [104, 340], [44, 400], [104, 400], [164, 400]];
  const LAYOUT = {
    tall: { vb: '0 0 480 736', legend: (i) => ({ x: 12 + (i % 3) * 156, y: 666 + Math.floor(i / 3) * 32, w: 148, h: 26 }) },
    wide: { vb: '0 0 960 472', legend: (i) => ({ x: 700, y: 300 + i * 27, w: 246, h: 24 }) },
  };
  const TALL = {}, TALL_DEV = DEVICES.map((d) => [d.x, d.y]);
  Object.keys(NODES).forEach((id) => { const n = NODES[id]; TALL[id] = [n.x, n.y, n.w, n.h, n.tx]; });
  let mode = 'tall';
  function applyLayout(m) {
    mode = m;
    const T = m === 'wide' ? WIDE : TALL, D = m === 'wide' ? WIDE_DEV : TALL_DEV;
    Object.keys(NODES).forEach((id) => { const v = T[id]; Object.assign(NODES[id], { x: v[0], y: v[1], w: v[2], h: v[3], tx: v[4] }); });
    DEVICES.forEach((d, i) => { d.x = D[i][0]; d.y = D[i][1]; });
  }

  const UI = {
    bar: 'homelab · topology',
    status: { de: 'Zielarchitektur · im Aufbau', en: 'Target Architecture · in Progress' },
    hintK: { de: 'Interaktiver Netzplan', en: 'Interactive Network Map' },
    hintT: { de: 'Wähle eine Komponente', en: 'Select a Component' },
    hintD: { de: 'Entdecke die logische Architektur meiner IT-Infrastruktur. Das Zielbild basiert auf Netzwerksegmentierung, kontrollierten Kommunikationspfaden und einer modularen Servicearchitektur. Die Darstellung ist bewusst abstrahiert und herstellerunabhängig.',
             en: 'Explore the logical architecture of my IT infrastructure. The target design is built around network segmentation, controlled communication paths and a modular service architecture. The visualization is intentionally abstracted and vendor-neutral.' },
    vlanK: { de: 'Netzsegment (VLAN)', en: 'Network segment (VLAN)' },
    members: { de: 'Enthält', en: 'Contains' },
    close: { de: 'Schließen', en: 'Close' },
  };

  /* ---------- Verbindungen ---------- */
  const EDGES = Object.keys(NODES).filter((id) => NODES[id].p && NODES[id].k !== 'chip').map((id) => ({ a: NODES[id].p, b: id }));
  const pathOf = (e) => {
    const A = NODES[e.a], B = NODES[e.b];
    if (A.y + A.h / 2 === B.y + B.h / 2) { const y = A.y + A.h / 2; return { d: 'M' + (A.x + A.w) + ' ' + y + 'H' + B.x, len: B.x - A.x - A.w }; }
    if (B.y + B.h <= A.y) { const x = A.x + A.w / 2; return { d: 'M' + x + ' ' + A.y + 'V' + (B.y + B.h), len: A.y - B.y - B.h }; }
    const ax = A.x + A.w / 2, ay = A.y + A.h, bx = B.x + B.w / 2, by = B.y;
    if (ax === bx) return { d: 'M' + ax + ' ' + ay + 'V' + by, len: by - ay };
    const my = (ay + by) / 2;
    return { d: 'M' + ax + ' ' + ay + 'V' + my + 'H' + bx + 'V' + by, len: by - ay + Math.abs(bx - ax) };
  };

  /* ---------- Zustand ---------- */
  let sel = null;          // { type: 'node' | 'vlan', id }
  let touched = false;

  /* ---------- SVG zeichnen ---------- */
  function vlanDots(n) {
    return n.vl.map((v, i) => '<circle class="nm-vd" cx="' + (n.x + n.w - 11 - i * 9) + '" cy="' + (n.y + 10) + '" r="3" fill="' + VLANS[v].c + '"/>').join('');
  }
  function nodeSvg(id) {
    const n = NODES[id];
    const a = 'class="nm-node nm-k-' + n.k + '" data-id="' + id + '" tabindex="0" role="button" aria-label="' + esc(tr(n.t)) + '"';
    let s = '<g ' + a + '>';
    if (n.k === 'h') {
      s += '<rect class="box" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="12"/>';
      s += icon(n.ic, n.x + 14, n.y + n.h / 2 - 11, 0.92);
      const sub = tr(n.ms || n.s), tx = n.x + (n.tx || 46);
      s += '<text class="nm-t" x="' + tx + '" y="' + (n.y + n.h / 2 + (sub ? -2 : 5)) + '">' + esc(tr(n.m || n.t)) + '</text>';
      if (sub) s += '<text class="nm-s" x="' + tx + '" y="' + (n.y + n.h / 2 + 13) + '">' + esc(sub) + '</text>';
      if (id === 'firewall' && !touched) s += '<rect class="nm-pulse" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="12"/>';
    } else if (n.k === 'v') {
      const cx = n.x + n.w / 2;
      s += '<rect class="box" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="12"/>';
      s += icon(n.ic, cx - 11, n.y + 10, 0.92);
      s += '<text class="nm-t" text-anchor="middle" x="' + cx + '" y="' + (n.y + 50) + '">' + esc(tr(n.m || n.t)) + '</text>';
      s += '<text class="nm-s" text-anchor="middle" x="' + cx + '" y="' + (n.y + 65) + '">' + esc(tr(n.ms || n.s)) + '</text>';
    } else if (n.k === 'chip') {
      s += '<rect class="box" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="10"/>';
      s += icon(n.ic, n.x + 10, n.y + n.h / 2 - 9, 0.75);
      s += '<text class="nm-t nm-tc" x="' + (n.x + 36) + '" y="' + (n.y + n.h / 2 + 4.5) + '">' + esc(tr(n.m || n.t)) + '</text>';
    } else { // group / clients
      s += '<rect class="box grp" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="14"/>';
      s += icon(n.ic, n.x + 12, n.y + 11, 0.8);
      s += '<text class="nm-gt" x="' + (n.x + 38) + '" y="' + (n.y + 27) + '">' + esc(tr(n.t)) + '</text>';
      if (n.k === 'clients') {
        s += DEVICES.map((d) => icon(d.ic, d.x - 11, d.y, 0.92) + '<text class="nm-dl" text-anchor="middle" x="' + d.x + '" y="' + (d.y + 37) + '">' + d.t + '</text>').join('');
      }
    }
    return s + vlanDots(n) + '</g>';
  }
  function legendSvg() {
    return Object.keys(VLANS).map((v, i) => {
      const { x, y, w, h } = LAYOUT[mode].legend(i);
      return '<g class="nm-node nm-vlan" data-vlan="' + v + '" tabindex="0" role="button" aria-label="VLAN ' + esc(tr(VLANS[v].t)) + '">' +
        '<rect class="box" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h / 2 + '"/>' +
        '<circle cx="' + (x + 14) + '" cy="' + (y + h / 2) + '" r="4" fill="' + VLANS[v].c + '"/>' +
        '<text class="nm-tl" x="' + (x + 24) + '" y="' + (y + h / 2 + 4) + '">' + esc(tr(VLANS[v].t)) + '</text></g>';
    }).join('');
  }
  function svg() {
    let edges = '', pkts = '';
    EDGES.forEach((e, i) => {
      const p = pathOf(e);
      edges += '<path id="nm-e' + i + '" class="nm-edge" data-a="' + e.a + '" data-b="' + e.b + '" d="' + p.d + '"/>';
      if (!reduced) {
        const dur = Math.max(1.4, p.len / 55).toFixed(2);
        [['0;1', 0], ['1;0', 0.5]].forEach(([kp, off]) => {
          pkts += '<circle class="nm-pkt" r="2.4"><animateMotion dur="' + dur + 's" begin="' + ((i * 0.37 + off * dur) % 3).toFixed(2) + 's" repeatCount="indefinite" keyPoints="' + kp + '" keyTimes="0;1" calcMode="linear"><mpath href="#nm-e' + i + '"/></animateMotion></circle>';
        });
      }
    });
    const order = ['services', 'clients', 'internet', 'router', 'firewall', 'vpn', 'switch', 'hausnetz', 'proxmox', 'nas', 'mon', 'proxy', 'dns', 'media', 'auto', 'lab'];
    return '<svg class="nm-svg" viewBox="' + LAYOUT[mode].vb + '" role="group" aria-label="' + esc(tr(UI.hintK)) + '">' +
      '<defs><filter id="nm-glow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#5cc8ff" flood-opacity=".5"/></filter></defs>' +
      '<g class="nm-edges">' + edges + '</g><g class="nm-pkts">' + pkts + '</g>' +
      order.map(nodeSvg).join('') + legendSvg() + '</svg>';
  }

  /* ---------- Info-Bereich ---------- */
  function chips(vl) {
    return vl.length ? '<div class="nm-chips">' + vl.map((v) => '<span class="nm-chip" style="--c:' + VLANS[v].c + '">' + esc(tr(VLANS[v].t)) + '</span>').join('') + '</div>' : '';
  }
  function panel() {
    let h;
    if (!sel) {
      h = '<span class="nm-kicker">' + esc(tr(UI.hintK)) + '</span><h4>' + esc(tr(UI.hintT)) + '</h4><p>' + esc(tr(UI.hintD)) + '</p>';
    } else if (sel.type === 'vlan') {
      const v = VLANS[sel.id];
      const mem = Object.keys(NODES).filter((id) => NODES[id].vl.includes(sel.id) && NODES[id].k !== 'chip').map((id) => tr(NODES[id].t));
      h = '<span class="nm-kicker">' + esc(tr(UI.vlanK)) + '</span><h4>' + esc(tr(v.t)) + '</h4>' + chips([sel.id]) +
        '<p>' + esc(tr(v.d)) + '</p><p class="nm-mem"><b>' + esc(tr(UI.members)) + ':</b> ' + esc(mem.join(' · ')) + '</p>';
    } else {
      const n = NODES[sel.id];
      const pts = n.pts ? n.pts[L()] : null;
      h = '<span class="nm-kicker">' + esc(tr(n.role)) + '</span><h4>' + esc(tr(n.t)) + (n.s ? ' <small>' + esc(tr(n.s)) + '</small>' : '') + '</h4>' +
        chips(n.vl) + '<p>' + esc(tr(n.d)) + '</p>' + (pts ? '<ul>' + pts.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul>' : '');
    }
    const close = sel ? '<button type="button" class="nm-close" aria-label="' + esc(tr(UI.close)) + '">×</button>' : '';
    return close + '<div class="nm-fade">' + h + '</div>';
  }

  /* ---------- Hervorhebung ---------- */
  function highlight() {
    const svgEl = root.querySelector('.nm-svg');
    svgEl.classList.toggle('has-sel', !!sel);
    svgEl.querySelectorAll('.sel, .rel, .on').forEach((el) => el.classList.remove('sel', 'rel', 'on'));
    if (sel) {
      if (sel.type === 'vlan') {
        svgEl.querySelector('[data-vlan="' + sel.id + '"]').classList.add('sel');
        Object.keys(NODES).forEach((id) => { if (NODES[id].vl.includes(sel.id)) svgEl.querySelector('[data-id="' + id + '"]').classList.add('rel'); });
      } else {
        const mark = (id, cls) => { const el = svgEl.querySelector('[data-id="' + id + '"]'); if (el) el.classList.add(cls); };
        const edge = (a, b) => { const el = svgEl.querySelector('.nm-edge[data-a="' + a + '"][data-b="' + b + '"]'); if (el) el.classList.add('on'); };
        mark(sel.id, 'sel');
        // Weg bis ins Internet
        let c = sel.id;
        while (NODES[c].p) { const p = NODES[c].p; edge(p, c); mark(p, 'rel'); c = p; }
        // direkte Nachfolger
        Object.keys(NODES).forEach((id) => { if (NODES[id].p === sel.id) { edge(sel.id, id); mark(id, 'rel'); } });
      }
    }
    root.querySelector('.nm-panel').innerHTML = panel();
  }

  /* ---------- Aufbau ---------- */
  const pickMode = () => (root.clientWidth >= 760 ? 'wide' : 'tall');
  function render() {
    applyLayout(pickMode());
    root.innerHTML =
      '<div class="nm-bar"><span class="nm-dots"><span></span><span></span><span></span></span><span class="nm-title">' + UI.bar + '</span>' +
      '<span class="nm-status"><i></i>' + esc(tr(UI.status)) + '</span></div>' +
      '<div class="nm-stage">' + svg() + '</div><div class="nm-panel" aria-live="polite"></div>';
    fitLabels();
    highlight();
  }

  /* Beschriftungen, die nicht in ihre Box passen, minimal verkleinern */
  function fitLabels() {
    root.querySelectorAll('.nm-node').forEach((g) => {
      const box = g.querySelector('.box');
      if (!box) return;
      const bx = +box.getAttribute('x'), bw = +box.getAttribute('width');
      g.querySelectorAll('text.nm-t, text.nm-s').forEach((t) => {
        const len = t.getComputedTextLength();
        if (!len) return;
        const mid = t.getAttribute('text-anchor') === 'middle';
        const avail = mid ? bw - 16 : bx + bw - 8 - (+t.getAttribute('x'));
        if (len > avail) t.style.fontSize = (parseFloat(getComputedStyle(t).fontSize) * avail / len).toFixed(2) + 'px';
      });
    });
  }

  function choose(target) {
    const g = target && target.closest('.nm-node');
    if (!g) { if (sel) { sel = null; highlight(); } return; }
    const next = g.dataset.vlan ? { type: 'vlan', id: g.dataset.vlan } : { type: 'node', id: g.dataset.id };
    sel = sel && sel.type === next.type && sel.id === next.id ? null : next;
    if (!touched) { touched = true; const p = root.querySelector('.nm-pulse'); if (p) p.remove(); }
    highlight();
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('.nm-close')) { sel = null; highlight(); return; }
    if (e.target.closest('.nm-stage')) choose(e.target);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sel) { sel = null; highlight(); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.nm-node')) { e.preventDefault(); choose(e.target); }
  });

  render();
  if (window.I18N && window.I18N.onChange) window.I18N.onChange(render);
  if (window.ResizeObserver) new ResizeObserver(() => { if (pickMode() !== mode) render(); }).observe(root);
})();
