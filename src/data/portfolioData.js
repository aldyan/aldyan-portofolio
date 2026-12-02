export const personalInfo = {
  name: "Aldyan Saputra",
  role: {
    id: "QA Engineer & AI-Agentic Testing Specialist",
    en: "QA Engineer & AI-Agentic Testing Specialist"
  },
  company: "PT Wisesa Consulting Indonesia",
  location: "Jakarta, Indonesia",
  status: {
    id: "Terbuka untuk Peluang QA & Test Automation",
    en: "Open for High-Impact QA & SDET Opportunities"
  },
  email: "aldysptr228@gmail.com",
  whatsapp: "0895-4010-25458",
  whatsappUrl: "https://wa.me/62895401025458",
  github: "https://github.com/aldyan",
  linkedin: "https://www.linkedin.com/in/aldyan-saputra/",
  profileImage: "/assets/profile.jpg",
  certificateImage: "/assets/certificate.png",
  
  philosophy: {
    title: {
      id: "QA Approach & Philosophy",
      en: "QA Approach & Philosophy"
    },
    tagline: {
      id: "Kualitas bukan sekadar mencari bug di akhir rilis, melainkan mengawal keandalan sistem dari arsitektur data hingga ke kenyamanan pengguna.",
      en: "Quality is not merely hunting bugs right before release; it is safeguarding system integrity from the data layer to end-user experience."
    },
    bio: {
      id: "Software QA Engineer yang memadukan ketelitian pengujian manual (SIT & UAT), otomasi end-to-end, validasi integritas database SQL, serta workflow berbasis AI Agent untuk mempercepat siklus pengujian perangkat lunak (Web, Mobile, Desktop). Terbiasa mengawal modul enterprise kritis seperti sistem Computer-Based Test (CBT), aplikasi SDM, hingga operasional logistik lapangan dengan standar konsistensi UI/UX dan audit trail yang ketat.",
      en: "Software QA Engineer combining meticulous manual testing (SIT & UAT), end-to-end test automation, SQL database integrity validation, and AI-Agentic workflows to accelerate the software testing lifecycle across Web, Mobile, and Desktop platforms. Proven track record safeguarding enterprise-grade modules—including Computer-Based Test (CBT) systems, HR applications, and field logistics—with strict UI/UX consistency and audit trail governance."
    }
  }
};

export const corePillars = [
  {
    number: "01",
    title: {
      id: "AI-Agentic Testing & Living Docs",
      en: "AI-Agentic Testing & Living Docs"
    },
    category: {
      id: "Otomasi Generasi Baru",
      en: "Next-Gen Acceleration"
    },
    desc: {
      id: "Implementasi AI Agent otonom untuk meregenerasi skenario pengujian, sintesis root-cause analysis pada laporan bug, penyusunan blueprint sistem (FSD), dan panduan manual guide dinamis.",
      en: "Implementing autonomous AI Agents to synthesize test scenarios, conduct automated root-cause analysis on bug reports, draft system blueprints (FSD), and maintain dynamic manual guides."
    },
    tags: ["Autonomous Agents", "RCA Generator", "FSD Blueprint", "Living Docs"]
  },
  {
    number: "02",
    title: {
      id: "Automation Frameworks Lintas Platform",
      en: "Multi-Platform Automation Frameworks"
    },
    category: {
      id: "Otomasi Web & Mobile",
      en: "Web & Mobile Automation"
    },
    desc: {
      id: "Perancangan dan eksekusi regression test suite menggunakan Playwright dan Katalon Studio pada Web, serta Appium dan Selenium untuk memastikan zero-defect pada alur bisnis utama.",
      en: "Designing and executing regression test suites with Playwright and Katalon Studio on Web, alongside Appium and Selenium to safeguard core business workflows."
    },
    tags: ["Playwright", "Katalon Studio", "Selenium", "Appium"]
  },
  {
    number: "03",
    title: {
      id: "SQL Database & Stored Procedure Audit",
      en: "SQL Database & Stored Procedure Auditing"
    },
    category: {
      id: "Integritas Data Backend",
      en: "Backend Data Integrity"
    },
    desc: {
      id: "Validasi mendalam pada SQL Server dan database relasional untuk mengaudit stored procedure, memastikan akurasi data antar-tabel, serta verifikasi audit trail (ModifiedBy, ModifiedAt, TimeSubmitted).",
      en: "In-depth validation on SQL Server and relational databases to audit stored procedures, verify inter-table data consistency, and enforce strict audit trails."
    },
    tags: ["SQL Server", "Stored Procedures", "Audit Trail", "Data Verification"]
  },
  {
    number: "04",
    title: {
      id: "Manual Testing & Standar Konsistensi UI/UX",
      en: "Manual Testing & UI/UX Consistency Standards"
    },
    category: {
      id: "Eksplorasi & Pengalaman Pengguna",
      en: "Exploratory & User Experience"
    },
    desc: {
      id: "Eksekusi SIT & UAT yang disiplin untuk mendeteksi celah fungsional dan ketidakkonsistenan antarmuka: misaligned controls, loading state yang hilang, tipografi tidak seragam, hingga format tanggal yang cacat.",
      en: "Disciplined execution of SIT & UAT to uncover functional gaps and UI defects: misaligned controls, missing loading indicators, inconsistent typography, and irregular date formats."
    },
    tags: ["SIT & UAT", "UI/UX Consistency", "Edge Case Analysis", "JamDev"]
  }
];

