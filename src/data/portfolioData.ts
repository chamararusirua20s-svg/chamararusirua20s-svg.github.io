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
  cvFileName: "/Chamara%20Rusiru%20Saumya.pdf",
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
    title: "Programming Languages",
    description: "Core languages for enterprise, backend and app development",
    icon: "Code2",
    skills: ["Python", "Java", "C", "C++", "JavaScript", "Kotlin", "SQL", "PHP"]
  },
  {
    title: "Frontend Development",
    description: "Modern libraries, responsive design systems, and build tooling",
    icon: "Monitor",
    skills: ["React.js", "Tailwind CSS", "HTML5", "CSS3", "Vite", "Zustand", "GSAP"]
  },
  {
    title: "Backend Development",
    description: "Server architectures, microservices, and secure RESTful APIs",
    icon: "Server",
    skills: ["Node.js", "Express.js", "Spring Boot", "Java Servlets", "REST APIs", "JWT", "Nodemailer"]
  },
  {
    title: "Mobile App Development",
    description: "Cross-platform and native mobile application engineering",
    icon: "Smartphone",
    skills: ["React Native", "Expo", "Android Studio", "Kotlin"]
  },
  {
    title: "Databases",
    description: "Relational, document, and cloud persistence data stores",
    icon: "Database",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"]
  },
  {
    title: "Software Testing & Quality Assurance",
    description: "API validation, automated testing suites, and quality assurance",
    icon: "ShieldCheck",
    skills: ["Postman", "Unit Testing", "Jest", "API Testing"]
  },
  {
    title: "Development Tools & DevOps",
    description: "Version control, build automation, containerization and IDEs",
    icon: "Wrench",
    skills: ["Git", "GitHub", "Docker", "VS Code", "Eclipse", "Maven"]
  },
  {
    title: "UI/UX Design",
    description: "User experience prototyping, wireframing, and component systems",
    icon: "Palette",
    skills: ["Figma", "Responsive Design", "Wireframing"]
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: "ai-ecommerce",
    title: "YONG SMART – E-Commerce Platform",
    category: "Full Stack",
    categories: ["Full-Stack Development", "Web Development", "E-Commerce"],
    shortDescription: "A modern full-stack fashion e-commerce platform for men, women, and kids, featuring customizable products, product discovery, shopping cart, checkout, and a comprehensive administrative management panel.",
    fullDescription: "A comprehensive full-stack fashion e-commerce platform built for men's, women's, and kids' apparel retail. The system combines a customer-facing React storefront with product browsing, collection filtering, clothing customization with PDF export, Zustand-powered cart state management, and Stripe payment processing, alongside a full administrative dashboard for product CRUD, order pipelines, supplier communication, raw material tracking, and feedback analytics. The platform integrates a Python-based AI sentiment analysis module using scikit-learn and NLTK to automatically classify customer feedback as positive, negative, or neutral, with Recharts-powered visual analytics dashboards.",
    personalContribution: "Architected and developed the full-stack MERN e-commerce platform, implementing JWT authentication with email verification, product management with Cloudinary media uploads, Zustand cart state management, Stripe payment integration, clothing customization with PDF generation, supplier email communication via Nodemailer, and integration of the Python-based AI sentiment analysis module.",
    myRoleAndContributions: [
      "Built the responsive React and Vite storefront with Tailwind CSS, implementing product collections for men's, women's, and kids' apparel with dynamic filtering and search.",
      "Engineered secure JWT authentication with bcrypt password hashing, role-based access control (Admin/Customer), and automated email verification via Nodemailer and Mailtrap.",
      "Implemented the clothing customization module allowing customers to personalize products with size, color, and style options, generating downloadable PDF summaries via jsPDF.",
      "Developed the Stripe payment integration with payment intents and webhook handling for real-time transaction status updates.",
      "Built the comprehensive admin dashboard with product CRUD, order management pipelines, supplier communication, raw material inventory tracking, and Recharts analytics.",
      "Integrated the Python-based AI sentiment analysis system using scikit-learn and NLTK, connecting it to the feedback management module for automated review classification."
    ],
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Zustand",
      "Stripe",
      "Nodemailer",
      "Multer",
      "Cloudinary",
      "Python",
      "Recharts",
      "REST API"
    ],
    keyFeatures: [
      "Fashion storefront with men's, women's, and kids' collections and product discovery",
      "Clothing customization with personalized options and PDF export",
      "Zustand-powered shopping cart with dynamic state management",
      "Stripe payment gateway with webhook-based transaction tracking",
      "AI sentiment analysis on customer feedback using Python ML pipeline",
      "Comprehensive admin dashboard with product, order, and supplier management"
    ],
    verifiedFeatures: [
      {
        icon: "ShoppingBag",
        title: "Online Fashion Store",
        description: "Modern responsive storefront with curated collections for men's, women's, and kids' apparel, featuring dynamic hero banners and promotional sections."
      },
      {
        icon: "Shirt",
        title: "Product Collections",
        description: "Organized category browsing with dedicated men's, women's, and kids' clothing collections, each with filtering and product detail views."
      },
      {
        icon: "SlidersHorizontal",
        title: "Product Customization",
        description: "Interactive clothing customization module enabling customers to personalize products with size, color, and style options, with jsPDF-generated specification sheets."
      },
      {
        icon: "Search",
        title: "Product Discovery",
        description: "Full-text product search and category-based filtering for fast product discovery across the entire apparel catalog."
      },
      {
        icon: "ShoppingCart",
        title: "Cart Management",
        description: "Zustand-powered reactive shopping cart with quantity adjustments, persistent session state, and dynamic subtotal calculations."
      },
      {
        icon: "CreditCard",
        title: "Checkout and Payments",
        description: "Secure Stripe payment gateway integration with payment intents, real-time webhook-driven transaction confirmations, and order finalization."
      },
      {
        icon: "LayoutDashboard",
        title: "Admin Dashboard",
        description: "Comprehensive administrative control center with Recharts analytics, real-time order metrics, product statistics, and feedback sentiment summaries."
      },
      {
        icon: "Package",
        title: "Product & Inventory Management",
        description: "Full CRUD operations for clothing products with Cloudinary media uploads, category assignments, pricing, and stock quantity tracking."
      },
      {
        icon: "ClipboardList",
        title: "Order Management",
        description: "End-to-end order processing pipeline with status tracking, order detail views, and PDF invoice generation via jsPDF."
      },
      {
        icon: "BrainCircuit",
        title: "AI Sentiment Analysis",
        description: "Python-based machine learning pipeline using scikit-learn and NLTK that automatically classifies customer feedback sentiment as positive, negative, or neutral."
      }
    ],
    problemStatement: "Fashion e-commerce businesses need an integrated platform that goes beyond basic product listing — requiring customizable product options, intelligent customer feedback analysis, and comprehensive back-office tools for inventory, orders, suppliers, and raw materials, all while maintaining a modern, responsive shopping experience.",
    proposedSolution: "YONG SMART delivers a unified MERN stack platform combining a polished customer storefront with clothing customization capabilities, Stripe payment processing, and an AI-powered feedback analysis system, alongside a full administrative suite for product management, order pipelines, supplier communication, and inventory tracking.",
    systemArchitecture: [
      {
        title: "Frontend Client Layer",
        description: "Single Page Application built with React 19, Vite, and Tailwind CSS. Uses Zustand for global state management, React Router for navigation, Recharts for analytics visualizations, and Lucide/HeroIcons for UI elements.",
        components: ["React.js & Vite SPA", "Tailwind CSS Design System", "Zustand State Management", "React Router DOM", "Recharts Analytics", "jsPDF Export"]
      },
      {
        title: "Backend API Layer",
        description: "RESTful server built on Node.js and Express.js with modular controller architecture. Implements JWT authentication, Nodemailer email delivery, Multer & Cloudinary media uploads, Stripe payment webhooks, and Python sentiment analysis integration.",
        components: ["Node.js & Express.js REST API", "JWT Auth & bcrypt", "Nodemailer & Mailtrap", "Multer & Cloudinary", "Stripe Webhooks", "Python ML Integration"]
      },
      {
        title: "Data & AI Layer",
        description: "MongoDB NoSQL database with Mongoose ODM for Users, Products, Orders, Payments, Feedback, Customizations, Suppliers, and Raw Materials. Python ML component with scikit-learn and NLTK for sentiment classification.",
        components: ["MongoDB & Mongoose", "Python scikit-learn", "NLTK NLP Pipeline", "Trained Sentiment Model", "Cloudinary Media CDN"]
      }
    ],
    challengesAndSolutions: [
      {
        challenge: "Integrating a Python-based machine learning sentiment analysis module with a Node.js Express backend for real-time feedback classification.",
        solution: "Architected a process integration pattern connecting the Python scikit-learn/NLTK pipeline with the Node.js backend, enabling automated sentiment scoring on each feedback submission with pre-trained model serialization via Pickle."
      },
      {
        challenge: "Implementing a flexible product customization system that generates downloadable specification documents for personalized clothing orders.",
        solution: "Built a customization module with dynamic form inputs for size, color, and style preferences, integrated with jsPDF for client-side PDF generation of customization summaries."
      },
      {
        challenge: "Managing complex multi-entity state across product catalog, shopping cart, user authentication, and admin operations in a single-page application.",
        solution: "Adopted Zustand for lightweight, scalable global state management with separate stores for user authentication, cart operations, and admin data, replacing heavy Redux boilerplate."
      },
      {
        challenge: "Handling media uploads for product images across a distributed architecture with reliable CDN delivery.",
        solution: "Integrated Multer with Cloudinary's storage adapter for seamless multipart file upload streaming, automatic image optimization, and CDN-backed delivery URLs."
      }
    ],
    image: "/projects/yong-smart-cover.png",
    githubUrl: "https://github.com/chamararusirua20s-svg",
    typeBadge: "Collaborative System",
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
    category: "Full Stack",
    categories: ["Web Development", "Full-Stack Development", "E-Commerce"],
    shortDescription: "A modern full-stack grocery e-commerce platform featuring an interactive storefront, user authentication, email OTP verification, product browsing, shopping cart, checkout, and a comprehensive administrative dashboard.",
    fullDescription: "A production-ready full-stack grocery e-commerce web platform engineered for grocery retail operations in Wellawaya, Sri Lanka. The system unifies a high-performance customer-facing shopping experience with a comprehensive back-office administrative operations suite. Built on the MERN stack with modern Vite tooling and Tailwind CSS, it incorporates secure JWT authentication, automated 6-digit email OTP verification via Nodemailer, dynamic category filtering and product search, interactive shopping cart with live subtotal calculation, flexible checkout supporting Stripe payments and Cash on Delivery with delivery vs. store pickup options, and an executive administration dashboard equipped with real-time revenue analytics and automated low-stock inventory threshold tracking.",
    personalContribution: "Architected and implemented the end-to-end full-stack MERN grocery platform, featuring secure JWT authentication with automated Nodemailer email OTP verification, a reactive customer storefront with product filtering, shopping cart state management, checkout with Stripe and Cash on Delivery, and an administrative control panel with Chart.js sales analytics, product/category CRUD, and Multer-powered image upload handling.",
    myRoleAndContributions: [
      "Architected the modular Express.js and Node.js RESTful API backend, implementing robust controller-service patterns and MongoDB Mongoose schemas for Users, Products, Categories, Orders, and Content.",
      "Engineered secure stateless authentication using JSON Web Tokens (JWT) and bcrypt password encryption, coupled with automated 6-digit OTP verification and password recovery powered by Nodemailer.",
      "Developed the responsive React and Vite customer storefront with Tailwind CSS, featuring fast product search, category navigation, dynamic promotional hero sliders, and responsive cart drawer state.",
      "Implemented a multi-step checkout workflow with flexible delivery options (Doorstep Delivery vs. Store Pickup) and integrated Stripe payment processing alongside Cash on Delivery.",
      "Designed and developed the executive administrative control center with Chart.js data visualizations for real-time sales KPIs, order fulfillment status pipelines, customer records, and inventory threshold alerts.",
      "Configured Multer multipart storage streams for high-resolution product photography and promotional banner assets with MIME type and payload size validation."
    ],
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Nodemailer",
      "Multer",
      "REST API",
      "Stripe",
      "Chart.js"
    ],
    keyFeatures: [
      "Interactive customer grocery storefront with responsive category filtering & instant cart",
      "Dual-role authentication with secure JWT tokens and role-based route guards",
      "Automated Nodemailer 6-digit email OTP account verification & recovery",
      "Flexible checkout supporting Stripe cards, Cash on Delivery, & store pickup",
      "Comprehensive Admin Dashboard with sales analytics and order pipelines",
      "Granular inventory management with low-stock alerts and barcode support"
    ],
    verifiedFeatures: [
      {
        icon: "ShoppingCart",
        title: "Online Grocery Shopping",
        description: "Dynamic reactive cart management with instant quantity updates, real-time subtotal computation, and persistent session state."
      },
      {
        icon: "ShieldCheck",
        title: "User Authentication",
        description: "Secure stateless JWT authentication, bcrypt password hashing, and role-based route guards separating customer and admin workspaces."
      },
      {
        icon: "MailCheck",
        title: "Email OTP Verification",
        description: "Automated 6-digit one-time passcode generation and transmission via Nodemailer for account activation and verification."
      },
      {
        icon: "KeyRound",
        title: "Password Recovery",
        description: "Secure forgotten password recovery pipeline with encrypted OTP verification, time-limited token expiry, and password reset."
      },
      {
        icon: "Search",
        title: "Product Search and Filtering",
        description: "High-speed product discovery with real-time text query search, hierarchical category filters (Vegetables, Fruits, Groceries), and price sorting."
      },
      {
        icon: "CreditCard",
        title: "Checkout Process",
        description: "Multi-step checkout workflow with Stripe payment gateway card processing and Cash on Delivery (COD) flexibility."
      },
      {
        icon: "Truck",
        title: "Delivery and Store Pickup",
        description: "Fulfillment flexibility enabling customers to select between doorstep scheduled delivery and direct retail store pickup."
      },
      {
        icon: "LayoutDashboard",
        title: "Admin Dashboard",
        description: "Executive command center displaying real-time revenue KPIs, total order tallies, registered customer growth, and inventory alerts."
      },
      {
        icon: "Package",
        title: "Inventory Management",
        description: "Granular product catalog management with stock quantity tracking, barcode support, category assignments, and low-stock warnings."
      },
      {
        icon: "ChartBar",
        title: "Sales Analytics",
        description: "Interactive visual sales performance reporting and revenue charts powered by Chart.js for data-driven store decisions."
      },
      {
        icon: "Users",
        title: "Customer Management",
        description: "Administrative user directory with registered customer profiles, purchase history audit logs, and account privilege controls."
      },
      {
        icon: "Settings",
        title: "Content Management",
        description: "Dynamic promotional banner management, seasonal discounts, offer updates, and authentication screen slideshow controls."
      }
    ],
    problemStatement: "Local retail grocery stores often struggle to expand beyond physical foot traffic, facing operational hurdles such as manual stock counting discrepancies, lack of real-time sales visibility, and the inability to offer modern online convenience—such as scheduled doorstep delivery and cashless checkout—to their local neighborhood customer base.",
    proposedSolution: "Saumya Stores bridges this digital divide by delivering a unified, high-performance MERN stack platform. It provides an intuitive, mobile-friendly digital storefront for local customers with email OTP verification, live inventory availability, and flexible payment/fulfillment choices, paired with an executive admin suite that gives store managers real-time control over sales, stock alerts, and promotional content.",
    systemArchitecture: [
      {
        title: "Frontend Client Layer (SPA)",
        description: "High-performance Single Page Application built with React and Vite. Employs Tailwind CSS for modern responsive styling, Framer Motion for micro-interactions, Lucide icons, and Chart.js for executive analytics.",
        components: ["React.js & Vite SPA", "Tailwind CSS Design System", "Framer Motion Transitions", "React Context (Auth & Cart)", "Chart.js Analytics", "Responsive Mobile Layouts"]
      },
      {
        title: "Backend API & Middleware Layer",
        description: "RESTful server built on Node.js and Express.js. Implements custom JWT authentication and authorization middleware, Nodemailer transactional email delivery, Multer media file streaming, and Stripe payment webhooks.",
        components: ["Node.js & Express.js REST API", "Stateless JWT Auth Guard", "Nodemailer OTP Email Engine", "Multer Multipart Media Streaming", "Stripe API Integration", "Helmet & Morgan Security"]
      },
      {
        title: "Data Persistence & Storage Layer",
        description: "Scalable MongoDB NoSQL database utilizing Mongoose ODM schemas with built-in data validation, compound indexes for rapid search, and ACID transactions for order workflows.",
        components: ["MongoDB Document Database", "Mongoose Schema Models", "Media Asset Storage (Uploads)", "Data Seeder Scripts", "Atomic Inventory Decrements"]
      }
    ],
    screenshots: [
      {
        url: "/projects/saumya-stores/hero-storefront.png",
        title: "Interactive Grocery Storefront",
        caption: "Modern responsive homepage featuring seasonal produce banners, category navigation pills, and promotional callouts."
      },
      {
        url: "/projects/saumya-stores/product-catalog.png",
        title: "Product Catalog & Filtering",
        caption: "Dynamic catalog view with real-time category filtering, search, pricing details, and instant cart additions."
      },
      {
        url: "/projects/saumya-stores/shopping-cart.png",
        title: "Interactive Shopping Cart",
        caption: "Slide-out cart drawer with dynamic subtotal computation, quantity adjustments, and one-click checkout trigger."
      },
      {
        url: "/projects/saumya-stores/checkout-process.png",
        title: "Delivery & Payment Checkout",
        caption: "Streamlined checkout allowing customers to select doorstep delivery or store pickup with Stripe & COD options."
      },
      {
        url: "/projects/saumya-stores/admin-dashboard.png",
        title: "Executive Admin Dashboard",
        caption: "Comprehensive operational command center with real-time revenue tracking, order pipelines, and inventory alerts."
      },
      {
        url: "/projects/saumya-stores/inventory-management.png",
        title: "Inventory & Stock Management",
        caption: "Granular product catalog management with stock quantity tracking, barcode support, and low-stock alerts."
      },
      {
        url: "/projects/saumya-stores/customer-auth.png",
        title: "Secure Customer Authentication",
        caption: "Modern sign-in interface with encrypted JWT credentials and dynamic branded visual backgrounds."
      },
      {
        url: "/projects/saumya-stores/email-otp-verification.png",
        title: "Email OTP Verification",
        caption: "Automated 6-digit one-time passcode verification powered by Nodemailer for account activation and recovery."
      }
    ],
    challengesAndSolutions: [
      {
        challenge: "Real-time inventory synchronization to prevent ordering out-of-stock items during concurrent customer checkouts.",
        solution: "Implemented atomic database stock decrements and conditional check validations on checkout initiation, with real-time stock status flags ('In Stock' vs. 'Out of Stock') reflected across the catalog."
      },
      {
        challenge: "Secure user verification without relying on costly commercial SMS gateway subscriptions for local shoppers.",
        solution: "Engineered an automated 6-digit email OTP generation and validation pipeline utilizing Nodemailer with encrypted verification tokens and time-based expiration windows."
      },
      {
        challenge: "Accommodating diverse local customer preferences for both digital card payments and cash settlement upon delivery.",
        solution: "Architected a dual-payment checkout workflow supporting Stripe card processing alongside Cash on Delivery, combined with flexible order fulfillment (doorstep delivery or in-store pickup)."
      },
      {
        challenge: "Managing multi-format product imagery and promotional banner uploads without degrading frontend rendering performance.",
        solution: "Integrated Multer multipart streaming with strict file type and size validation, paired with responsive image sizing and lazy loading on the client."
      }
    ],
    image: "/projects/saumya-stores-cover.png",
    githubUrl: "https://github.com/chamararusirua20s-svg/Saumya-Stores.git",
    typeBadge: "Collaborative System",
    featured: true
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
    categories: ["Mobile Application", "Collaborative System", "UI/UX Design", "Full-Stack Development"],
    shortDescription: "A cross-platform mobile application designed to simplify household chore management through task assignment, family scheduling, progress tracking, notifications, and reminders.",
    fullDescription: "ChoreHub is a collaborative cross-platform mobile application built with React Native and Expo, designed to bring structure and harmony to household chore management. The app enables family members and housemates to register and manage individual profiles, assign and track chores across a shared household, view a unified family scheduling calendar, receive intelligent push notifications and reminders, and monitor personal and household-wide progress analytics. The backend is powered by a Node.js and Express RESTful API connected to a PostgreSQL relational database, handling user management, chore assignment, scheduling, and notification delivery.",
    personalContribution: "Developed the Progress, Notifications & Settings module, focusing on progress analytics, notification management, and application settings.",
    myRoleAndContributions: [
      "Engineered the Progress Analytics module, delivering a comprehensive dashboard visualizing individual and household-wide chore completion rates, streaks, and performance metrics using chart-based data visualizations.",
      "Built the Notification Management system, implementing timely push alerts and recurring reminder scheduling for chore deadlines and household announcements.",
      "Implemented full CRUD operations for household announcements and chore notices, enabling administrators to broadcast and manage household-wide messages.",
      "Developed the Application Settings module with customizable user preferences including notification schedules, theme options, and account management controls."
    ],
    technologies: [
      "React Native",
      "Expo",
      "Node.js",
      "Express.js",
      "PostgreSQL"
    ],
    keyFeatures: [
      "Cross-platform mobile app supporting both iOS and Android via Expo",
      "Task assignment and chore management with priority and category tagging",
      "Family scheduling calendar with shared household visibility",
      "Progress analytics dashboard with completion rates and streaks",
      "Push notifications and smart recurring reminders for chore deadlines"
    ],
    verifiedFeatures: [
      {
        icon: "UserRound",
        title: "Authentication & User Profile",
        description: "Secure user registration, login, and profile management with role-based access for household administrators and members."
      },
      {
        icon: "ListTodo",
        title: "Chore Management",
        description: "Create, assign, edit, and delete household chores with priority levels, categories, deadlines, and completion status tracking."
      },
      {
        icon: "UsersRound",
        title: "Family Collaboration",
        description: "Multi-member household support allowing task delegation, responsibility sharing, and collaborative household coordination."
      },
      {
        icon: "CalendarDays",
        title: "Family Scheduling",
        description: "Shared household calendar providing a unified view of all upcoming chores, assignments, and recurring task schedules."
      },
      {
        icon: "ChartNoAxesCombined",
        title: "Progress Analytics",
        description: "Comprehensive analytics dashboard visualizing individual and household-wide chore completion rates, streaks, and performance trends."
      },
      {
        icon: "BellRing",
        title: "Notifications & Reminders",
        description: "Smart push notification system with configurable recurring reminders ensuring chore deadlines are never missed."
      },
      {
        icon: "CircleCheck",
        title: "Task Completion Tracking",
        description: "Real-time task status updates allowing members to mark chores complete, track progress, and maintain accountability."
      },
      {
        icon: "Settings",
        title: "Application Settings",
        description: "Customizable user preferences including notification schedules, theme selection, account management, and household configuration."
      }
    ],
    problemStatement: "Household chore coordination among family members or housemates is a persistent source of friction — tasks go unnoticed, responsibilities are unevenly distributed, and there is no transparent way to track who has done what, when, and how consistently.",
    proposedSolution: "ChoreHub delivers a structured mobile-first solution that centralizes chore assignment, shared calendar visibility, and progress tracking in a single cross-platform app. By adding intelligent notifications and progress analytics, it transforms household coordination from a source of conflict into a transparent, collaborative routine.",
    systemArchitecture: [
      {
        title: "Mobile Client (React Native + Expo)",
        description: "Cross-platform mobile SPA built with React Native and Expo, providing a consistent UI/UX across iOS and Android. Features screen-based navigation, local state management, and push notification integration.",
        components: ["React Native Screens", "Expo Push Notifications", "React Navigation", "Axios HTTP Client", "Progress Charts"]
      },
      {
        title: "Backend API (Node.js + Express)",
        description: "RESTful API server built with Node.js and Express.js handling authentication, chore CRUD, scheduling, notifications, and progress analytics with structured controller-route architecture.",
        components: ["Express.js REST API", "JWT Authentication", "Role-Based Access Control", "Notification Scheduler", "CRUD Controllers"]
      },
      {
        title: "Data Layer (PostgreSQL)",
        description: "Normalized relational PostgreSQL database storing users, households, chores, assignments, schedules, and notification preferences with referential integrity constraints.",
        components: ["PostgreSQL Database", "Relational Schema", "Household Model", "Chore Assignment Tables", "Schedule Records"]
      }
    ],
    challengesAndSolutions: [
      {
        challenge: "Designing a progress analytics system that meaningfully represents both individual and collective household chore completion without overwhelming users with data.",
        solution: "Developed a tiered analytics dashboard with high-level household summary metrics at the top and drill-down individual performance charts below, using completion rate percentages, streak counters, and category breakdowns."
      },
      {
        challenge: "Implementing reliable recurring reminders for chore deadlines across different device platforms and notification permission states.",
        solution: "Leveraged Expo's push notification infrastructure with server-side scheduling via Node.js, storing notification preferences in PostgreSQL and dispatching reminders through the Expo notification service with platform-appropriate permission handling."
      },
      {
        challenge: "Coordinating a collaborative multi-member development workflow while maintaining module ownership clarity across a shared codebase.",
        solution: "Adopted a modular component architecture with clearly defined module boundaries (Auth, Chores, Scheduling, Progress, Notifications, Settings), enabling parallel development with minimal merge conflicts."
      }
    ],
    image: "/projects/chorehub-cover.png",
    githubUrl: "https://github.com/ishini-kavishka/ChoreHub",
    typeBadge: "Collaborative System",
    featured: true
  }
];

