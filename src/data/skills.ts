export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "test-automation",
    title: "Test Automation",
    skills: [
      "Appium (Android & iOS)",
      "Selenium WebDriver",
      "Pytest",
      "TestNG",
      "Page Object Model",
      "Data-Driven Frameworks",
      "Keyword-Driven Frameworks",
      "REST API Automation (Requests)",
    ],
  },
  {
    id: "languages",
    title: "Languages",
    skills: ["Python", "Java"],
  },
  {
    id: "mobile-device",
    title: "Mobile & Device Testing",
    skills: [
      "Android device & build validation",
      "ADB-based technical validation",
      "Bluetooth profile testing (SAP, PBAP, PAN, MAP)",
      "Camera · Image quality · SYSUI",
      "AI / ML output validation",
      "AAA game testing",
    ],
  },
  {
    id: "quality-assurance",
    title: "Quality Assurance",
    skills: [
      "Functional",
      "Regression",
      "Smoke",
      "System",
      "Integration",
      "Build Verification (BVT)",
      "Usability",
      "Browser Compatibility",
      "Accessibility (A11y)",
      "Internationalization (i18n)",
    ],
  },
  {
    id: "cicd-tools",
    title: "CI/CD & Tools",
    skills: [
      "Jenkins",
      "Azure DevOps",
      "Git branching & version control",
      "Allure reporting",
      "Pytest HTML reporting",
    ],
  },
  {
    id: "defect-tracking",
    title: "Defect Tracking",
    skills: ["Jira", "Buganizer", "HP ALM", "Azure DevOps"],
  },
  {
    id: "methodologies",
    title: "Methodologies",
    skills: [
      "Agile Scrum",
      "Waterfall",
      "SQL backend validation",
      "Requirement Traceability Matrix",
      "Test Case Design",
    ],
  },
  {
    id: "domains",
    title: "Domains",
    skills: [
      "Mobile · Web · Banking · Healthcare · Gaming · AI-enabled products",
    ],
  },
];