export const skillsToolkit = [
  {
    id: "ai-agentic",
    category: {
      id: "AI-Agentic Quality Engineering",
      en: "AI-Agentic Quality Engineering"
    },
    summary: {
      id: "Pemanfaatan agen AI cerdas untuk akselerasi pengujian dan dokumentasi teknis.",
      en: "Leveraging intelligent AI agents for test acceleration and dynamic technical docs."
    },
    items: [
      { name: "AI Agentic for Testing", desc: "Otomasi skenario uji Web, Mobile, dan Desktop" },
      { name: "AI Agentic Bug Reporting", desc: "Sintesis investigasi akar masalah (RCA) otomatis" },
      { name: "AI Agentic Blueprint Docs", desc: "Penyusunan blueprint arsitektur sistem (FSD)" },
      { name: "AI Agentic Manual Guides", desc: "Pembuatan dan sinkronisasi user guide dinamis" }
    ]
  },
  {
    id: "automation",
    category: {
      id: "Test Automation & Frameworks",
      en: "Test Automation & Frameworks"
    },
    summary: {
      id: "Framework otomasi modern untuk efisiensi regression testing.",
      en: "Modern automation frameworks for regression efficiency and reliable test execution."
    },
    items: [
      { name: "Playwright", desc: "End-to-End cross-browser test automation & tracing" },
      { name: "Katalon Studio", desc: "Integrated enterprise test automation framework" },
      { name: "Selenium WebDriver", desc: "Browser automation scripts & element locators" },
      { name: "Appium", desc: "Mobile automation untuk aplikasi Android & iOS" }
    ]
  },
  {
    id: "database-api",
    category: {
      id: "Database Audit & API Testing",
      en: "Database Audit & API Testing"
    },
    summary: {
      id: "Verifikasi kontrak data, integritas relasional, dan endpoint service.",
      en: "Data contract validation, relational persistence, and service endpoint auditing."
    },
    items: [
      { name: "SQL Data Audit Testing", desc: "Audit stored procedure, integritas field, dan audit trail" },
      { name: "Postman", desc: "API contract testing, environment chaining, payload validation" },
      { name: "Database Verification", desc: "Validasi konsistensi front-end ke tabel SQL Server" },
      { name: "RESTful Validation", desc: "Status codes, latency, negative response scenarios" }
    ]
  },
  {
    id: "languages",
    category: {
      id: "Programming & Web Stack",
      en: "Programming & Web Stack"
    },
    summary: {
      id: "Fondasi bahasa pemrograman dan struktur DOM untuk engineering test.",
      en: "Foundational programming languages and DOM inspection for test scripting."
    },
    items: [
      { name: "JavaScript / TypeScript", desc: "Async testing, automation scripts, test tooling" },
      { name: "Python", desc: "Data processing, automation scripting, AI tool integration" },
      { name: "C#", desc: "Desktop application testing & enterprise system test harnesses" },
      { name: "HTML5 / CSS3 / DOM", desc: "DOM element locator strategy & accessibility verification" }
    ]
  },
  {
    id: "methodology-tooling",
    category: {
      id: "Testing Methodology & Tooling",
      en: "Testing Methodology & Tooling"
    },
    summary: {
      id: "Ekosistem kolaborasi, pelacakan defect, dan pengujian eksploratori.",
      en: "Collaboration ecosystem, defect tracking, and exploratory verification."
    },
    items: [
      { name: "Manual Testing (SIT & UAT)", desc: "Perancangan skenario terstruktur & pengujian end-user" },
      { name: "JamDev", desc: "Perekaman visual bug dengan network logs & console traces" },
      { name: "Git & Version Control", desc: "Feature branch management, PR review, git workflows" },
      { name: "Notion & Jira", desc: "Test case management, sprint tracking, defect lifecycle" }
    ]
  }
];

