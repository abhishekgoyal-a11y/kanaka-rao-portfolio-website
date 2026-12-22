export type Project = {
  id: string;
  name: string;
  description: string;
  approach: string[];
  impact?: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "virtusa-pmi-mobile-automation",
    name: "Virtusa PMI — Cross-Platform Mobile Automation",
    description:
      "Cross-platform Appium + Python automation suite covering 600+ Android and iOS test cases — with POM framework and coding standards adopted by a 5-member automation team.",
    approach: [
      "Appium + Python framework for Android and iOS mobile apps",
      "Page Object Model with reusable components and coding standards",
      "600+ test scripts across functional, regression, and smoke suites",
      "CI/CD integration with nightly runs and same-day defect feedback",
      "95%+ execution pass-rate stability",
    ],
    impact:
      "Reduced regression cycle time by 60% and saved 25 hours of manual effort per release.",
    tech: ["Appium", "Python", "Page Object Model", "Jenkins", "Azure DevOps"],
  },
  {
    id: "google-pixel-device-testing",
    name: "Google Pixel — Device & AI Feature Testing",
    description:
      "End-to-end device validation for Google Pixel across 40+ Android builds — Bluetooth profiles, camera, SYSUI, and generative-AI content.",
    approach: [
      "40+ Android build validation — BVT, smoke, system, and regression",
      "Bluetooth profile testing (SAP, PBAP, PAN, MAP)",
      "Camera, image quality, video recording, and SYSUI validation",
      "AI-generated content testing — image accuracy and prompt-output consistency",
      "ADB-based technical validation and Python automation",
    ],
    impact:
      "Logged 300+ Buganizer defects with 90%+ valid-defect ratio; defined ML output validation criteria adopted by the 20-member test team.",
    tech: ["Android", "ADB", "Python", "Buganizer", "AI/ML Validation"],
  },
  {
    id: "bank-of-america-api-automation",
    name: "Bank of America PACS — REST API Automation",
    description:
      "Python + Requests + Pytest REST API automation for proxy registration, consent management, and account-linking services — lifted API regression coverage from 40% to 85%.",
    approach: [
      "Python + Requests automation for banking REST APIs",
      "Pytest test suites with Allure and Pytest HTML reporting",
      "Customer consent lifecycle, proxy mapping, and secure payment authorisation flows",
      "SQL backend checks against banking databases",
      "Compliance validation across 15+ releases",
    ],
    impact:
      "Lifted API regression coverage from 40% to 85% and ensured banking-grade compliance across 15+ releases.",
    tech: ["Python", "Requests", "Pytest", "Allure", "SQL"],
  },
  {
    id: "energy-safe-victoria-framework",
    name: "Energy Safe Victoria — Selenium POM Framework",
    description:
      "Reusable Selenium + Python Page Object Model framework for inspection, licensing, and compliance workflows — data-driven and keyword-driven from Excel, CSV, and JSON sources.",
    approach: [
      "Selenium + Python Page Object Model framework",
      "Data-driven and keyword-driven execution from Excel / CSV / JSON",
      "Inspection, licensing, and compliance workflow coverage",
      "Jenkins CI/CD integration with scheduled and on-demand runs",
    ],
    impact:
      "Reduced new test script development time by 35% through reusable framework architecture.",
    tech: ["Selenium", "Python", "Page Object Model", "Jenkins", "Excel / CSV / JSON"],
  },
  {
    id: "ea-sports-game-testing",
    name: "EA Sports — AAA Game Testing (The Sims 4 · C&C Remastered)",
    description:
      "QA across 10+ title updates for AAA gaming titles — gameplay mechanics, UI behaviour, feature enhancements under Agile Scrum.",
    approach: [
      "Functional, smoke, and regression testing across 10+ title updates",
      "Gameplay mechanics and UI behaviour validation",
      "Defect tracking in Jira with triage support",
      "Test reporting for release certification",
    ],
    impact:
      "Contributed to on-time certification for every scheduled release.",
    tech: ["Functional Testing", "Regression", "Jira", "Agile Scrum"],
  },
  {
    id: "optumrx-healthcare",
    name: "OptumRx — Healthcare Automation",
    description:
      "Python + Pytest automation for OptumRx pharmacy and prescription workflows — backend and UI validation under healthcare compliance standards.",
    approach: [
      "Python + Pytest automation framework",
      "Backend and UI validation for pharmacy and prescription flows",
      "Smoke, functional, integration, system, and regression cycles",
      "Healthcare compliance standards",
    ],
    impact:
      "Enabled Python-based regression coverage for OptumRx healthcare workflows.",
    tech: ["Python", "Pytest", "Healthcare Compliance"],
  },
];
