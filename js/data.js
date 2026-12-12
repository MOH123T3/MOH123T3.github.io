/**
 * Structured portfolio data for Mohit Panchal (5+ Years Flutter Developer).
 * Strictly verified against https://github.com/MOH123T3 and https://linkedin.com/in/mohit-panchal-29270b219.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Mohit Panchal",
    monogram: "MP",
    role: "Flutter developer",
    location: "Ahmedabad, India",
    github: "https://github.com/MOH123T3",
    linkedin: "https://linkedin.com/in/mohit-panchal-29270b219"
  },

  services: [
    {
      id: "cross-platform",
      title: "Cross-platform mobile apps",
      summary: "Single-codebase iOS and Android applications built with Flutter 3 and Dart 3 for native responsiveness.",
      icon: "smartphone",
      details: [
        "Unified iOS, Android, and Flutter Web codebases with adaptive Material and Cupertino widgets.",
        "Separate dev, staging, and production flavors with modular feature packages.",
        "Deep linking, push notifications, and resilient local state persistence."
      ],
      stack: ["flutter_3", "dart_3", "adaptive_ui"]
    },
    {
      id: "state-architecture",
      title: "Clean architecture and state",
      summary: "Feature-first layers separating UI, domain rules, and data repositories with BLoC or Riverpod.",
      icon: "layers",
      details: [
        "Feature-first directory layout isolating presentation, domain, and data responsibilities.",
        "Predictable state transitions using BLoC or Riverpod with immutable sealed states.",
        "Automated unit and widget test suites structured for fast regression checks."
      ],
      stack: ["flutter_bloc", "riverpod", "clean_arch"]
    },
    {
      id: "security-native",
      title: "Runtime security and device lock",
      summary: "Root/jailbreak detection and native biometric or PIN gates before exposing sensitive screens.",
      icon: "shield",
      details: [
        "Startup integrity checks for rooted Android and jailbroken iOS devices (flutter-root_jailbreak).",
        "Native OS lock, PIN, Face ID, and fingerprint verification bridges (Device-Lock-access).",
        "Encrypted local database storage and obfuscated release builds."
      ],
      stack: ["device_lock", "root_check", "local_auth"]
    },
    {
      id: "offline-calendar",
      title: "Offline SQLite and scheduling",
      summary: "Local SQL persistence paired with Syncfusion calendar views that keep working without connectivity.",
      icon: "database",
      details: [
        "Offline-first SQLite CRUD storage integrated with Syncfusion SfCalendar (SfCalendar repo).",
        "Typed REST and GraphQL clients using Dio with automatic token refresh.",
        "Firebase Authentication and Firestore realtime sync across devices."
      ],
      stack: ["sqflite", "sf_calendar", "firebase"]
    },
    {
      id: "animations-ui",
      title: "Custom UI and 120fps motion",
      summary: "Figma-accurate theme systems, CustomPainter views, and smooth transitions built for Impeller.",
      icon: "sliders",
      details: [
        "Design tokens mapped into Flutter ThemeExtension objects for consistent spacing and type.",
        "CustomPainter charts and lightweight implicit animations without frame drops.",
        "Responsive layouts tested across compact phones, large Androids, and tablets."
      ],
      stack: ["impeller", "custom_painter", "theme_ext"]
    },
    {
      id: "testing-qa",
      title: "Unit and widget testing",
      summary: "Isolated business-logic tests and widget interaction suites to catch regressions early.",
      icon: "check",
      details: [
        "Unit tests validating repository parsing, validators, and state transitions (testing repo).",
        "Widget tests asserting form validation, navigation, and edge-case UI states.",
        "Clean CI gates running dart analyze, formatting, and test suites on every commit."
      ],
      stack: ["flutter_test", "widget_test", "ci_checks"]
    },
    {
      id: "auth-cloud",
      title: "Authentication and cloud sync",
      summary: "Validated email and mobile onboarding backed by Firebase Auth and REST APIs.",
      icon: "cloud",
      details: [
        "Strict email and phone input validation flows (Login-Screen repository).",
        "Firebase Authentication setup across Android, iOS, and Flutter Web.",
        "Structured API error handling and offline retry queues."
      ],
      stack: ["firebase_auth", "dio_http", "validators"]
    },
    {
      id: "modernization",
      title: "Null-safety upgrades and audits",
      summary: "Upgrading older Flutter codebases to Dart 3, modern Gradle toolchains, and cleaner architecture.",
      icon: "refresh",
      details: [
        "Migrating legacy packages to Dart 3 sound null safety and Android Gradle 8.",
        "Profiling widget rebuilds with Flutter DevTools to remove unnecessary layout passes.",
        "Documenting module boundaries and onboarding checklists for product teams."
      ],
      stack: ["dart_3", "devtools", "refactor"]
    }
  ],

  projects: [
    {
      id: "sfcalendar",
      title: "SfCalendar — Offline SQL scheduling",
      category: "offline",
      year: "Open source · 3 stars",
      metric: "SQLite local persistence",
      repoUrl: "https://github.com/MOH123T3/SfCalendar",
      summary: "Flutter scheduling module pairing Syncfusion SfCalendar with an offline SQLite database for zero-latency local reads and writes.",
      stack: ["sqflite", "syncfusion_calendar", "dart"],
      highlights: [
        "Stores and queries appointments directly in local SQLite without waiting on network round-trips.",
        "Supports day, week, and month calendar views with event editing and deletion.",
        "Source code published at github.com/MOH123T3/SfCalendar."
      ]
    },
    {
      id: "device-lock",
      title: "Device-Lock-access — Biometric and PIN gate",
      category: "security",
      year: "Open source · 1 star",
      metric: "Native OS lock bridge",
      repoUrl: "https://github.com/MOH123T3/Device-Lock-access",
      summary: "Native authentication flow unlocking system PIN, pattern, Face ID, and fingerprint verification for protected screens.",
      stack: ["local_auth", "method_channel", "security"],
      highlights: [
        "Gates sensitive financial or profile data behind OS-level biometric or passcode checks.",
        "Handles Android and iOS fallback states cleanly when biometrics are unavailable.",
        "Source code published at github.com/MOH123T3/Device-Lock-access."
      ]
    },
    {
      id: "root-jailbreak",
      title: "flutter-root_jailbreak — Integrity shield",
      category: "security",
      year: "Open source · 1 star",
      metric: "Root and jailbreak check",
      repoUrl: "https://github.com/MOH123T3/flutter-root_jailbreak",
      summary: "Runtime startup check detecting rooted Android and jailbroken iOS environments before sensitive sessions initialize.",
      stack: ["root_detection", "jailbreak_check", "android_ios"],
      highlights: [
        "Flags compromised devices at app startup before tokens or local records are unlocked.",
        "Integrates cleanly as a splash-screen guard in Clean Architecture projects.",
        "Source code published at github.com/MOH123T3/flutter-root_jailbreak."
      ]
    },
    {
      id: "nirogi-health",
      title: "Nirogi and Workout — Health apps",
      category: "health",
      year: "Public repos · HealthTech",
      metric: "Wellness and tracking flows",
      repoUrl: "https://github.com/MOH123T3/nirogi",
      summary: "Mobile wellness and fitness applications built with Flutter, structured forms, and responsive layouts across phone sizes.",
      stack: ["flutter", "firebase", "responsive_ui"],
      highlights: [
        "Built daily wellness tracking and guided workout flows across nirogi and workout_application.",
        "Focused on readable typography, clear form validation, and smooth route transitions.",
        "Source code available at github.com/MOH123T3/nirogi."
      ]
    },
    {
      id: "testing-suite",
      title: "testing — Unit and widget QA blueprint",
      category: "testing",
      year: "Open source · 1 star",
      metric: "Automated unit and widget tests",
      repoUrl: "https://github.com/MOH123T3/testing",
      summary: "Reference Flutter testing codebase covering isolated unit assertions and interactive widget tree verification.",
      stack: ["flutter_test", "unit_tests", "widget_tests"],
      highlights: [
        "Demonstrates isolated unit tests for business logic alongside pumped widget interaction tests.",
        "Establishes repeatable QA patterns suited for CI pipelines and BLoC/Riverpod apps.",
        "Source code published at github.com/MOH123T3/testing."
      ]
    },
    {
      id: "firebase-auth-flow",
      title: "Login-Screen and Firebase Auth",
      category: "testing",
      year: "Open source · 1 star",
      metric: "Validated email and phone auth",
      repoUrl: "https://github.com/MOH123T3/Login-Screen",
      summary: "Validated email and mobile sign-in screens paired with multi-platform Firebase Authentication setups.",
      stack: ["firebase_auth", "form_validation", "flutter_web"],
      highlights: [
        "Validates email and mobile number inputs with clear inline error states.",
        "Paired with Firebase and Add-Firebase-to-your-web-app repositories for mobile and web.",
        "Source code published at github.com/MOH123T3/Login-Screen."
      ]
    }
  ],

  timeline: [
    {
      period: "2024 – 2026",
      role: "Senior Flutter developer",
      context: "Ahmedabad · Architecture and production apps",
      summary: "Designing feature-first Flutter 3 codebases with BLoC/Riverpod, offline SQLite sync, and native security checks."
    },
    {
      period: "2023 – 2024",
      role: "Flutter engineer",
      context: "Cross-platform mobile and web",
      summary: "Delivered scheduling calendars, Firebase realtime suites, and responsive UI systems across iOS, Android, and Web."
    },
    {
      period: "2022 – 2023",
      role: "Mobile application developer",
      context: "Security, testing, and auth",
      summary: "Built automated unit and widget test suites, native device-lock bridges, and validated multi-factor login flows."
    },
    {
      period: "2021 – 2022",
      role: "Flutter developer",
      context: "Foundations and open source",
      summary: "Started shipping Dart and Flutter projects from Ahmedabad, building up to 67+ public repositories on GitHub."
    }
  ],

  faqs: [
    {
      q: "How do you structure large Flutter codebases for long-term maintenance?",
      a: "I organize code into feature-first Clean Architecture modules where each feature owns its presentation (widgets and BLoC or Riverpod state), domain use cases, and data repositories. Combined with Dart 3 sealed classes and unit/widget tests, teams can add features independently without breaking existing flows."
    },
    {
      q: "How do you handle mobile security and native OS features in Flutter?",
      a: "My open-source repositories cover runtime root and jailbreak checks (flutter-root_jailbreak) as well as native OS device lock, PIN, and biometric authentication (Device-Lock-access). When a project needs platform-specific behavior, I bridge directly to Swift and Kotlin via MethodChannel or Pigeon."
    },
    {
      q: "Can you build offline-first Flutter apps that work reliably without connectivity?",
      a: "Yes. Using local SQLite persistence—as demonstrated in my SfCalendar repository—screens read and write immediately to local storage and reconcile with REST or Firebase backends once connectivity returns."
    },
    {
      q: "Are you available for full-time roles or remote Flutter consulting?",
      a: "I am based in Ahmedabad, India and open to senior Flutter developer roles, long-term product builds, and codebase audits locally or remotely across overlapping global timezones."
    }
  ],

  blogs: [
    {
      id: "impeller-jank",
      tag: "Performance",
      date: "November 2026",
      title: "Keeping Flutter feeds responsive with Isolates and scoped rebuilds",
      excerpt: "Practical habits for keeping frame times smooth: offloading JSON decoding, avoiding expensive Opacity layers, and scoping BlocBuilder.",
      body: [
        "Even with Flutter's Impeller renderer eliminating first-run shader compilation jank, UI thread spikes still happen when business logic, oversized images, or un-scoped state rebuilds crowd the frame budget.",
        "Three reliable fixes in production apps are moving heavy payload parsing into Isolate.run(), replacing widget-tree Opacity animations with FadeTransition or alpha color tweens, and scoping buildWhen or Riverpod select calls so sibling widgets stay static.",
        "Pairing these habits with Flutter DevTools timeline checks keeps scrolling predictable across both flagship and mid-range Android devices."
      ]
    },
    {
      id: "security-testing-flutter",
      tag: "Security & QA",
      date: "October 2026",
      title: "Combining root checks, device lock, and widget tests in production apps",
      excerpt: "Lessons from implementing flutter-root_jailbreak, Device-Lock-access, and isolated Flutter unit and widget test suites.",
      body: [
        "A polished UI is only half of a production release. Financial, healthcare, and enterprise apps also need runtime device integrity and automated regression protection.",
        "Pairing OS device-lock authentication (Face ID, fingerprint, and PIN fallback) with startup root/jailbreak checks ensures private records remain gated on compromised devices.",
        "Backing those authentication and validation flows with isolated unit and widget tests keeps every subsequent release predictable."
      ]
    }
  ]
};