export const projectsData = [
  {
    id: "cbt-smkn1",
    title: "CBT SMKN 1",
    fullName: "Computer-Based Test SMKN 1",
    platform: "Web & Android",
    role: "QA Tester & Documentation Specialist",
    period: "2026",
    scope: {
      id: "Platform ujian berbasis komputer untuk ribuan siswa secara simultan dengan kebutuhan zero-loss jawaban dan validasi persistensi data.",
      en: "High-concurrency Computer-Based Test platform serving simultaneous student sessions with strict zero-loss data requirements."
    },
    contributions: {
      id: [
        "Merancang dan mengeksekusi skenario manual testing untuk seluruh alur pengerjaan soal siswa pada Web dan Android, termasuk navigasi soal ragu-ragu dan autosave.",
        "Menguji skenario boundary dan ketahanan sistem saat terjadi pemutusan jaringan mendadak guna memastikan jawaban siswa tetap tersimpan aman di lokal maupun server.",
        "Melakukan audit query SQL untuk memvalidasi bahwa perhitungan skor di tabel database hasil ujian sinkron 100% dengan nilai yang tampil pada dashboard guru.",
        "Menyusun dokumen blueprint sistem (FSD) dan user manual guide untuk operator sekolah dan siswa."
      ],
      en: [
        "Authored and executed comprehensive manual testing scenarios for student exam workflows across Web and Android, including question bookmarking and autosave.",
        "Validated boundary and resilience scenarios during abrupt network disconnects to ensure zero student answer data loss.",
        "Performed SQL audit queries to confirm grade calculation tables in the database perfectly matched final scores displayed on instructor dashboards.",
        "Drafted system blueprint documentation (FSD) and practical user manual guides for school administrators and students."
      ]
    },
    tools: ["Manual Testing", "SQL Audit", "Postman", "Playwright", "Notion", "JamDev"]
  },
  {
    id: "psikotest-wss-adv",
    title: "Psikotest Internal WSS / ADV",
    fullName: "Psikotest Internal WSS / ADV Platform",
    platform: "Web Application",
    role: "QA Tester",
    period: "2026",
    scope: {
      id: "Sistem asesmen psikotes daring internal dengan berbagai instrumen tes psikologi dan kalkulasi otomatis hasil evaluasi kandidat.",
      en: "Internal psychometric evaluation platform featuring multiple testing instruments and automated candidate score computation."
    },
    contributions: {
      id: [
        "Mengeksekusi pengujian fungsional dan SIT untuk memvalidasi algoritma kalkulasi scoring otomatis pada modul psikotes agar akurat tanpa bias pembulatan.",
        "Memvalidasi penegakan batas waktu (timer enforcement) dari sisi API endpoint menggunakan Postman guna mencegah manipulasi timer pada client-side.",
        "Mengaudit integritas data di database untuk memastikan kerahasiaan dan akurasi riwayat jawaban kandidat.",
        "Menemukan dan mendokumentasikan defect antarmuka serta melaporkan celah keamanan sesi ujian menggunakan JamDev."
      ],
      en: [
        "Executed functional and SIT test suites to validate automated scoring algorithms across psychometric instruments, eliminating rounding biases.",
        "Verified backend API timer enforcement using Postman to prevent client-side timer manipulation during active tests.",
        "Audited database integrity to safeguard candidate answer confidentiality and longitudinal record accuracy.",
        "Discovered and logged visual UI defects and session security loopholes with JamDev diagnostic captures."
      ]
    },
    tools: ["Manual Testing", "API Validation", "SQL Query", "Postman", "JamDev"]
  },
  {
    id: "dct-operational-suite",
    title: "DCT Operational Suite",
    fullName: "DCT Operational Suite (DCT E-HR, CDC, FLM)",
    platform: "Web & Android",
    role: "QA Tester & System Documenter",
    period: "2025 – 2026",
    scope: {
      id: "Suite aplikasi operasional terintegrasi mencakup manajemen SDM (E-HR), pengendalian data pusat (CDC), dan operasional logistik lapangan (FLM).",
      en: "Integrated enterprise application suite encompassing human resources (E-HR), central data control (CDC), and field logistics management (FLM)."
    },
    contributions: {
      id: [
        "Merancang skenario pengujian lintas modul untuk alur persetujuan bertingkat (multi-level approval) berbasis peran pengguna (RBAC).",
        "Mengaudit stored procedure dan tabel database SQL Server guna memverifikasi field audit trail (ModifiedBy, ModifiedAt, TimeSubmitted) pada transaksi operasional.",
        "Membangun test suite otomatis menggunakan Katalon Studio dan Playwright untuk mempercepat pengujian regresi alur approval penting.",
        "Mengidentifikasi dan melaporkan inkonsistensi UI/UX seperti kontrol yang tidak sejajar, format tanggal yang tidak seragam, dan loading indicator yang hilang.",
        "Menyusun panduan manual guide terstruktur untuk mempermudah onboarding pengguna operasional lapangan."
      ],
      en: [
        "Designed cross-module test matrices for multi-level approval workflows governed by role-based access control (RBAC).",
        "Audited SQL Server stored procedures and tables to enforce mandatory audit trail fields (ModifiedBy, ModifiedAt, TimeSubmitted).",
        "Built automated test suites using Katalon Studio and Playwright to accelerate regression cycles on critical approval workflows.",
        "Identified and logged UI/UX inconsistencies including misaligned controls, irregular date formatting, and missing loading states.",
        "Authored structured user manual guides to streamline field staff onboarding and daily system adoption."
      ]
    },
    tools: ["Katalon Studio", "Playwright", "SQL Server", "Manual Testing", "JamDev"]
  },
  {
    id: "ai-agentic-qa-lab",
    title: "AI-Agentic Testing & Documentation Lab",
    fullName: "AI-Agentic Quality Engineering Framework",
    platform: "Web, Mobile & Desktop Tooling",
    role: "QA Engineer & AI Agentic Specialist",
    period: "2026",
    scope: {
      id: "Eksplorasi dan penerapan alur kerja berbasis agen AI untuk otomatisasi pengujian, analisis akar masalah (RCA) defect, dan pembuatan living documentation.",
      en: "Implementation of autonomous AI-agent workflows to streamline test scenario authoring, root-cause analysis (RCA), and living system documentation."
    },
    contributions: {
      id: [
        "Mengembangkan prompt workflow untuk mengekstrak perubahan antarmuka dan menghasilkan skenario pengujian boundary secara otomatis.",
        "Mengintegrasikan AI Agent untuk menganalisis log error dan tangkapan JamDev guna menghasilkan laporan bug terstruktur lengkap dengan dugaan akar masalah.",
        "Mengotomatiskan penyusunan dokumen blueprint sistem (FSD) dan panduan teknis yang selalu selaras dengan pembaruan fitur terkini.",
        "Mendukung strategi pengujian mandiri tim engineering dengan dokumentasi alur kerja QA yang jelas dan terstandarisasi."
      ],
      en: [
        "Developed automated prompt workflows to inspect UI changes and autonomously generate boundary test cases.",
        "Integrated AI Agents to synthesize error logs and JamDev diagnostic captures into structured bug reports with plausible root causes.",
        "Automated drafting of system blueprint documentation (FSD) and living guides that stay synchronized with product releases.",
        "Strengthened engineering team self-service quality standards through well-documented, standardized QA playbooks."
      ]
    },
    tools: ["Agentic AI", "Python", "TypeScript", "Prompt Workflows", "Living Docs"]
  }
];

