import { ProfileData } from './types';
import backtotripIcon from '../assets/images/backtotrip/icon.svg';
import backtotripWordmark from '../assets/images/backtotrip/wordmark.svg';
import appdropIcon from '../assets/images/appdrop/icon.svg';
import parchaIcon from '../assets/images/parcha/icon.svg';
import receditLight from '../assets/images/recedit/wordmark-light.svg';
import receditDark from '../assets/images/recedit/wordmark-dark.svg';
import wifiMirrorIcon from '../assets/images/wifi-mirror/icon.svg';

const BACKTOTRIP_LOGO = [backtotripIcon];

// Content follows the resume on Google Drive (linked as `resume` below).
export const profileData: ProfileData = {
  name: "Navneet Prajapati",
  role: "SDE 1 at Internshala · Full Stack Flutter Developer",
  about: [
    "Full Stack Flutter Developer with 3 years of experience (2.5 years full-time) building Android and iOS apps with Riverpod, BLoC and Clean Architecture. At Internshala I built the iOS Flutter app from the ground up and integrated Flutter into the native Android app using Add-to-App.",
    "I also build my own products. I'm the founder of BackToTrip (backtotrip.com), a SaaS for tour operators, and built it entirely myself: Python backend, Flutter app and web app, and the Next.js website. It's live, with the app on Google Play.",
    "Before Internshala I built Flutter apps and Go and Node.js backends for startups in the Netherlands, Canada and India, published apps and a package on pub.dev, and I've made 80+ tech videos on my YouTube channel, AsyncApp.",
  ],
  openToWork: true,
  spotlight: {
    name: "BackToTrip",
    logo: BACKTOTRIP_LOGO,
    url: "https://www.backtotrip.com/",
    storeUrl: "https://play.google.com/store/apps/details?id=com.backtotrip.app",
    text: "SaaS for tour operators: shareable, interactive trip links instead of PDF itineraries. As founder I built all of it myself: Python backend, Flutter app and web app, and the Next.js website.",
  },
  location: "Gurugram, Haryana",
  phone: "+91 7271088606",
  email: "navneetprajapati26@gmail.com",
  linkedin: "https://www.linkedin.com/in/navneetprajapati26/",
  github: "https://github.com/navneetprajapati26",
  youtube: "https://www.youtube.com/@asyncapp",
  resume: "https://drive.google.com/file/d/1foiNhoqwHuShzMlIpQY89MqgwZCi8fsG/view?usp=sharing",
  cv: "https://drive.google.com/file/d/1osOOCtfIhHfsa8BBzlGmxmx8seuQ-GLc/view?usp=sharing",

  education: [
    {
      institution: "Rajkiya Engineering College Sonbhadra",
      degree: "B.Tech in Computer Science",
      duration: "Jul 2020 - Jul 2024",
      location: "Sonbhadra, India"
    },
    {
      institution: "SDS Intercollege Varanasi",
      degree: "Intermediate (PCM)",
      duration: "2018 -- 2020",
      location: "Varanasi, India"
    }
  ],

  coursework: [
    "Data Structures & Algorithms",
    "Mobile App Development",
    "UI/UX Design Principles",
    "Software Architecture",
    "REST API Development",
    "Cross-platform Development",
    "State Management Patterns",
    "Database Systems"
  ],

  technicalSkills: [
    { category: "Languages", items: ["Dart", "Kotlin", "Java", "Swift", "Python", "Go", "JavaScript"] },
    {
      category: "Flutter",
      items: ["Riverpod", "BLoC/Cubit", "Provider", "GetX", "GoRouter", "Dio", "Platform Channels", "Add-to-App", "CustomPainter", "Animations", "Responsive UI", "Isolates", "DevTools Profiling"]
    },
    {
      category: "Android",
      items: ["Android SDK", "Jetpack Compose", "Hilt", "MVVM", "MVP", "Coroutines", "Flow", "ViewModel", "LiveData", "Room", "Retrofit", "Material Design", "Gradle"]
    },
    { category: "iOS", items: ["SwiftUI", "UIKit", "Xcode", "CocoaPods", "TestFlight"] },
    { category: "Web", items: ["Next.js", "Flutter Web"] },
    {
      category: "Backend",
      items: ["Python", "Go", "Gin", "GORM", "Node.js", "Express.js", "PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "Firebase", "AWS (Lambda, Cognito, API Gateway, S3)", "Serverless Framework"]
    },
    {
      category: "Data & Architecture",
      items: ["Clean Architecture", "REST APIs", "GraphQL", "SQLite (Sqflite)", "Hive", "Offline-first Sync"]
    },
    {
      category: "Tools & Release",
      items: ["Git", "GitHub", "GitHub Actions (CI/CD)", "Linux", "Firebase", "Crashlytics", "Play Store", "Claude Code", "Cursor", "MCP"]
    },
    { category: "Developer Tools", items: ["Android Studio", "VS Code", "GoLand", "IntelliJ", "Xcode"] }
  ],

  experiences: [
    {
      company: "BackToTrip",
      logo: BACKTOTRIP_LOGO,
      link: "https://www.backtotrip.com/",
      position: "Founder",
      duration: "Apr 2026 - Present",
      location: "Gurugram, India",
      remote: true,
      description: [
        "Founded BackToTrip and built the whole product myself: the Python backend, the Flutter mobile and web apps, and the Next.js website.",
        "SaaS for tour operators that replaces PDF itineraries with shareable, interactive trip links their customers open on any device.",
        "Role-based access for operator teams and a lead pipeline to track enquiries from first contact to booking.",
        "Shipped to production: the website is live at backtotrip.com and the app is live on Google Play."
      ],
      technologies: "Python, Flutter, Riverpod, Flutter Web, Next.js"
    },
    {
      company: "Internshala",
      link: "https://internshala.com/",
      position: "SDE 1",
      duration: "Apr 2026 - Present",
      location: "Gurugram, India",
      description: [
        "Built a custom in-app Flutter video player with adaptive playback, custom controls and buffering optimizations for course content.",
        "Own the Flutter LiveKit integration for real-time audio/video on the AI Interview platform, powering live mock interviews on a platform with 5M+ students."
      ],
      technologies: "Flutter, LiveKit, Riverpod"
    },
    {
      company: "Internshala",
      link: "https://internshala.com/",
      position: "Associate Software Engineer",
      duration: "Aug 2024 - Apr 2026",
      location: "Gurugram, India",
      description: [
        "Architected the iOS Flutter app from the ground up using Riverpod and Clean Architecture (Repository Pattern, Use Cases, Domain-Driven Design), reducing feature delivery time by 30% while scaling to 5M+ users.",
        "Architected a reusable Flutter module with Add-to-App for the training platform, eliminating 90% code duplication across Java Android and Flutter codebases.",
        "Migrated a major native Android module to MVP, making it testable and 28% faster to update.",
        "Built a reusable UI component library adopted across 5 major modules, cutting duplicate UI code by 47%.",
        "Designed offline-first background sync with Sqflite and a centralized Dio cookie manager, reducing app load time by 25%.",
        "Created a background API calling system with retry mechanisms.",
        "Implemented a complex purchase flow with proper state handling and error recovery.",
        "Improved app stability from 77% to 96% through Crashlytics-driven monitoring and fixes.",
        "Integrated MoEngage and Firebase push and in-app notifications, increasing user engagement by 22%."
      ],
      technologies: "Flutter, Riverpod, Clean Architecture, Add-to-App, Java, Sqflite, Dio, Crashlytics, MoEngage, iOS Development, REST APIs"
    },
    {
      company: "Internshala",
      link: "https://internshala.com/",
      position: "SDE Intern",
      duration: "Feb 2024 - Aug 2024",
      location: "Gurugram, India",
      description: [
        "Shipped Flutter screens and reusable Riverpod widgets through Git-based workflows and code reviews.",
        "Promoted to a full-time role on the strength of my Flutter work."
      ],
      technologies: "Flutter, Riverpod, Git"
    },
    {
      company: "Visario",
      link: "https://www.myvisario.com/",
      position: "App Developer (Full Stack)",
      duration: "Sep 2023 - Feb 2024",
      location: "Amsterdam, Netherlands",
      remote: true,
      description: [
        "Developed the Flutter app for a visa automation platform serving 5.4K+ production users, with a Go backend.",
        "Implemented a multi-step onboarding flow with form validation, image uploads and document processing.",
        "Built responsive, adaptive UI that works across mobile, tablet and web.",
        "Integrated the Razorpay payment gateway, including payment flows, transaction handling and receipt generation.",
        "Used Riverpod for state management, keeping UI and business logic cleanly separated."
      ],
      technologies: "Flutter (Riverpod), Go, AWS (Cognito, Lambda, API Gateway, DynamoDB, S3), RESTful APIs, Razorpay"
    },
    {
      company: "Subspace",
      link: "https://subspace.money/",
      position: "SDE Intern",
      duration: "Jan 2023 - Sep 2023",
      location: "Bengaluru, India",
      remote: true,
      description: [
        "Built features for a 100K+ user app with BLoC and GraphQL, developing 10+ reusable components and optimizing queries and caching.",
        "Created complex UI animations and transitions.",
        "Optimized app performance through widget rebuild optimization and memory management."
      ],
      technologies: "Flutter (Bloc), Flutter Animation, GraphQL, Node.js"
    },
    {
      company: "AsyncApp",
      link: "https://www.youtube.com/@asyncapp",
      position: "Flutter and Full-Stack Educator",
      duration: "Feb 2023 - Present",
      location: "YouTube",
      remote: true,
      description: [
        "Created 80+ full-length tech videos, including Flutter tutorials.",
        "Teach Flutter state management, app architecture, animations, custom painters and complex widgets.",
        "Tutorial series on connecting Flutter to Go and Node.js backends.",
        "Cover deployment and cloud integration with AWS and Firebase."
      ],
      technologies: "Flutter, Go, Node.js, AWS, Firebase"
    },
    {
      company: "GradClabs",
      link: "https://gradclubs.app/",
      position: "Flutter Developer Internship",
      duration: "Jun 2023 - Aug 2023",
      location: "Canada",
      remote: true,
      description: [
        "Developed responsive Flutter web application with adaptive layouts for different screen sizes",
        "Implemented complete chatbot system with natural language processing integration",
        "Created WhatsApp automation system for user notifications and engagement",
        "Built and deployed application using Firebase for authentication, database, and hosting"
      ],
      technologies: "Flutter (Provider), Node.js, AWS (EC2), Firebase (Functions, Hosting, Storage)"
    },
    {
      company: "Sofodel",
      link: "https://www.sofodel.com/",
      position: "Flutter Developer Internship",
      duration: "Oct 2022 - Jun 2023",
      location: "Delhi, India",
      remote: true,
      description: [
        "Designed and implemented UI components following material design guidelines",
        "Built responsive layouts that adapt to different screen sizes and orientations",
        "Collaborated in cross-functional teams for application development and deployment",
        "Utilized Provider and GetX state management solutions for various applications"
      ],
      technologies: "Flutter (Provider, GetX), Node.js, RESTful APIs"
    }
  ],

  youtubeChannel: {
    name: "AsyncApp",
    handle: "@asyncapp",
    url: "https://www.youtube.com/@asyncapp",
    description:
      "80+ full-length tech videos: Flutter tutorials, state management, app architecture, animations, and connecting Flutter to Go and Node.js backends on AWS and Firebase.",
    topics: ["Flutter", "State management", "App architecture", "Animations", "Go", "Node.js", "AWS", "Firebase"],
    subscribers: "",
    // Add videos here. Only the id (or full YouTube link) and title are required.
    // Example: { id: "https://youtu.be/abcDEF12345", title: "Riverpod in 20 minutes", published: "Mar 2025", views: "12K views" },
    videos: [],
  },

  projects: [
    {
      title: "BackToTrip",
      card: { color: "#ffe49b", summary: "Trip links for tour operators", wordmark: backtotripWordmark },
      logo: BACKTOTRIP_LOGO,
      link: "https://www.backtotrip.com/",
      duration: "Apr 2026 - Present",
      technologies: "Python, Flutter, Riverpod, Flutter Web, Next.js",
      description: [
        "Founder. I built the whole product myself: Python backend, Flutter app and web app, Next.js website.",
        "SaaS for tour operators that replaces PDF itineraries with shareable, interactive trip links.",
        "Role-based access for operator teams and a lead pipeline to track enquiries.",
        "Live in production: backtotrip.com and the app on Google Play."
      ],
      liveLink: "https://www.backtotrip.com/",
      storeLink: "https://play.google.com/store/apps/details?id=com.backtotrip.app",
      featured: true,
      platform: "Live"
    },
    {
      title: "RECedit",
      card: { color: "#ffb2fc", summary: "Record and edit tutorials" },
      wordmark: { light: receditLight, dark: receditDark },
      link: "https://github.com/navneetprajapati26/rec-edit",
      duration: "Dec 2026 - Present",
      technologies: "Flutter, Riverpod, Swift, MCP, Next.js",
      description: [
        "Free, open-source studio for recording your screen, camera and voice, then cutting the take on a timeline.",
        "Exports tutorials, full-length videos, reels and shorts. Runs on macOS, Android and in the browser."
      ],
      liveLink: "https://navneetprajapati26.github.io/rec-edit/",
      storeLink: "https://github.com/navneetprajapati26/rec-edit",
      featured: true,
      platform: "Open source"
    },
    {
      title: "AppDrop",
      card: { color: "#b2dfff", summary: "Share app builds" },
      logo: [appdropIcon],
      logoBackground: "#202124",
      link: "https://github.com/navneetprajapati26/app-drop",
      duration: "Apr 2026",
      technologies: "Next.js, TypeScript, Google Drive API",
      description: [
        "Upload iOS IPA and Android APK files and share over-the-air install links, without TestFlight or app stores.",
        "Builds stay in the user's own Google Drive, with a QR code per build and version history."
      ],
      liveLink: "https://www.appdrop.in/",
      storeLink: "https://github.com/navneetprajapati26/app-drop",
      featured: true,
      platform: "Web app"
    },
    {
      title: "WiFi Mirror",
      card: { color: "#b2ffc7", summary: "Local screen sharing" },
      logo: [wifiMirrorIcon],
      logoBackground: "#202124",
      link: "https://github.com/navneetprajapati26/wifi-mirror",
      duration: "Jan 2026",
      technologies: "Flutter, WebRTC",
      description: [
        "Cross-platform screen sharing over local WiFi, with multi-viewer WebRTC streaming and browser-based viewing."
      ],
      liveLink: "https://wifimirror.asyncapps.com/",
      storeLink: "https://play.google.com/store/apps/details?id=com.asyncapps.wifimirror",
      featured: true,
      platform: "Play Store"
    },
    {
      title: "Restaurant Management Suite",
      card: { name: "Restaurant Suite", color: "#ffd0b8", summary: "Orders, menus and outlets" },
      link: "",
      duration: "Present",
      technologies: "Go (GIN, GORM), PostgreSQL, Flutter, React",
      description: [
        "Developing Flutter admin dashboard with complex UI components and real-time data visualization",
        "Implementing advanced state management for multi-outlet management with Riverpod",
        "Building responsive UIs that adapt to mobile, tablet, and desktop form factors",
        "Creating custom Flutter widgets for tableside ordering and menu management",
        "Integrating with RESTful API backend built with Go for real-time data synchronization"
      ],
      platform: "In progress"
    },
    {
      title: "Parcha (Invoice & Inventory System)",
      card: { name: "Parcha", color: "#d9d2ff", summary: "Invoices and inventory" },
      logo: [parchaIcon],
      logoBackground: "#ffffff",
      link: "https://play.google.com/store/apps/details?id=com.asyncapps.parcha.app",
      duration: "12 2024 – 01 2025",
      technologies: "Flutter (Riverpod), SQLite, IndexDB",
      description: [
        "Built cross-platform solution using Flutter that works seamlessly across desktop, mobile, and web platforms",
        "Implemented complex state management using Riverpod for predictable application behavior",
        "Developed offline-first architecture with SQLite on mobile and IndexDB on web for local data persistence",
        "Created custom PDF invoice generation with integrated UPI payment QR codes",
        "Built responsive UI with multiple themes and layout adaptations for different device sizes"
      ],
      liveLink: "https://play.google.com/store/apps/details?id=com.asyncapps.parcha.app",
      platform: "Play Store"
    },
    {
      title: "Utility Flutter for Pub.dev",
      link: "https://pub.dev/packages/utility_flutter",
      duration: "10 2023",
      technologies: "Flutter, Dart, HTTP, Shared Preferences",
      description: [
        "Published Flutter package with over 500+ downloads on pub.dev used by developers worldwide",
        "Implemented simplified HTTP client with standardized request/response handling and retry mechanisms",
        "Created easy-to-use shared preferences wrapper for local storage with type safety",
        "Wrote comprehensive documentation and examples for developer adoption"
      ],
      liveLink: "https://pub.dev/packages/utility_flutter",
      platform: "pub.dev"
    },
    {
      title: "Shyampatt (Painting Canvas and Whiteboard)",
      link: "https://play.google.com/store/apps/details?id=com.mylight.shyampatt",
      duration: "09 2023",
      technologies: "Flutter, Riverpod, Hive DB, CustomPainter",
      description: [
        "Developed cross-platform drawing application with Flutter's CustomPainter for real-time drawing capabilities",
        "Implemented platform-specific code for Android TV, Windows PC, and mobile devices",
        "Used Riverpod for state management of complex drawing state (strokes, colors, brush sizes)",
        "Created persistent storage system using Hive DB for saving and loading drawings"
      ],
      liveLink: "https://play.google.com/store/apps/details?id=com.mylight.shyampatt",
      platform: "Play Store"
    },
    {
      title: "File Size Reducer",
      link: "https://github.com/navneetprajapati26/file_reducer",
      duration: "09 2023",
      technologies: "Flutter, BLoC, Go Routes, Express.js",
      description: [
        "Built Flutter application with BLoC pattern for predictable state management",
        "Implemented Go Routes for declarative routing and deep linking support",
        "Created custom UI for file upload, quality selection, and download interfaces",
        "Integrated with Express.js backend for file processing and compression"
      ],
      platform: "GitHub"
    },
    {
      title: "Dynamic Wallpaper Application",
      link: "https://play.google.com/store/apps/details?id=com.mylight.wallApp",
      duration: "04 2023",
      technologies: "Flutter, Provider, REST API Integration",
      description: [
        "Created Flutter application with Provider state management for wallpaper browsing and setting",
        "Implemented platform-specific code for setting wallpapers on Android devices",
        "Built custom grid layout with lazy loading and image caching for optimal performance",
        "Integrated with REST API for fetching wallpaper collections with search functionality"
      ],
      liveLink: "https://play.google.com/store/apps/details?id=com.mylight.wallApp",
      platform: "Play Store"
    }
  ],
  


  achievements: [
    {
      title: "Track Winner (2nd place), Hack This Fall",
      description: "Hackathon project: an AI stock recommendation agent."
    },
    {
      title: "Class Representative, Rajkiya Engineering College",
      description: "Class Representative for the Computer Science branch, coordinating between students and faculty. Led the skit department for college cultural events."
    }
  ]
};
