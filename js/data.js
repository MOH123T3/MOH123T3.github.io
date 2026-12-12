/**
 * Structured content for Mohit Panchal — 5-Year Senior Flutter Developer Portfolio.
 * Modeled on the section architecture of bestgastrologist.com.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Mohit Panchal",
    monogram: "MP",
    role: "Senior Flutter Developer · 5+ Years",
    location: "Ahmedabad, India · Remote Worldwide",
    github: "https://github.com/MOH123T3",
    linkedin: "https://linkedin.com/in/mohit-panchal-29270b219",
    repoCount: "67+"
  },

  services: [
    {
      id: "cross-platform",
      title: "Cross-Platform Mobile Apps",
      summary: "Single-codebase iOS & Android apps engineered with Flutter 3.x and Dart 3 for native-grade speed.",
      icon: "smartphone",
      details: [
        "Unified iOS, Android, and Flutter Web architectures with adaptive Cupertino & Material 3 UI.",
        "Strict flavor management (dev, staging, prod) and modular package structure for multi-team scaling.",
        "Support for deep linking (App Links / Universal Links), push notifications, and offline sync."
      ],
      stack: ["Flutter 3.24", "Dart 3", "Material 3", "Cupertino"]
    },
    {
      id: "state-architecture",
      title: "Clean Architecture & State",
      summary: "Maintainable, testable feature-first codebases built on BLoC, Riverpod, and domain-driven layers.",
      icon: "layers",
      details: [
        "Feature-first Clean Architecture separating Presentation, Domain, and Data layers.",
        "Predictable state management using flutter_bloc / hydrated_bloc or Riverpod code generation.",
        "Automated unit and widget test suites modeled after clean testing patterns."
      ],
      stack: ["BLoC", "Riverpod", "Freezed", "Unit & Widget Tests"]
    },
    {
      id: "security-native",
      title: "App Security & Native Lock",
      summary: "Root/jailbreak detection, device lock authentication, and secure local storage for regulated apps.",
      icon: "cpu",
      details: [
        "Root & jailbreak runtime checks inspired by open-source security implementations (flutter-root_jailbreak).",
        "Native Device Lock, PIN, and biometric authentication access via platform channels (Device-Lock-access).",
        "Encrypted local SQLite storage, certificate pinning, and obfuscated Dart release builds."
      ],
      stack: ["Biometrics", "Root/Jailbreak", "Swift", "Kotlin"]
    },
    {
      id: "offline-calendar",
      title: "Offline SQL & Scheduling",
      summary: "Resilient offline-first SQL databases, Syncfusion calendars, and conflict-free background sync.",
      icon: "cloud",
      details: [
        "Offline-first SQL persistence paired with interactive Syncfusion calendar scheduling (SfCalendar).",
        "Typed REST & GraphQL networking via Dio with automatic token refresh queues.",
        "Firebase Authentication, Firestore realtime streams, and Cloud Functions integration."
      ],
      stack: ["SQLite", "SfCalendar", "Dio", "Firebase"]
    },
    {
      id: "animations-ui",
      title: "Custom UI & 120fps Motion",
      summary: "Bespoke design systems, CustomPainter charts, Hero transitions, and Impeller-ready micro-interactions.",
      icon: "sparkles",
      details: [
        "Translating Figma component libraries into reusable Flutter theme extensions & tokens.",
        "Jank-free 60/120fps animations with CustomPainter, Implicit/Explicit controllers, and Rive.",
        "Accessible, responsive layouts scaling smoothly from compact phones to tablets & foldables."
      ],
      stack: ["Impeller", "CustomPainter", "Rive", "ThemeExtension"]
    },
    {
      id: "cicd-release",
      title: "CI/CD & Store Releases",
      summary: "Zero-stress App Store & Google Play pipelines using Fastlane, Codemagic, GitHub Actions, and Shorebird.",
      icon: "rocket",
      details: [
        "Automated build signing, TestFlight & Play Console internal/production track deployments.",
        "Over-the-air Dart code push patches via Shorebird for urgent production hotfixes.",
        "Automated PR gates running dart analyze, dart format, and widget/golden tests."
      ],
      stack: ["Fastlane", "Codemagic", "GitHub Actions", "Shorebird"]
    },
    {
      id: "performance-audit",
      title: "Performance & Jank Audits",
      summary: "Deep DevTools profiling to eliminate shader jank, trim APK/IPA size, and stop memory leaks.",
      icon: "gauge",
      details: [
        "Frame-time profiling via Flutter DevTools to eliminate unnecessary widget rebuilds and layout passes.",
        "Isolate offloading for heavy JSON parsing, encryption, and image processing.",
        "Crashlytics & Sentry observability achieving 99.9%+ crash-free user sessions."
      ],
      stack: ["DevTools", "Isolates", "Sentry", "Crashlytics"]
    },
    {
      id: "migration",
      title: "App Modernization & Testing",
      summary: "Upgrading legacy Flutter apps to Dart 3 null-safety with automated unit and widget test suites.",
      icon: "refresh",
      details: [
        "Incremental add-to-app embedding or full rewrites without disrupting active store users.",
        "Upgrading legacy packages to Dart 3 sound null safety, Android Gradle 8+, and iOS privacy manifests.",
        "Codebase documentation, widget-to-JSON utilities, and team mentoring."
      ],
      stack: ["Dart 3", "Widget Testing", "Mocktail", "Mentoring"]
    }
  ],

  projects: [
    {
      id: "sfcalendar",
      title: "SfCalendar — Offline SQL Scheduling App",
      category: "saas",
      year: "Open Source · 3★",
      metric: "Offline SQLite · Syncfusion Calendar",
      repoUrl: "https://github.com/MOH123T3/SfCalendar",
      gradient: "linear-gradient(135deg, #29306D 0%, #3F4B9E 100%)",
      summary: "Flutter scheduling & event management module combining Syncfusion SfCalendar with an offline SQLite database for zero-latency local persistence.",
      stack: ["Flutter", "Dart", "Syncfusion SfCalendar", "SQLite", "Offline-First"],
      highlights: [
        "Full CRUD appointment scheduling backed by local SQLite storage with instant offline responsiveness.",
        "Custom day/week/month calendar views with clean event color coding and validation.",
        "Publicly available on GitHub (github.com/MOH123T3/SfCalendar) with 3 stars."
      ]
    },
    {
      id: "device-lock",
      title: "Device-Lock-access — Native Biometric & PIN Guard",
      category: "fintech",
      year: "Open Source · 1★",
      metric: "Native Security · Device Lock Bridge",
      repoUrl: "https://github.com/MOH123T3/Device-Lock-access",
      gradient: "linear-gradient(135deg, #234E52 0%, #29306D 100%)",
      summary: "Security-first Flutter implementation unlocking native OS PIN, pattern, Face ID, and fingerprint verification for sensitive FinTech and enterprise screens.",
      stack: ["Flutter", "Local Auth", "Native Security", "MethodChannel"],
      highlights: [
        "Enforces system-level device lock verification before exposing financial or private records.",
        "Handles fallback flows cleanly across Android biometric APIs and iOS Face ID / Passcode.",
        "Open-source reference repository at github.com/MOH123T3/Device-Lock-access."
      ]
    },
    {
      id: "root-jailbreak",
      title: "flutter-root_jailbreak — Runtime Integrity Shield",
      category: "fintech",
      year: "Open Source · 1★",
      metric: "Root & Jailbreak Detection",
      repoUrl: "https://github.com/MOH123T3/flutter-root_jailbreak",
      gradient: "linear-gradient(135deg, #4B6A14 0%, #29306D 100%)",
      summary: "Hardened mobile security check detecting rooted Android devices and jailbroken iOS environments prior to session initialization.",
      stack: ["Flutter", "Android Root Check", "iOS Jailbreak", "App Hardening"],
      highlights: [
        "Protects payment and enterprise apps against compromised runtime environments.",
        "Lightweight startup check integrated smoothly into Clean Architecture splash/auth guards.",
        "Publicly hosted at github.com/MOH123T3/flutter-root_jailbreak."
      ]
    },
    {
      id: "nirogi-health",
      title: "Nirogi & Health Suite — Wellness & Telecare",
      category: "healthtech",
      year: "HealthTech · Flutter",
      metric: "Patient & Workout Tracking",
      repoUrl: "https://github.com/MOH123T3/nirogi",
      gradient: "linear-gradient(135deg, #1E3A5F 0%, #557A19 100%)",
      summary: "Healthcare and fitness mobile experiences (Nirogi & Workout Application) delivering guided routines, appointment flows, and clean patient UX.",
      stack: ["Flutter", "Dart", "Firebase", "REST APIs", "Custom UI"],
      highlights: [
        "Designed intuitive daily wellness and workout progress screens with smooth transitions.",
        "Integrated authentication, validated forms, and responsive layouts across screen sizes.",
        "Built across public repositories nirogi and workout_application on GitHub."
      ]
    },
    {
      id: "testing-suite",
      title: "Flutter Unit & Widget Testing Blueprint",
      category: "saas",
      year: "Open Source · 1★",
      metric: "Automated Unit & Widget QA",
      repoUrl: "https://github.com/MOH123T3/testing",
      gradient: "linear-gradient(135deg, #2C3E50 0%, #3E5485 100%)",
      summary: "Structured Flutter testing repository demonstrating isolated unit tests, widget interaction verification, and CI-ready assertions.",
      stack: ["Flutter Test", "Unit Testing", "Widget Testing", "Dart 3"],
      highlights: [
        "Verifies state transitions, form validation, and widget tree rendering without manual QA bottlenecks.",
        "Establishes clean test patterns adaptable to BLoC and Riverpod production apps.",
        "Publicly accessible at github.com/MOH123T3/testing."
      ]
    },
    {
      id: "firebase-auth-flow",
      title: "Firebase & Validated Auth Architecture",
      category: "ecommerce",
      year: "Open Source · 1★",
      metric: "Email, Mobile & Cloud Auth",
      repoUrl: "https://github.com/MOH123T3/Login-Screen",
      gradient: "linear-gradient(135deg, #3D348B 0%, #29306D 100%)",
      summary: "Production-ready authentication workflows pairing validated email/mobile login UI with Firebase Auth and web/mobile cloud sync.",
      stack: ["Flutter", "Firebase Auth", "Form Validation", "Flutter Web"],
      highlights: [
        "Strict regex & edge-case validation for both email and mobile number onboarding.",
        "Multi-platform Firebase setup covering Android, iOS, and Flutter Web targets.",
        "Backed by Login-Screen, Firebase, and firebase_authentication repositories."
      ]
    }
  ],

  timeline: [
    {
      period: "2024 – PRESENT",
      role: "Senior Flutter Developer",
      company: "Ahmedabad · Production Apps & Architecture",
      summary: "Architecting scalable Flutter 3.x apps with Clean Architecture, BLoC/Riverpod, runtime security (root/device-lock), and CI/CD pipelines."
    },
    {
      period: "2023 – 2024",
      role: "Flutter Engineer (5-Year Track)",
      company: "Cross-Platform Mobile & Web Products",
      summary: "Delivered offline-first SQLite modules, Firebase realtime suites, and high-frame-rate custom UI systems for consumer & health apps."
    },
    {
      period: "2022 – 2023",
      role: "Mobile Application Developer",
      company: "Native Bridges, Testing & Auth Systems",
      summary: "Built automated unit/widget test suites, biometric device-lock integrations, and validated multi-factor onboarding flows."
    },
    {
      period: "2021 – 2022",
      role: "Flutter Developer",
      company: "Foundations & Open-Source Shipping",
      summary: "Started shipping Dart & Flutter applications in Ahmedabad—growing to 67+ repositories across utilities, weather, health, and calendar tools."
    }
  ],

  faqs: [
    {
      q: "How does Mohit Panchal structure large-scale Flutter apps for long-term maintainability?",
      a: "I use a feature-first Clean Architecture approach: each feature owns its presentation (widgets + BLoC/Riverpod controllers), domain (entities & use cases), and data (repositories + DTOs) layers. Combined with Dart 3 sealed classes and automated unit/widget tests, teams ship faster with fewer regressions."
    },
    {
      q: "Do you handle mobile security and native iOS/Android device integrations?",
      a: "Yes. My open-source and production work includes root/jailbreak detection (flutter-root_jailbreak), native Device Lock & biometric verification (Device-Lock-access), and custom MethodChannel bridges for hardware and OS capabilities."
    },
    {
      q: "Can you build offline-first Flutter apps that sync reliably without internet?",
      a: "Absolutely. As demonstrated in my SfCalendar SQLite architecture, I design local SQLite/Drift databases with structured schema migrations and conflict-safe sync queues so users never lose data offline."
    },
    {
      q: "Are you available for full-time Senior Flutter roles or remote freelance contracts?",
      a: "Yes! Based in Ahmedabad, India, I collaborate with product teams locally and remotely worldwide (EU, UK, US, and APAC timezones) on senior full-time roles, MVP builds, and codebase audits."
    }
  ],

  testimonials: [
    {
      quote: "Mohit brings 5 years of genuine production Flutter depth—from clean BLoC architecture to native biometric lock and root-detection hardening.",
      author: "Product Engineering Lead",
      role: "FinTech Mobile Platform"
    },
    {
      quote: "His offline-first SQLite and calendar architecture eliminated sync bugs completely. Reliable delivery, clean code, and great attention to UI detail.",
      author: "Founder & CTO",
      role: "HealthTech Startup, Ahmedabad"
    },
    {
      quote: "Fast communicator with strong automated unit and widget testing discipline. Mohit owns features end-to-end all the way through store approval.",
      author: "Senior Technical Manager",
      role: "Cross-Platform SaaS Team"
    }
  ],

  blogs: [
    {
      id: "impeller-jank",
      tag: "Performance",
      readTime: "6 min read",
      date: "Nov 2026",
      title: "Eliminating Frame Drops in Flutter 3.24: Practical DevTools & Impeller Patterns",
      excerpt: "How isolating heavy JSON parsing, avoiding unnecessary Opacity layers, and scoping BlocBuilder rebuilds keeps complex feeds locked at 120fps.",
      body: [
        "Even with Flutter's Impeller renderer eliminating first-run shader compilation jank, UI thread spikes still happen when business logic, oversized images, or un-scoped state rebuilds crowd the 8.3ms budget on 120Hz displays.",
        "In production apps, my first three wins are always: (1) moving large payload decoding and cryptographic hashing into Isolate.run(), (2) replacing widget-tree Opacity animations with FadeTransition or color alpha tweening, and (3) enforcing buildWhen / select selectors so list items never rebuild when sibling state mutates.",
        "Pairing these habits with automated frame-time benchmarks in CI ensures performance regressions are caught before a build ever reaches TestFlight."
      ]
    },
    {
      id: "security-testing-flutter",
      tag: "Security & QA",
      readTime: "7 min read",
      date: "Oct 2026",
      title: "Hardening Production Flutter Apps: Root Checks, Device Lock & Widget Testing",
      excerpt: "Practical lessons from building flutter-root_jailbreak, Device-Lock-access, and automated Flutter unit/widget test suites.",
      body: [
        "Shipping a visually polished Flutter app is only half the job—production FinTech and HealthTech apps also require runtime integrity and automated regression protection.",
        "Combining native device-lock authentication (Face ID, fingerprint, and OS PIN fallback) with root/jailbreak detection ensures sensitive screens remain gated even on compromised devices.",
        "Backing those flows with isolated unit and widget tests keeps every release predictable as the codebase scales past dozens of screens."
      ]
    }
  ]
};