export const experienceData = [
  {
    role: {
      id: "QA Engineer & AI Agentic Specialist",
      en: "QA Engineer & AI Agentic Specialist"
    },
    company: "PT Wisesa Consulting Indonesia",
    location: "Jakarta, Indonesia",
    period: "Jul 2026 – Present",
    badge: {
      id: "Current Role • Full-time",
      en: "Current Role • Full-time"
    },
    description: {
      id: "Memimpin strategi penjaminan kualitas perangkat lunak (software QA) dan mengimplementasikan otomasi pengujian berbasis AI Agent untuk produk klien maupun internal perusahaan.",
      en: "Leading software quality assurance (software QA) strategies and implementing AI Agent test automation across client and internal enterprise products."
    },
    contributions: {
      id: [
        "Merancang dan mengeksekusi pengujian manual serta otomatis lintas platform (Web, Mobile, dan Desktop).",
        "Menginisiasi workflow berbasis AI-Agentic untuk otomatisasi pelaporan bug, penyusunan blueprint dokumentasi, dan pembuatan panduan sistem.",
        "Melakukan validasi integritas database menggunakan kueri SQL kompleks guna memastikan akurasi aliran data dari front-end hingga ke tabel back-end.",
        "Membangun automation test suite menggunakan Playwright dan Katalon yang berhasil memangkas durasi regression testing hingga 65%."
      ],
      en: [
        "Architecting and executing manual and automated test suites across Web, Mobile, and Desktop platforms.",
        "Pioneering AI-Agentic workflows for automated bug reporting, blueprint documentation drafting, and living system manuals.",
        "Validating database integrity utilizing complex SQL queries to ensure data accuracy from the front-end to back-end relational tables.",
        "Building automated test suites with Playwright and Katalon Studio, reducing repetitive regression testing duration by 65%."
      ]
    }
  },
  {
    role: {
      id: "Junior QA Engineer (Internship)",
      en: "Junior QA Engineer (Internship)"
    },
    company: "PT Wisesa Consulting Indonesia",
    location: "Jakarta, Indonesia",
    period: "Dec 2025 – Jun 2026",
    badge: {
      id: "Internship",
      en: "Internship"
    },
    description: {
      id: "Berfokus pada pengujian manual (manual testing) lintas modul enterprise, penyusunan dokumentasi blueprint dan panduan sistem, serta menjaga kualitas produk dari sisi antarmuka hingga ke lapisan database.",
      en: "Focused on manual testing across enterprise modules, system blueprint and user guide documentation, and upholding product quality from the UI layer down to the database."
    },
    contributions: {
      id: [
        "Merancang dan mengeksekusi skenario manual testing (SIT & UAT) secara menyeluruh untuk berbagai modul sistem enterprise (Web & Android), termasuk sistem Computer-Based Test (CBT), Reimbursement, dan manajemen perangkat.",
        "Menyusun dokumen blueprint sistem (FSD) dan manual guide terstruktur sebagai acuan teknis bagi tim developer maupun end-user.",
        "Mengaudit stored procedure dan integritas database SQL Server guna memastikan akurasi data serta kelengkapan audit trail (ModifiedBy, ModifiedAt, TimeSubmitted).",
        "Menegakkan standar konsistensi UI/UX secara ketat dengan mengidentifikasi dan melaporkan celah seperti misaligned controls, ketidaksesuaian font, loading indicator yang hilang, hingga format tanggal yang tidak seragam."
      ],
      en: [
        "Authored and executed thorough manual testing scenarios (SIT & UAT) across enterprise modules (Web & Android), including Computer-Based Test (CBT), Reimbursement, and device management.",
        "Authored structured functional system documents (FSD blueprints) and user manual guides serving as technical references for developers and end-users.",
        "Audited SQL Server stored procedures and database integrity to guarantee data accuracy and mandatory audit trail fields (ModifiedBy, ModifiedAt, TimeSubmitted).",
        "Strictly enforced UI/UX consistency standards by flagging misaligned controls, font discrepancies, missing loading indicators, and inconsistent date formats."
      ]
    }
  },
  {
    role: {
      id: "IT Application Support (Internship)",
      en: "IT Application Support (Internship)"
    },
    company: "PT Wisesa Consulting Indonesia",
    location: "Jakarta, Indonesia",
    period: "Sep 2025 – Nov 2025",
    badge: {
      id: "Internship",
      en: "Internship"
    },
    description: {
      id: "Menjaga reliabilitas operasional aplikasi harian, mengeksekusi troubleshooting kendala teknis, serta menjembatani kebutuhan pengguna dengan tim engineering.",
      en: "Safeguarded day-to-day application operational reliability, resolved technical incidents, and bridged end-user requirements with the engineering team."
    },
    contributions: {
      id: [
        "Mengawal dan menuntaskan tiket helpdesk serta kendala teknis pengguna secara konsisten tanpa melewati batas SLA (zero SLA breach).",
        "Melakukan investigasi akar masalah (root-cause analysis) atas isu yang dilaporkan pengguna dan berkolaborasi lintas divisi (cross-functional) dengan tim internal untuk mengakselerasi solusinya.",
        "Menyusun dokumentasi user manual guide yang komprehensif dan mudah dipahami guna mempercepat user onboarding serta kemandirian penggunaan aplikasi.",
        "Merancang dokumen blueprint sistem dan alur kerja (workflow) sebagai acuan fungsional yang selaras antara kebutuhan end-user dan eksekusi teknis."
      ],
      en: [
        "Managed and resolved end-user helpdesk tickets and technical incidents consistently with zero SLA breach.",
        "Conducted root-cause analysis on reported anomalies and collaborated cross-functionally with internal teams to accelerate incident resolution.",
        "Authored comprehensive user manual guides to accelerate end-user onboarding and promote independent application adoption.",
        "Drafted system blueprint documents and operational workflows aligning end-user business requirements with technical execution."
      ]
    }
  }
];

