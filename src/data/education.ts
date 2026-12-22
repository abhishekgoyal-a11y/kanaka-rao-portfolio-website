export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
};

export type Achievement = {
  title: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "B.Tech — Electrical & Electronics Engineering",
    institution:
      "Sri Indu Institute of Engineering and Technology · JNTU Hyderabad",
  period: "",
  },
];

export const certifications: Certification[] = [];

export const achievements: Achievement[] = [
  {
    title: "Test Automation",
    detail:
      "Engineered a cross-platform Appium + Python suite covering 600+ Android and iOS test cases for the PMI program at Virtusa — cutting regression cycle time by 60% and manual effort by 25 hours per release.",
  },
  {
    title: "CI/CD Integration",
    detail:
      "Integrated Selenium, Pytest and Appium suites into Jenkins and Azure DevOps pipelines across three programs, enabling nightly and on-demand execution with 95%+ pass-rate stability.",
  },
  {
    title: "Mobile Device Testing",
    detail:
      "Validated Google Pixel releases across 40+ Android builds — logged 300+ Buganizer defects with a 90%+ valid-defect ratio during Taiwan onsite and Bengaluru cycles.",
  },
  {
    title: "API Automation",
    detail:
      "Automated REST API testing for Bank of America's proxy registration and account-linking services — lifting API regression coverage from 40% to 85% with Allure reporting.",
  },
  {
    title: "Framework Design",
    detail:
      "Built reusable Page Object Model frameworks with data- and keyword-driven execution for Energy Safe Victoria — reducing new test script development time by 35%.",
  },
  {
    title: "AI Feature Testing",
    detail:
      "Defined validation criteria for ML model outputs (image creation, prompt-output consistency) on Pixel devices — adopted by the wider 20-member device test team.",
  },
];
