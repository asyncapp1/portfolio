import { ProfileData } from './types';

// Content follows the resume on Google Drive (linked as `resume` below).
export const profileData: ProfileData = {
  name: "Navneet Prajapati",
  role: "SDE 1 at Internshala · Full Stack Flutter Developer",
  about: [
    "Full Stack Flutter Developer with 3 years of experience (2.5 years full-time) building Android and iOS apps with Riverpod, BLoC and Clean Architecture. At Internshala I built the iOS Flutter app from the ground up and integrated Flutter into the native Android app using Add-to-App.",
    "Outside work I'm building BackToTrip, a SaaS for tour operators, and I've published 80+ tech videos on my YouTube channel, AsyncApp.",
  ],
  openToWork: true,
  location: "Bangalore, Karnataka",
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
    "Software Architecture",
    "Database Systems"
  ],

  technicalSkills: [
    { category: "Languages", items: ["Dart", "Kotlin", "Java", "Swift", "Go", "JavaScript"] },
    {
      category: "Flutter",
      items: ["Riverpod", "BLoC/Cubit", "Provider", "GoRouter", "Dio", "Platform Channels", "Add-to-App", "CustomPainter", "Responsive UI", "Isolates", "DevTools Profiling"]
    },
    {
      category: "Android",
      items: ["Android SDK", "Jetpack Compose", "Hilt", "MVVM", "MVP", "Coroutines", "Flow", "ViewModel", "LiveData", "Room", "Retrofit", "Material Design", "Gradle"]
    },
    { category: "iOS", items: ["SwiftUI", "UIKit", "Xcode", "CocoaPods", "TestFlight"] },
    {
      category: "Backend",
      items: ["Go (Gin, GORM)", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Firebase", "AWS (Lambda, Cognito, API Gateway, S3)"]
    },
    {
      category: "Data & Architecture",
      items: ["Clean Architecture", "REST APIs", "GraphQL", "SQLite (Sqflite)", "Hive", "Offline-first Sync"]
    },
    {
      category: "Tools & Release",
      items: ["Git", "GitHub Actions (CI/CD)", "Firebase", "Crashlytics", "Play Store", "Claude Code", "Cursor", "MCP"]
    }
  ],

  experiences: [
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
        "Architected the iOS Flutter app from the ground up using Riverpod and Clean Architecture, reducing feature delivery time by 30% while scaling to 5M+ users.",
        "Architected a reusable Flutter module with Add-to-App for the training platform, eliminating 90% code duplication across Java Android and Flutter codebases.",
        "Migrated a major native Android module to MVP, making it testable and 28% faster to update.",
        "Built a reusable UI component library adopted across 5 major modules, cutting duplicate UI code by 47%.",
        "Designed offline-first background sync with Sqflite and a centralized Dio cookie manager, reducing app load time by 25%.",
        "Improved app stability from 77% to 96% through Crashlytics-driven monitoring and fixes.",
        "Integrated MoEngage and Firebase push and in-app notifications, increasing user engagement by 22%."
      ],
      technologies: "Flutter, Riverpod, Clean Architecture, Add-to-App, Java, Sqflite, Dio, Crashlytics, MoEngage"
    },
    {
      company: "Internshala",
      link: "https://internshala.com/",
      position: "SDE Intern",
      duration: "Feb 2024 - Aug 2024",
      location: "Gurugram, India",
      description: [
        "Shipped Flutter screens and reusable Riverpod widgets through Git-based workflows and code reviews."
      ],
      technologies: "Flutter, Riverpod, Git"
    },
    {
      company: "Visario",
      link: "https://play.google.com/store/apps/details?id=com.visaero.app",
      position: "App Developer",
      duration: "Sep 2023 - Feb 2024",
      location: "Amsterdam, Netherlands",
      remote: true,
      description: [
        "Developed the Flutter app for a visa automation platform serving 5.4K+ production users.",
        "Integrated the Razorpay payment gateway, including payment flows and transaction handling."
      ],
      technologies: "Flutter, Riverpod, Razorpay"
    },
    {
      company: "Subspace",
      link: "https://play.google.com/store/apps/details?id=org.grow90.whatsub",
      position: "SDE Intern",
      duration: "Jan 2023 - Sep 2023",
      location: "Bengaluru, India",
      remote: true,
      description: [
        "Built features for a 100K+ user app with BLoC and GraphQL, developing 10+ reusable components and optimizing queries and caching."
      ],
      technologies: "Flutter, BLoC, GraphQL"
    },
    {
      company: "AsyncApp",
      link: "https://www.youtube.com/@asyncapp",
      position: "YouTube Creator",
      duration: "Feb 2023 - Present",
      location: "YouTube",
      remote: true,
      description: [
        "Created 80+ full-length tech videos, including Flutter tutorials."
      ],
      technologies: "Flutter, Dart"
    }
  ],

  youtubeChannel: {
    name: "AsyncApp",
    handle: "@asyncapp",
    url: "https://www.youtube.com/@asyncapp",
    description: "80+ full-length tech videos, including Flutter tutorials.",
    topics: ["Flutter", "Dart", "App development"],
    subscribers: "",
    // Add videos here. Only the id (or full YouTube link) and title are required.
    // Example: { id: "https://youtu.be/abcDEF12345", title: "Riverpod in 20 minutes", published: "Mar 2025", views: "12K views" },
    videos: [],
  },

  projects: [
    {
      title: "BackToTrip",
      link: "https://www.backtotrip.com/",
      duration: "Apr 2026 - Present",
      technologies: "Flutter, Riverpod",
      description: [
        "SaaS for tour operators that replaces PDF itineraries with shareable, interactive trip links.",
        "Role-based access and a lead pipeline for the operator's team; live on the Play Store."
      ],
      liveLink: "https://www.backtotrip.com/",
      storeLink: "https://play.google.com/store/apps/details?id=com.backtotrip.app",
      featured: true,
    },
    {
      title: "WiFi Mirror",
      link: "https://navneetprajapati26.github.io/wifi-mirror/",
      duration: "Jan 2026",
      technologies: "Flutter, WebRTC",
      description: [
        "Cross-platform screen sharing over local WiFi, with multi-viewer WebRTC streaming and browser-based viewing."
      ],
      liveLink: "https://navneetprajapati26.github.io/wifi-mirror/",
      featured: true
    },
    {
      title: "Parcha (Invoice & Inventory System)",
      link: "https://play.google.com/store/apps/details?id=com.myligh.parcha.parcha_app",
      duration: "12 2024 – 01 2025",
      technologies: "Flutter (Riverpod), SQLite, IndexDB",
      description: [
        "Built cross-platform solution using Flutter that works seamlessly across desktop, mobile, and web platforms",
        "Implemented complex state management using Riverpod for predictable application behavior",
        "Developed offline-first architecture with SQLite on mobile and IndexDB on web for local data persistence",
        "Created custom PDF invoice generation with integrated UPI payment QR codes",
        "Built responsive UI with multiple themes and layout adaptations for different device sizes"
      ],
      liveLink: "https://play.google.com/store/apps/details?id=com.myligh.parcha.parcha_app",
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