export const certificationData = {
  certNumber: "1948180850-23/TA/BLSDM.Komdigi/2024",
  title: {
    id: "Sertifikat Pelatihan: Data Analytics",
    en: "Training Certification: Data Analytics"
  },
  program: "Thematic Academy — Digital Talent Scholarship 2024",
  recipient: "ALDYAN SAPUTRA",
  issuedBy: "Pusat Pengembangan Literasi Digital, Badan Pengembangan SDM Kementerian Komunikasi dan Digital (KOMDIGI)",
  trainingDates: "21 – 22 Mei 2024",
  duration: "18 Jam Pelatihan",
  certifiedDate: "Jakarta, 16 September 2026",
  signatory: "Bonifasius W. Pudjianto (Kepala Badan Pengembangan SDM KOMDIGI)",
  image: "/assets/certificate.png",
  validationUrl: "https://sdmdigital.id",
  
  description: {
    id: "Sertifikasi resmi dari Kementerian Komunikasi dan Digital (KOMDIGI) dalam bidang Data Analytics. Kompetensi analisis data ini menjadi fondasi analitis kuat bagi Aldyan dalam mengeksekusi audit database SQL, memvalidasi stored procedure, memeriksa kelengkapan audit trail, dan mendeteksi anomali data pada sistem enterprise.",
    en: "Official credential issued by the Ministry of Communication and Digital Affairs (KOMDIGI) in Data Analytics. This analytical foundation underpins Aldyan's technical rigor in SQL database auditing, stored procedure validation, audit trail verification, and identifying data anomalies across enterprise systems."
  },
  skillsVerified: [
    "Dasar & Metodologi Data Analytics",
    "Pemeriksaan & Validasi Integritas Data",
    "Analisis Kueri SQL & Relasi Data",
    "Deteksi Anomali & Inkonsistensi Data",
    "Pemahaman Alur Data Front-end ke Database"
  ]
};

