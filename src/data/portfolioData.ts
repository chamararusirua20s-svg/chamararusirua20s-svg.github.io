import {
  PersonalInfo,
  ProjectItem,
  SkillCategory,
  EducationItem,
  CertificationItem,
  AcademicReference
} from '../types';

export const personalInfo: PersonalInfo = {
  fullName: "G.H. Chamara Rusiru Saumya",
  displayName: "Chamara Rusiru Saumya",
  headline: "Software Engineering Undergraduate | Full Stack Developer | React & Mobile App Developer",
  roles: [
    "Software Engineering Undergraduate",
    "Full Stack Web Developer",
    "React & MERN Stack Developer",
    "Mobile App Developer (Kotlin & React Native)",
    "Java & Spring Boot Enthusiast"
  ],
  email: "chamararusirua20s@gmail.com",
  phone: "+94 77 243 4641",
  location: "Malabe, Sri Lanka",
  university: "Sri Lanka Institute of Information Technology (SLIIT)",
  degree: "BSc (Hons) in Information Technology – Specializing in Information Technology",
  educationDates: "2023 – Present",
  github: "https://github.com/chamararusirua20s-svg",
  linkedin: "https://www.linkedin.com/in/rusiru-saumya-aa7b96385/",
  availability: "Actively seeking Software Engineering, Full Stack Web Development, React, MERN Stack, and Mobile Developer internship opportunities.",
  cvFileName: "/Chamara_Rusiru_Saumya_CV.pdf",
  bio: "Information Technology undergraduate at SLIIT with practical experience in Full-Stack Web Development, Java backend systems, and Android application development gained through multiple academic and collaborative projects. Skilled in developing secure, responsive, user-friendly applications and integrating modern APIs, real-time notifications, authentication mechanisms, and relational/NoSQL databases. Eager to contribute to impactful software engineering teams and continuously evolve as a developer.",
  interests: [
    "Full-Stack Web Systems & Microservices",
    "Modern React & Next.js Architecture",
    "Java Spring Boot Enterprise Backends",
    "Cross-Platform & Native Mobile Applications",
    "Real-time Collaboration & Event-Driven APIs",
    "Cloud, Containerization & CI/CD Pipelines"
  ]
};