export const educationHistory: EducationItem[] = [
  {
    institution: "SLIIT (Sri Lanka Institute of Information Technology)",
    degree: "BSc (Hons) in Information Technology",
    field: "Specializing in Information Technology",
    period: "2023 – Present",
    location: "Malabe, Sri Lanka",
    status: "Currently Studying",
    shortStatus: "Undergraduate · Currently Studying",
    logo: "/education/sliit-logo.png",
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
    shortStatus: "Completed",
    logo: "/education/school-logo.png",
    details: [
      "Completed secondary education in the Technology Stream, building initial foundations in Information & Communication Technology, Engineering Technology, and Science for Technology.",
      "Demonstrated analytical problem solving and technical curiosity which sparked the transition into undergraduate Software Engineering."
    ]
  }
];

export const certificationsData: CertificationItem[] = [
  {
    id: "mongodb-shell",
    title: "Connecting to a MongoDB Database Using the MongoDB Shell",
    issuer: "MongoDB",
    date: "February 2026",
    verified: true,
    image: "/certificates/mongodb-certificate.png",
    credentialId: "MDBrggo7x33w5",
    type: "Database & Cloud",
    orientation: "landscape"
  },
  {
    id: "python-beginners",
    title: "Python for Beginners",
    issuer: "Centre for Open & Distance Learning (CODL), University of Moratuwa",
    date: "June 2026",
    verified: true,
    image: "/certificates/python-beginners-uom.png",
    verificationCode: "42uxnkj61U",
    verificationUrl: "https://open.uom.lk/verify",
    type: "Programming & Algorithms",
    orientation: "landscape"
  },
  {
    id: "diploma-it",
    title: "Diploma in Information Technology (DITEC)",
    issuer: "ESOFT Metro Campus • Pearson Assured",
    date: "June 2019",
    verified: true,
    image: "/certificates/diploma-in-it-esoft.png",
    credentialId: "93104A:DNF51 :LH91017: 000265826",
    type: "Information Technology",
    orientation: "portrait"
  },
  {
    id: "diploma-english",
    title: "Diploma in English (DIE)",
    issuer: "ESOFT Metro Campus • Pearson Assured",
    date: "June 2019",
    verified: true,
    image: "/certificates/diploma-in-english-esoft.png",
    credentialId: "93104A:KYC06 :LH88757: 000266241",
    type: "Professional Communication",
    orientation: "portrait"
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