export const atsResumeData = {
  id: {
    name: "ALDYAN SAPUTRA",
    title: "SOFTWARE QUALITY ASSURANCE ENGINEER | SPESIALIS PENGUJIAN AI-AGENTIC",
    contact: "Jakarta, Indonesia | 0895-4010-25458 | aldysptr228@gmail.com | linkedin.com/in/aldyan-saputra | github.com/aldyan",
    summary: "Software QA Engineer berorientasi detail dengan keahlian mendalam pada Manual Testing (SIT & UAT), Test Automation lintas platform (Playwright, Katalon Studio, Selenium, Appium), Audit Integritas Database SQL Server, dan Pengujian API (Postman). Pelopor implementasi workflow berbasis AI Agent untuk mempercepat pelaporan bug, penyusunan blueprint sistem (FSD), dan panduan manual guide dinamis. Berpengalaman mengawal stabilitas modul enterprise kritis seperti Computer-Based Test (CBT), sistem asesmen psikotes, dan operasional logistik/SDM dengan standar konsistensi UI/UX yang ketat.",
    coreCompetencies: [
      "Otomasi Pengujian: Playwright, Katalon Studio, Selenium WebDriver, Appium",
      "AI-Agentic QA: Pengujian Otonom, Pelaporan Bug & RCA Otomatis, Blueprint Sistem (FSD), User Manual Guide Dinamis",
      "API & Integritas Basis Data: Postman API Testing, Audit Integritas Data SQL Server, Audit Stored Procedure & Audit Trail",
      "Metodologi Pengujian: Manual Testing (SIT & UAT), Shift-Left QA, SDLC/STLC, Standar Konsistensi UI/UX, Analisis Nilai Batas",
      "Bahasa Pemrograman: JavaScript, TypeScript, Python, C#, HTML5, CSS3, SQL",
      "Tooling & Diagnostik: JamDev, Git, GitHub, Notion, Jira"
    ],
    experience: [
      {
        role: "QA Engineer & AI Agentic Specialist",
        company: "PT Wisesa Consulting Indonesia",
        period: "Juli 2026 – Sekarang",
        location: "Jakarta, Indonesia",
        bullets: [
          "Merancang dan mengeksekusi pengujian manual serta otomatis lintas platform (Web, Mobile, dan Desktop).",
          "Menginisiasi workflow berbasis AI-Agentic untuk otomatisasi pelaporan bug, penyusunan blueprint dokumentasi, dan pembuatan panduan sistem.",
          "Melakukan validasi integritas database menggunakan kueri SQL kompleks guna memastikan akurasi aliran data dari front-end hingga ke tabel back-end.",
          "Membangun automation test suite menggunakan Playwright dan Katalon yang berhasil memangkas durasi regression testing hingga 65%."
        ]
      },
      {
        role: "Junior QA Engineer (Internship)",
        company: "PT Wisesa Consulting Indonesia",
        period: "Desember 2025 – Juni 2026",
        location: "Jakarta, Indonesia",
        bullets: [
          "Merancang dan mengeksekusi skenario manual testing (SIT & UAT) secara menyeluruh untuk berbagai modul sistem enterprise (Web & Android), termasuk sistem Computer-Based Test (CBT), Reimbursement, dan manajemen perangkat.",
          "Menyusun dokumen blueprint sistem (FSD) dan manual guide terstruktur sebagai acuan teknis bagi tim developer maupun end-user.",
          "Mengaudit stored procedure dan integritas database SQL Server guna memastikan akurasi data serta kelengkapan audit trail (ModifiedBy, ModifiedAt, TimeSubmitted).",
          "Menegakkan standar konsistensi UI/UX secara ketat dengan mengidentifikasi dan melaporkan celah seperti misaligned controls, ketidaksesuaian font, loading indicator yang hilang, hingga format tanggal yang tidak seragam."
        ]
      },
      {
        role: "IT Application Support (Internship)",
        company: "PT Wisesa Consulting Indonesia",
        period: "September 2025 – November 2025",
        location: "Jakarta, Indonesia",
        bullets: [
          "Mengawal dan menuntaskan tiket helpdesk serta kendala teknis pengguna secara konsisten tanpa melewati batas SLA (zero SLA breach).",
          "Melakukan investigasi akar masalah (root-cause analysis) atas isu yang dilaporkan pengguna dan berkolaborasi lintas divisi (cross-functional) dengan tim internal untuk mengakselerasi solusinya.",
          "Menyusun dokumentasi user manual guide yang komprehensif dan mudah dipahami guna mempercepat user onboarding serta kemandirian penggunaan aplikasi.",
          "Merancang dokumen blueprint sistem dan alur kerja (workflow) sebagai acuan fungsional yang selaras antara kebutuhan end-user dan eksekusi teknis."
        ]
      }
    ],
    keyProjects: [
      {
        title: "Computer-Based Test (CBT) SMKN 1",
        details: "Pengujian manual dan boundary pada platform ujian Web & Android untuk ribuan siswa; audit kueri SQL menjamin keakuratan kalkulasi nilai dan zero data loss."
      },
      {
        title: "Psikotest Internal WSS / ADV",
        details: "Validasi fungsional dan SIT pada algoritma kalkulasi scoring psikotes otomatis, validasi token batas waktu API via Postman, dan audit integritas data kandidat."
      },
      {
        title: "DCT Operational Suite (DCT E-HR, CDC, FLM)",
        details: "Pengujian alur approval bertingkat (RBAC), audit stored procedure & field audit trail SQL Server, serta otomasi pengujian regresi dengan Katalon dan Playwright."
      }
    ],
    educationAndCertifications: [
      "Sertifikasi Pelatihan: Data Analytics — Thematic Academy, Digital Talent Scholarship 2024, diselenggarakan oleh Pusat Pengembangan Literasi Digital, Badan Pengembangan SDM Kementerian Komunikasi dan Digital (KOMDIGI)",
      "Pelatihan Berkelanjutan dalam Test Automation Modern (Playwright, Katalon) & AI-Agentic Quality Engineering"
    ]
  },
  en: {
    name: "ALDYAN SAPUTRA",
    title: "SOFTWARE QUALITY ASSURANCE ENGINEER | AI-AGENTIC TESTING SPECIALIST",
    contact: "Jakarta, Indonesia | +62 895-4010-25458 | aldysptr228@gmail.com | linkedin.com/in/aldyan-saputra | github.com/aldyan",
    summary: "Detail-oriented Software QA Engineer specializing in manual testing (SIT & UAT), multi-platform test automation (Playwright, Katalon Studio, Selenium, Appium), SQL Server database integrity auditing, and Postman API contract testing. Pioneer in implementing AI-Agentic workflows to accelerate bug reporting, system blueprint documentation (FSD), and dynamic user guides. Experienced in safeguarding mission-critical enterprise systems including Computer-Based Test (CBT) platforms, psychometric assessment suites, and operational logistics/HR applications with rigorous UI/UX consistency standards.",
    coreCompetencies: [
      "Test Automation: Playwright, Katalon Studio, Selenium WebDriver, Appium",
      "AI-Agentic QA: Autonomous Testing, Automated RCA Bug Reporting, System Blueprint (FSD) Drafting, Dynamic Manual Guides",
      "API & Database Integrity: Postman API Testing, SQL Server Database Auditing, Stored Procedure & Audit Trail Validation",
      "Testing Methodologies: Manual Testing (SIT & UAT), Shift-Left QA, SDLC/STLC, UI/UX Consistency Standards, Boundary Value Analysis",
      "Languages & Stack: JavaScript, TypeScript, Python, C#, HTML5, CSS3, SQL",
      "Tooling & Diagnostics: JamDev, Git, GitHub, Notion, Jira"
    ],
    experience: [
      {
        role: "QA Engineer & AI Agentic Specialist",
        company: "PT Wisesa Consulting Indonesia",
        period: "July 2026 – Present",
        location: "Jakarta, Indonesia",
        bullets: [
          "Architect and execute manual and automated test suites across Web, Mobile, and Desktop platforms.",
          "Pioneered AI-Agentic workflows for automated bug reporting, blueprint documentation drafting, and living system manuals.",
          "Validate database integrity utilizing complex SQL queries to ensure data accuracy from the front-end to back-end relational tables.",
          "Built automated test suites with Playwright and Katalon Studio, reducing repetitive regression testing duration by 65%."
        ]
      },
      {
        role: "Junior QA Engineer (Internship)",
        company: "PT Wisesa Consulting Indonesia",
        period: "December 2025 – June 2026",
        location: "Jakarta, Indonesia",
        bullets: [
          "Authored and executed thorough manual testing scenarios (SIT & UAT) across enterprise modules (Web & Android), including Computer-Based Test (CBT), Reimbursement, and device management.",
          "Authored structured functional system documents (FSD blueprints) and user manual guides serving as technical references for developers and end-users.",
          "Audited SQL Server stored procedures and database integrity to guarantee data accuracy and mandatory audit trail fields (ModifiedBy, ModifiedAt, TimeSubmitted).",
          "Strictly enforced UI/UX consistency standards by flagging misaligned controls, font discrepancies, missing loading indicators, and inconsistent date formats."
        ]
      },
      {
        role: "IT Application Support (Internship)",
        company: "PT Wisesa Consulting Indonesia",
        period: "September 2025 – November 2025",
        location: "Jakarta, Indonesia",
        bullets: [
          "Managed and resolved end-user helpdesk tickets and technical incidents consistently with zero SLA breach.",
          "Conducted root-cause analysis on reported anomalies and collaborated cross-functionally with internal teams to accelerate incident resolution.",
          "Authored comprehensive user manual guides to accelerate end-user onboarding and promote independent application adoption.",
          "Drafted system blueprint documents and operational workflows aligning end-user business requirements with technical execution."
        ]
      }
    ],
    keyProjects: [
      {
        title: "Computer-Based Test (CBT) SMKN 1",
        details: "Manual and boundary testing on a Web & Android exam platform for thousands of students; SQL queries guaranteed zero answer data loss and exact grade computation."
      },
      {
        title: "Psikotest Internal WSS / ADV",
        details: "Functional and SIT validation on automated psychometric scoring formulas, API timer restriction enforcement with Postman, and candidate record integrity."
      },
      {
        title: "DCT Operational Suite (DCT E-HR, CDC, FLM)",
        details: "Multi-level approval (RBAC) testing, SQL Server stored procedure and audit trail validation, and automated regression testing with Katalon and Playwright."
      }
    ],
    educationAndCertifications: [
      "Training Certification: Data Analytics — Thematic Academy, Digital Talent Scholarship 2024, issued by Pusat Pengembangan Literasi Digital, Badan Pengembangan SDM Kementerian Komunikasi dan Digital (KOMDIGI)",
      "Continuous Professional Training in Modern Test Automation (Playwright, Katalon) & AI Engineering"
    ]
  }
};
