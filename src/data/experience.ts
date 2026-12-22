export type StackGroup = { label: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stackGroups: StackGroup[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Lead Software Engineer, Test Automation (Project: PMI)",
    company: "Virtusa · Senior Software Engineer",
    period: "May 2026 – Present",
    location: "India",
    summary:
      "Lead automation for a cross-platform Appium + Python suite covering 600+ Android and iOS test cases — cutting regression cycle time by 60% and saving 25 hours per release. Team of 5 automation engineers.",
    achievements: [
      "Developed and maintain 600+ mobile automation test scripts in Appium with Python for Android and iOS applications, cutting regression cycle time by 60% and manual effort by 25 hours per release.",
      "Designed the Page Object Model framework and coding standards adopted by a 5-member automation team, ensuring reusable and maintainable scripts with 95%+ execution pass-rate stability.",
      "Integrated automation execution into CI/CD pipelines, analyzing nightly results and reporting defects in tracking tools so developers receive failure feedback within the same day.",
      "Performed functional, regression and smoke testing alongside automation, collaborating with developers and business teams to certify releases on a 2-week cadence.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Appium", "Python", "Page Object Model"] },
      { label: "Platforms", items: ["Android", "iOS"] },
      { label: "CI/CD", items: ["Jenkins", "Azure DevOps"] },
      { label: "Leadership", items: ["Team of 5", "Framework Design", "Coding Standards"] },
    ],
  },
  {
    role: "Senior Software Test Engineer — Google Pixel Device Testing",
    company: "Wipro · Client: Google",
    period: "Nov 2023 – Apr 2026",
    location: "Bengaluru · Taiwan onsite",
    summary:
      "End-to-end device validation for Google Pixel across 40+ Android builds — Bluetooth profiles, camera, SYSUI, and AI-generated content. 300+ Buganizer defects at 90%+ valid-defect ratio.",
    achievements: [
      "Executed end-to-end manual and regression testing for Google Pixel devices across 40+ Android builds, including BVT, smoke, system and full regression cycles — logging and verifying 300+ Buganizer defects with a 90%+ valid-defect ratio.",
      "Validated Bluetooth profiles (SAP, PBAP, PAN, MAP), camera features, image quality, video recording and SYSUI functionality, and tested AI-generated content for image accuracy and prompt-output consistency.",
      "Automated Android app test scripts in Python and performed ADB-based technical validation, extending automated coverage by 30% and supporting release timelines with global cross-functional Agile teams.",
    ],
    stackGroups: [
      { label: "Device Testing", items: ["Android", "ADB", "Bluetooth Profiles"] },
      { label: "Features", items: ["Camera", "SYSUI", "AI-Generated Content"] },
      { label: "Automation", items: ["Python"] },
      { label: "Defect Tracking", items: ["Buganizer"] },
    ],
  },
  {
    role: "Software Test Engineer, Automation",
    company: "Wipro · Clients: Bank of America (PACS), Energy Safe Victoria",
    period: "Dec 2021 – Oct 2023",
    location: "India",
    summary:
      "REST API automation for Bank of America PACS (Python + Requests + Pytest, 40% → 85% API regression coverage) and Selenium POM frameworks for Energy Safe Victoria compliance workflows.",
    achievements: [
      "Automated REST API testing for Bank of America proxy registration, consent management and account-linking services using Python, Requests and Pytest — raising API regression coverage from 40% to 85% and generating Allure and Pytest HTML reports.",
      "Built reusable Selenium and Python automation frameworks on the Page Object Model for Energy Safe Victoria's inspection, licensing and compliance workflows, with data-driven and keyword-driven scripts from Excel, CSV and JSON sources.",
      "Validated customer consent lifecycle, proxy mapping and secure payment authorisation with SQL backend checks against banking databases — ensuring compliance with banking quality standards across 15+ releases.",
      "Integrated regression, smoke, sanity and end-to-end suites into Jenkins CI/CD pipelines for scheduled and on-demand execution, managing source control through Git.",
    ],
    stackGroups: [
      { label: "API Automation", items: ["Python", "Requests", "Pytest"] },
      { label: "UI Automation", items: ["Selenium", "Page Object Model"] },
      { label: "Data Sources", items: ["Excel", "CSV", "JSON"] },
      { label: "CI/CD", items: ["Jenkins", "Git"] },
      { label: "Reporting", items: ["Allure", "Pytest HTML"] },
    ],
  },
  {
    role: "Quality Tester (The Sims 4 PC · Command & Conquer Remastered)",
    company: "EA Sports",
    period: "Dec 2019 – Nov 2021",
    location: "India",
    summary:
      "AAA game testing across 10+ title updates — gameplay mechanics, UI behaviour, feature enhancements. Agile Scrum, defect tracking, release certification.",
    achievements: [
      "Tested AAA gaming titles under Agile Scrum, executing functional, smoke and regression test cases for gameplay mechanics, UI behaviour and feature enhancements across 10+ title updates.",
      "Logged and tracked defects in Jira, supported triage meetings and prepared test reports for release certification — contributing to on-time certification for every scheduled release.",
    ],
    stackGroups: [
      { label: "Testing", items: ["Functional", "Smoke", "Regression"] },
      { label: "Tools", items: ["Jira"] },
      { label: "Methodology", items: ["Agile Scrum"] },
    ],
  },
  {
    role: "Software Test Engineer (OptumRx Healthcare Application)",
    company: "UnitedHealth Group (Optum)",
    period: "May 2019 – Nov 2019",
    location: "India",
    summary:
      "Python + Pytest automation for OptumRx pharmacy and prescription workflows — backend and UI validation under healthcare compliance standards.",
    achievements: [
      "Designed Python and Pytest automation for backend and UI validation of OptumRx pharmacy and prescription workflows, executing smoke, functional, integration, system and regression cycles in line with healthcare compliance standards.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Python", "Pytest"] },
      { label: "Testing", items: ["Smoke", "Functional", "Integration", "System", "Regression"] },
    ],
  },
];