export const factualHighlights = [
  {
    label: "Projects Completed",
    value: "7",
    subtext: "Full Stack, Web & Mobile",
    icon: "FolderGit2"
  },
  {
    label: "Core Specialization",
    value: "Full Stack + Mobile",
    subtext: "React, MERN, Spring Boot & Kotlin",
    icon: "Layers"
  },
  {
    label: "Undergraduate Education",
    value: "SLIIT",
    subtext: "BSc (Hons) in Information Technology",
    icon: "GraduationCap"
  },
  {
    label: "Current Location",
    value: "Malabe, SL",
    subtext: "Open to Remote & On-site Internships",
    icon: "MapPin"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    color: "from-cyan-500 to-blue-600",
    icon: "Code2",
    skills: ["Java", "JavaScript", "Python", "C", "C++", "SQL", "PHP", "Kotlin"]
  },
  {
    title: "Frontend",
    color: "from-blue-500 to-indigo-600",
    icon: "Layout",
    skills: [
      "React.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vite",
      "GSAP",
      "React Router DOM",
      "React Native",
      "Expo"
    ]
  },
  {
    title: "Backend & Frameworks",
    color: "from-indigo-500 to-purple-600",
    icon: "Server",
    skills: ["Node.js", "Express.js", "Spring Boot", "Java Servlets", "REST APIs"]
  },
  {
    title: "Databases",
    color: "from-purple-500 to-pink-600",
    icon: "Database",
    skills: ["MongoDB", "MySQL", "PostgreSQL"]
  },
  {
    title: "Authentication & Security",
    color: "from-cyan-500 to-teal-500",
    icon: "ShieldCheck",
    skills: ["JWT", "OAuth2", "Spring Security", "Passport.js", "bcrypt.js"]
  },
  {
    title: "Real-time & Notifications",
    color: "from-amber-500 to-orange-600",
    icon: "BellRing",
    skills: ["Socket.IO", "Nodemailer", "Multer"]
  },
  {
    title: "Tools & Platforms",
    color: "from-emerald-500 to-teal-600",
    icon: "Wrench",
    skills: [
      "Docker",
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Eclipse",
      "Android Studio",
      "Maven"
    ]
  },
  {
    title: "Soft Skills",
    color: "from-pink-500 to-rose-600",
    icon: "Sparkles",
    skills: ["Problem Solving", "Critical Thinking", "Team Collaboration"]
  },
  {
    title: "Languages",
    color: "from-teal-500 to-cyan-600",
    icon: "Globe2",
    skills: ["English", "Sinhala"]
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: "ai-ecommerce",
    title: "AI-Powered E-Commerce Platform",
    category: "Full Stack",
    shortDescription: "AI-enhanced e-commerce solution with sentiment analysis, secure checkout, and smart product discovery.",
    fullDescription: "An AI-powered e-commerce platform featuring sentiment analysis on customer feedback, secure online payments, intelligent product recommendations, a highly responsive UI, and robust backend APIs with comprehensive product management.",
    technologies: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT"],
    keyFeatures: [
      "Sentiment analysis integration for customer reviews and product satisfaction",
      "Intelligent recommendation algorithm based on user browsing signals",
      "Secure payment processing simulation and checkout workflow",
      "JWT-based user authentication and protected customer profiles",
      "RESTful backend APIs for product catalog and inventory management"
    ],
    image: "/projects/ai-ecommerce.svg",
    githubUrl: "https://github.com/chamararusirua20s-svg",
    typeBadge: "Personal Project",
    featured: true
  },
  {
    id: "smart-campus-hub",
    title: "Smart Campus Hub – Full-Stack Campus Management System",
    category: "Full Stack",
    shortDescription: "Enterprise campus management system featuring role-based access control, OAuth2, and real-time alerts.",
    fullDescription: "Campus management platform featuring role-based access control, OAuth2 authentication, real-time notifications, and secure user management. Built with a Java Spring Boot backend and React frontend.",
    personalContribution: "Implemented the Notification Management module, developed dynamic Role Management with Spring Security, and contributed to OAuth integration improvements.",
    technologies: [
      "React.js",
      "Vite",
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "OAuth2",
      "MongoDB",
      "REST APIs",
      "Git",
      "Maven"
    ],
    keyFeatures: [
      "Notification Management module for broadcasting real-time academic updates",
      "Role-Based Access Control (RBAC) across administrative, staff, and student roles",
      "OAuth2 authentication with institutional SSO and JWT verification",
      "Scalable Spring Boot REST API architecture with Maven build tooling",
      "High performance document storage using MongoDB"
    ],
    image: "/projects/smart-campus.svg",
    githubUrl: "https://github.com/chamararusirua20s-svg/Smart-Campus",
    typeBadge: "Collaborative System",
    featured: true
  },
  {
    id: "campus-connect",
    title: "Campus Connect Platform (MERN Stack)",
    category: "Full Stack",
    shortDescription: "Centralized collaboration platform with live WebSocket notifications, email alerts, and OAuth2.",
    fullDescription: "A centralized campus collaboration platform with real-time notifications, email alerts, session reminders, file uploads, and secure authentication built on the MERN stack with GSAP visual polish.",
    personalContribution: "Engineered the core Notification Management component leveraging Socket.IO for instant live alerts and Nodemailer for automated email delivery.",
    technologies: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Express.js",
      "MongoDB",
      "JWT",
      "Socket.IO",
      "Nodemailer",
      "Google OAuth 2.0",
      "Passport.js",
      "Mongoose",
      "Axios",
      "GSAP"
    ],
    keyFeatures: [
      "Real-time instant alert broadcasting powered by Socket.IO WebSockets",
      "Automated event reminders and verification emails handled by Nodemailer",
      "Google OAuth 2.0 single sign-on with Passport.js strategy and JWT fallback",
      "Collaborative document uploads and resource sharing with Multer",
      "Fluid interactive transitions utilizing GSAP animations"
    ],
    image: "/projects/campus-connect.svg",
    githubUrl: "https://github.com/chamararusirua20s-svg",
    typeBadge: "Collaborative System",
    featured: true
  },
  {
    id: "saumya-stores",
    title: "Saumya Stores – MERN Stack Grocery E-Commerce Platform",
    category: "Web",
    shortDescription: "Complete grocery shopping portal and administrative suite with dynamic background slideshows.",
    fullDescription: "Full-stack grocery e-commerce platform with a customer shopping portal and an admin management system. Implemented JWT authentication, product/category CRUD, shopping cart, checkout workflow, order management, image upload with Multer, dynamic login/register background management with automatic slideshow, responsive UI, and RESTful APIs backed by MongoDB.",
    personalContribution: "Developed the full-stack portal including customer shopping flow, admin CRUD control panel, Multer media handling, and dynamic slideshow authentication interfaces.",
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Multer",
      "Axios",
      "REST APIs",
      "React Router DOM",
      "Git",
      "GitHub"
    ],
    keyFeatures: [
      "Dual interface: customer-facing storefront and administrative control panel",
      "Full CRUD operations for products, stock status, categories, and inventory items",
      "Secure Multer file upload handling for multi-resolution product photography",
      "Dynamic background slideshow engine for authentication screens",
      "Cart state management, checkout simulation, and order status tracking"
    ],
    image: "/projects/saumya-stores.svg",
    githubUrl: "https://github.com/Lahiru-Madhushan/itp_p",
    typeBadge: "Collaborative System",
    featured: false
  },
  {
    id: "vehicle-service-management",
    title: "Online Vehicle Service & Fuel Station Management System",
    category: "Web",
    shortDescription: "Enterprise web system for service appointment scheduling, fuel stock monitoring, and customer records.",
    fullDescription: "Web-based system to streamline service scheduling, fuel stock monitoring, and customer record management, with secure user authentication, real-time service and fuel tracking, and vehicle maintenance record handling.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "JSP",
      "Java Servlets",
      "MySQL"
    ],
    keyFeatures: [
      "Real-time fuel inventory level monitoring and replenishment alerts",
      "Automated vehicle service booking scheduling system and queue management",
      "Secure user authentication and role-based access for service attendants and managers",
      "Comprehensive vehicle maintenance and service history audit records",
      "Relational MySQL database design optimized with stored procedures"
    ],
    image: "/projects/vehicle-service.svg",
    githubUrl: "https://github.com/chamararusirua20s-svg",
    typeBadge: "Academic Project",
    featured: false
  },
  {
    id: "gofix-mobile",
    title: "GoFix – Bus Service & Repair Booking Mobile Application",
    category: "Mobile",
    shortDescription: "Native Android application for bus breakdown repair and service bookings with push notifications.",
    fullDescription: "Native Android application enabling users to book bus and repair services on demand. Implemented user authentication, service booking, profile management, push notifications, and payment functionality.",
    technologies: [
      "Kotlin",
      "Android Studio",
      "XML",
      "AndroidX",
      "Material Design",
      "View Binding"
    ],
    keyFeatures: [
      "Native Kotlin architecture built with modern Android Studio tooling",
      "Streamlined on-demand bus maintenance and emergency repair booking",
      "Real-time push notifications for technician dispatch and status tracking",
      "Material Design components utilizing View Binding for reliable UI code",
      "Integrated in-app payment processing and service receipt generation"
    ],
    image: "/projects/gofix.svg",
    githubUrl: "https://github.com/chamararusirua20s-svg",
    typeBadge: "Academic Project",
    featured: false
  },
  {
    id: "chorehub-mobile",
    title: "ChoreHub – Household Chore Management System",
    category: "Mobile",
    shortDescription: "Cross-platform household chore management mobile application with progress analytics.",
    fullDescription: "Household chore management mobile app built with React Native and Expo. Helps roommates and families coordinate task allocations, track completion streaks, and receive timely notifications.",
    personalContribution: "Developed the Progress, Notifications & Settings module: progress analytics, notification management, CRUD operations for announcements and reminders, and customizable app settings.",
    technologies: [
      "React Native",
      "Expo",
      "Node.js",
      "Express.js",
      "PostgreSQL"
    ],
    keyFeatures: [
      "Progress Analytics dashboard visualizing chore completion rates and household metrics",
      "Notification Management module with timely push alerts and recurring reminders",
      "Full CRUD functionality for household announcements and chore notices",
      "Customizable user preferences, themes, and notification schedules",
      "Node.js & Express RESTful API backed by a normalized PostgreSQL database"
    ],
    image: "/projects/chorehub.svg",
    githubUrl: "https://github.com/ishini-kavishka/ChoreHub",
    typeBadge: "Collaborative System",
    featured: true
  }
];

