const majors = [
  {
    id: "animation-visual-effects",
    name: "Animation and Visual Effects",
    description:
      "3-D and motion for games, film, and related media: modeling, animation, lighting, compositing, and portfolio-ready production. A strong fit if you want a hands-on animation and VFX track.",
    image: "./images/ave.jpg",
    careers: [
      "3-D animator or modeler (games, film, visualization)",
      "Lighting or rendering artist",
      "Compositor or motion designer",
      "Technical artist (studio or in-house creative teams)"
    ],
    courses: [
      "CGT 11200 - Sketching For Visualization And Communication (3 cred(s))",
      "CGT 11600 - Geometric Modeling For Visualization And Communication (3 cred(s))",
      "CGT 11800 - Fundamentals Of Imaging Technology (3 cred(s))",
      "CGT 12300 - Animation Foundations (3 cred(s))",
      "CGT 14100 - Internet Foundations Technologies And Development (3 cred(s))",
      "CGT 14700 - Visual Effects Introduction (3 cred(s))",
      "CGT 17208 - User Experience Design Studio I: Fundamentals (UCC: STS) (3 cred(s))",
      "CGT 20500 - Portfolio Review (0 cred(s))",
      "CGT 24100 - Introduction To Computer Animation (3 cred(s))",
      "CGT 25001 - Computer Graphics Professional Practices I (1 cred(s))",
      "CGT 27000 - Introduction To Data Visualization (3 cred(s))",
      "CGT 30505 - Portfolio II (0 cred(s))",
      "CGT 40500 - Senior Portfolio Review (0 cred(s))",
      "CGT 41101 - Contemporary Problems In Applied Computer Graphics I (2 cred(s))",
      "CGT 41201 - Contemporary Problems In Applied Computer Graphics II (2 cred(s))",
      "CGT 44200 - Production For Computer Animation (3 cred(s), take twice for 6 cred(s))",
      "CGT 45001 - Computer Graphics Professional Practices II (1 cred(s))"
    ]
  },
  {
    id: "computer-information-technology",
    name: "Computer and Information Technology",
    description:
      "Broad IT: programming, system administration, databases, security basics, and how organizations run real systems. A strong fit if you want flexible IT skills and a path into many industry roles.",
    image: "./images/cit.jpg",
    careers: [
      "Systems or applications analyst",
      "IT support or systems administrator",
      "Database or business applications developer",
      "Technical project coordinator"
    ],
    courses: [
      "CNIT 15501 - Introduction To Software Development Concepts (3 cred(s))",
      "CNIT 17600 - Information Technology Architectures (3 cred(s))",
      "CNIT 18000 - Introduction To Systems Development, Gateway To CIT (3 cred(s))",
      "CNIT 24200 - System Administration (3 cred(s))",
      "CNIT 25501 - Object-Oriented Programming Introduction (3 cred(s))",
      "CNIT 27000 - Cybersecurity Fundamentals I (3 cred(s))",
      "CNIT 27200 - Database Fundamentals (3 cred(s))",
      "CNIT 28000 - Systems Analysis And Design Methods (3 cred(s))",
      "CNIT 32000 - Policy, Regulation, And Globalization In Information Technology (3 cred(s))",
      "CNIT 48000 - Managing Information Technology Projects (3 cred(s))"
    ]
  },
  {
    id: "computing-infrastructure-network-engineering",
    name: "Computing Infrastructure and Network Engineering Technology",
    description:
      "Networks and infrastructure beyond general CIT: routing, UNIX, wireless, and security in depth. A strong fit if you want to design, build, and run enterprise and cloud-connected environments.",
    image: "./images/cinet.jpg",
    careers: [
      "Network engineer or administrator",
      "Cloud or infrastructure specialist",
      "NOC or network operations engineer",
      "Wireless or integration technician"
    ],
    courses: [
      "CNIT 15501 - Introduction To Software Development Concepts (3 cred(s))",
      "CNIT 17600 - Information Technology Architectures (3 cred(s))",
      "CNIT 18000 OR CNIT 18200 - Introduction To Systems Development / System And Organizational Security (choose one; 3 cred(s))",
      "CNIT 24200 - System Administration (3 cred(s))",
      "CNIT 25501 - Object-Oriented Programming Introduction (3 cred(s))",
      "CNIT 27000 - Cybersecurity Fundamentals I (3 cred(s))",
      "CNIT 27200 - Database Fundamentals (3 cred(s))",
      "CNIT 31500 - Systems Programming (3 cred(s))",
      "CNIT 34400 - Network Engineering Fundamentals (3 cred(s))",
      "CNIT 32000 OR CNIT 37100 - Policy, Regulation, And Globalization In Information Technology / Cyberlaw And Ethics (choose one; 3 cred(s))",
      "CNIT 34000 - UNIX Administration (3 cred(s))",
      "CNIT 34220 - Network Administration (3 cred(s); credit hours vary by section)",
      "CNIT 34500 - Internetwork Design And Implementation (3 cred(s); credit hours vary by section)",
      "CNIT 34600 - Wireless Networks (3 cred(s); credit hours vary by section)",
      "CNIT 45500 - Network Security (3 cred(s))",
      "CNIT 48000 - Managing Information Technology Projects (3 cred(s))"
    ]
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    description:
      "Hands-on security: crypto, forensics, network security, incident response, and vulnerability testing, on top of solid systems and networking. A strong fit if you want technical defense work, not policy-only roles.",
    image: "./images/cyber.jpg",
    careers: [
      "Security or SOC analyst",
      "Incident response or forensics technician",
      "Vulnerability analyst or penetration tester",
      "Security administrator or IT auditor (technical track)"
    ],
    courses: [
      "CNIT 15501 - Introduction To Software Development Concepts (3 cred(s))",
      "CNIT 17600 - Information Technology Architectures (3 cred(s))",
      "CNIT 18200 - System And Organizational Security (3 cred(s))",
      "CNIT 24200 - System Administration (3 cred(s))",
      "CNIT 25501 - Object-Oriented Programming Introduction (3 cred(s))",
      "CNIT 27000 - Cybersecurity Fundamentals I (3 cred(s))",
      "CNIT 27200 - Database Fundamentals (3 cred(s))",
      "CNIT 34000 - UNIX Administration (3 cred(s))",
      "CNIT 34220 - Network Administration (3 cred(s); credit hours vary by section)",
      "CNIT 34400 - Network Engineering Fundamentals (3 cred(s))",
      "CNIT 48000 - Managing Information Technology Projects (3 cred(s))",
      "CNIT 27100 - Cybersecurity Fundamentals II (3 cred(s))",
      "CNIT 37000 - Introduction To Cryptography (3 cred(s))",
      "CNIT 37100 - Cyberlaw And Ethics (3 cred(s))",
      "CNIT 32300 - Basic Cyberforensics (3 cred(s))",
      "CNIT 42200 - Cyber Criminology (3 cred(s))",
      "CNIT 45500 - Network Security (3 cred(s))",
      "CNIT 47000 - Incident Response Management (3 cred(s))",
      "CNIT 47100 - Vulnerability Analysis And Testing (3 cred(s))"
    ]
  },
  {
    id: "data-analytics-technologies-and-applications",
    name: "Data Analytics, Technologies and Applications",
    description:
      "Databases, data management, quality methods, machine learning, and applied data science for real business questions. A strong fit if you like both IT systems and analytics depth.",
    image: "./images/data.jpg",
    careers: [
      "Data or business intelligence analyst",
      "Data engineer or database developer",
      "Analytics or machine learning applications specialist",
      "Quality or process analyst (data-driven operations)"
    ],
    courses: [
      "CNIT 15501 - Introduction To Software Development Concepts (3 cred(s))",
      "CNIT 17600 - Information Technology Architectures (3 cred(s))",
      "CNIT 18000 - Introduction To Systems Development (3 cred(s))",
      "CNIT 24200 - System Administration (3 cred(s))",
      "CNIT 25501 - Object-Oriented Programming Introduction (3 cred(s))",
      "CNIT 27000 - Cybersecurity Fundamentals I (3 cred(s))",
      "CNIT 28000 - Systems Analysis And Design Methods (3 cred(s))",
      "CNIT 32000 - Policy, Regulation, And Globalization In Information Technology (3 cred(s))",
      "CNIT 48000 - Managing Information Technology Projects (3 cred(s))",
      "CNIT 27200 - Database Fundamentals (3 cred(s))",
      "CNIT 32200 - Research Methodology And Design (3 cred(s))",
      "CNIT 37200 - Database Programming (3 cred(s))",
      "CNIT 39200 - Enterprise Data Management (3 cred(s))",
      "CNIT 48200 - Six Sigma Data Quality For Continuous Improvement (3 cred(s))",
      "CNIT 48300 - Applied Machine Learning (3 cred(s))",
      "CNIT 48400 - Applications In Data Science (3 cred(s))"
    ]
  },
  {
    id: "game-development",
    name: "Game Development",
    description:
      "Full game pipeline: scripting, graphics, a two-semester game sequence, design and psychology, and a practicum taken twice, with portfolio reviews along the way. A strong fit if games are your main goal.",
    image: "./images/game.jpg",
    careers: [
      "Game programmer or gameplay scripter",
      "Technical designer",
      "Tools or pipeline technical artist",
      "Interactive media developer"
    ],
    courses: [
      "CGT 10501 - Introduction To Games (UCC: STS) (3 cred(s))",
      "CGT 11505 - Scripting And Computational Thinking (3 cred(s))",
      "CGT 11600 - Geometric Modeling For Visualization And Communication (3 cred(s))",
      "CGT 11800 - Fundamentals Of Imaging Technology (3 cred(s))",
      "CGT 14100 - Internet Foundations Technologies And Development (3 cred(s))",
      "CGT 17208 - User Experience Design Studio I: Fundamentals (UCC: STS) (3 cred(s))",
      "CGT 20500 - Portfolio Review (0 cred(s))",
      "CGT 24500 - Game Development I: Core Skills And Technologies (3 cred(s))",
      "CGT 25001 - Computer Graphics Professional Practices I (1 cred(s))",
      "CGT 25500 - Game Development II: Design And Psychology (3 cred(s))",
      "CGT 27000 - Introduction To Data Visualization (3 cred(s))",
      "CGT 30505 - Portfolio II (0 cred(s))",
      "CGT 36500 - Game Development Practicum (3 cred(s); must be taken twice for a total of 6 cred(s))",
      "CGT 40500 - Senior Portfolio Review (0 cred(s))",
      "CGT 41101 - Contemporary Problems In Applied Computer Graphics I (2 cred(s))",
      "CGT 41201 - Contemporary Problems In Applied Computer Graphics II (2 cred(s))",
      "CGT 45001 - Computer Graphics Professional Practices II (1 cred(s))"
    ]
  },
  {
    id: "themed-entertainment-design",
    name: "Themed Entertainment Design",
    description:
      "Theme parks and location-based entertainment in Indianapolis: attraction design, illustration, previz, digital painting, and how venues operate. A strong fit if you want the themed-attraction industry.",
    image: "./images/ted.jpg",
    careers: [
      "Attraction or experience designer",
      "Concept artist (themed entertainment)",
      "Previsualization artist",
      "Production artist or coordinator (venues, parks, exhibits)"
    ],
    courses: [
      "CGT 11200 - Sketching For Visualization And Communication (3 cred(s))",
      "CGT 11600 - Geometric Modeling For Visualization And Communication (3 cred(s))",
      "CGT 11700 - Illustrating For Visualization And Communication (3 cred(s))",
      "CGT 11800 - Fundamentals Of Imaging Technology (3 cred(s))",
      "CGT 12300 - Animation Foundations (3 cred(s))",
      "CGT 14700 - Visual Effects Introduction (3 cred(s))",
      "CGT 20400 - Introduction To Themed Attraction Design (3 cred(s))",
      "CGT 20500 - Portfolio Review (0 cred(s))",
      "CGT 25001 - Computer Graphics Professional Practices I (1 cred(s))",
      "CGT 25100 - Principles Of Creative Design (3 cred(s))",
      "CGT 30505 - Portfolio II (0 cred(s))",
      "CGT 31300 - Digital Painting I For Computer Graphics (3 cred(s))",
      "CGT 31700 - Planning And Communicating Themed Attraction Design (3 cred(s))",
      "CGT 32800 - Business Of Themed Entertainment (3 cred(s))",
      "CGT 36700 - Previsualization In Themed Entertainment (3 cred(s))",
      "CGT 40500 - Senior Portfolio Review (0 cred(s))",
      "CGT 40700 - Current And Future Trends In Themed Attraction Design (3 cred(s))",
      "CGT 41101 - Contemporary Problems In Applied Computer Graphics I (2 cred(s))",
      "CGT 44200 - Production For Computer Animation (3 cred(s))",
      "CGT 45001 - Computer Graphics Professional Practices II (1 cred(s))"
    ]
  },
  {
    id: "ux-design",
    name: "UX Design",
    description:
      "Long run of UX studios and experience studios—from screen and cross-channel work through strategy and specialization. A strong fit if you care how people use products, not only how they look.",
    image: "./images/ux.jpg",
    careers: [
      "UX or interaction designer",
      "UX researcher",
      "Product designer",
      "Information architect or content strategist"
    ],
    courses: [
      "CGT 11800 - Fundamentals Of Imaging Technology (3 cred(s))",
      "CGT 14100 - Internet Foundations Technologies And Development (3 cred(s))",
      "CGT 17207 - User Experience Design Experience Studio I (3 cred(s))",
      "CGT 17208 - User Experience Design Studio I: Fundamentals (UCC: STS) (3 cred(s))",
      "CGT 25001 - Computer Graphics Professional Practices I (1 cred(s))",
      "CGT 27000 - Introduction To Data Visualization (3 cred(s))",
      "CGT 27108 - User Experience Design Studio II: Screen (3 cred(s))",
      "CGT 27207 - User Experience Design Experience Studio II (3 cred(s); must be taken twice)",
      "CGT 27208 - User Experience Design Studio III: Cross-Channel (3 cred(s))",
      "CGT 37108 - User Experience Design Studio IV: Strategy (3 cred(s))",
      "CGT 37207 - User Experience Design Experience Studio III (3 cred(s); must be taken twice)",
      "CGT 37208 - User Experience Design Studio V: Specialization (3 cred(s))",
      "CGT 41101 - Contemporary Problems In Applied Computer Graphics I (2 cred(s))",
      "CGT 41201 - Contemporary Problems In Applied Computer Graphics II (2 cred(s))",
      "CGT 45001 - Computer Graphics Professional Practices II (1 cred(s))"
    ]
  },
  {
    id: "web-programming-design",
    name: "Web Programming and Design",
    description:
      "Web stack from front-end and interactive media through integration and advanced server-side work, plus data visualization and capstone CGT courses. A strong fit if you want to ship full sites and apps.",
    image: "./images/web.jpg",
    careers: [
      "Front-end web developer",
      "Full-stack web developer",
      "Web application developer",
      "Interactive media programmer"
    ],
    courses: [
      "CGT 11505 - Scripting And Computational Thinking (3 cred(s))",
      "CGT 11600 - Geometric Modeling For Visualization And Communication (3 cred(s))",
      "CGT 11800 - Fundamentals Of Imaging Technology (3 cred(s))",
      "CGT 14100 - Internet Foundations Technologies And Development (3 cred(s))",
      "CGT 17208 - User Experience Design Studio I: Fundamentals (UCC: STS) (3 cred(s))",
      "CGT 25001 - Computer Graphics Professional Practices I (1 cred(s))",
      "CGT 25300 - Front-End Web Development (3 cred(s))",
      "CGT 35300 - Principles Of Interactive And Dynamic Media (3 cred(s))",
      "CGT 35600 - Web Programming, Development And Data Integration (3 cred(s))",
      "CGT 37000 - Interactive Data Visualization (3 cred(s))",
      "CGT 41101 - Contemporary Problems In Applied Computer Graphics I (2 cred(s))",
      "CGT 41201 - Contemporary Problems In Applied Computer Graphics II (2 cred(s))",
      "CGT 45001 - Computer Graphics Professional Practices II (1 cred(s))",
      "CGT 45600 - Advanced Web Programming, Development And Data Integration (3 cred(s))"
    ]
  }
];