export const educationHistory: EducationItem[] = [
  {
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    degree: "BSc (Hons) in Information Technology",
    field: "Specializing in Information Technology",
    period: "2023 – Present",
    location: "Malabe, Sri Lanka",
    status: "Currently Reading (Undergraduate)",
    details: [
      "Acquiring strong foundation in Software Engineering principles, Data Structures & Algorithms, Object-Oriented Programming (Java, C++), and Database Systems.",
      "Hands-on architectural experience building full-stack web platforms (React, Spring Boot, MERN) and mobile applications (Kotlin, React Native).",
      "Active participant in collaborative academic software projects utilizing Git workflows, agile methodologies, and clean code principles."
    ]
  },
  {
    institution: "Mo/Malwaththawala Central College",
    degree: "G.C.E. Advanced Level",
    field: "Technology Stream",
    period: "2020 – 2023",
    location: "Monaragala, Sri Lanka",
    status: "Completed",
    details: [
      "Completed secondary education in the Technology Stream, building initial foundations in Information & Communication Technology, Engineering Technology, and Science for Technology.",
      "Demonstrated analytical problem solving and technical curiosity which sparked the transition into undergraduate Software Engineering."
    ]
  }
];

export const certificationsData: CertificationItem[] = [
  {
    title: "Connecting to a MongoDB Database Using the MongoDB Shell",
    issuer: "MongoDB",
    date: "February 2026",
    verified: true
  },
  {
    title: "Python for Beginners",
    issuer: "Centre for Open & Distance Learning (CODL), University of Moratuwa",
    date: "June 2026",
    verified: true
  },
  {
    title: "Diploma in Information Technology (DIT)",
    issuer: "ESOFT Metro Campus",
    verified: true
  },
  {
    title: "Diploma in English",
    issuer: "ESOFT Metro Campus",
    verified: true
  }
];

export const academicReferences: AcademicReference[] = [
  {
    name: "Prof. Koliya Pulasinghe",
    role: "Senior Professor",
    department: "Department of Information Technology",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    email: "koliya.p@sliit.lk",
    phone: "011 754 4105"
  },
  {
    name: "Mr. Ashvinda Iddamalgoda",
    role: "Senior Lecturer",
    department: "Department of Information Technology",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    email: "ashvinda.i@sliit.lk",
    phone: "+94 76 679 0960"
  },
  {
    name: "Mr. Nelum Amarasena",
    role: "Senior Lecturer",
    department: "Department of Information Technology",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    email: "nelum.a@sliit.lk",
    phone: "+94 71 909 6100"
  }
];
