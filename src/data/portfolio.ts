// Icons are local Devicon assets; stacks remain readable technology labels.
export const stackIcons = {
  React: "/icons/react.svg",
  Cypress: "/icons/cypress.svg",
  Selenium: "/icons/selenium.svg",
  TypeScript: "/icons/typescript.svg",
  "Tailwind CSS": "/icons/tailwindcss.svg",
  Java: "/icons/java.svg",
  "Spring Boot": "/icons/spring.svg",
  Postman: "/icons/postman.svg",
  Jest: "/icons/jest.svg",
  Vitest: "/icons/vitest.svg",
} as const;

export const profile = {
  name: "Ella",
  title: "Frontend Product Engineer",
  statement:
    "I build clear, dependable interfaces with React and TypeScript, connecting thoughtful user flows to the product logic behind them.",
  github: "https://github.com/gitdanie714",
  email: "mailto:daniellamarachi16@gmail.com",
  linkedIn: "www.linkedin.com/in/daniella-amarachi",
  cv: "https://docs.google.com/document/d/1zwie78Dz8pgT1GKT7bBxXJVqcNEWRnCe/edit?usp=drive_link&ouid=101062685791051712635&rtpof=true&sd=true",
};

export const projects = [
  {
    id: "scentara",
    title: "Scentara",
    kind: "E-commerce",
    summary:
      "A React perfume shop with a cart that keeps its state in localStorage.",
    problem:
      "TODO: Describe the user need or problem that shaped this project.",
    role:
      "Built a React perfume e-commerce app, including a Context API cart with localStorage persistence and EmailJS integration.",
    stack: ["React", "Context API", "EmailJS", "Tailwind CSS"],
    decisions:
      "Cart state is managed with Context API and persisted in localStorage. Paystack integration was explored.",
    challenge: "TODO: Describe a specific implementation challenge and how you solved it.",
    next: "TODO: Add a verified result or the next improvement you would make.",
    liveUrl: "https://scentara-nine.vercel.app",
    repoUrl: "https://github.com/gitdanie714/Scentara",
    linksTodo: false,
    caseStudyUrl: "",
    image: {
      src: "/images/scentara-preview.jpg",
      alt: "Scentara perfume store homepage with scent discovery and product navigation",
    },
  },
  {
    id: "video-conferencing",
    title: "AI video conferencing app",
    kind: "Collaborative project · Three-person team",
    summary:
      "A team-built video conferencing product where I focused on frontend work and frontend/backend communication.",
    problem:
      "TODO: Describe the product context and user problem without adding unverified outcomes.",
    role:
      "Worked on the frontend in a three-person team, integrated Google OAuth, and investigated authentication and CORS issues.",
    stack: ["React", "Amazon Nova AI", "Google OAuth"],
    decisions:
      "TODO: Describe a technical decision you made and why.",
    challenge:
      "Investigated authentication and CORS issues while connecting the frontend to the backend.",
    next: "TODO: Add a verified result or what you would improve next.",
    liveUrl: "https://thebeamapp.vercel.app/",
    repoUrl: "https://github.com/gitdanie714/beam-frontend-v1",
    caseStudyUrl: "",
    image: {
      src: "/images/video-preview.jpg",
      alt: "Beam AI meetings homepage highlighting its low-bandwidth meeting experience",
    },
  },
  {
    id: "crm",
    title: "CRM application",
    kind: "Quality engineering · CRM",
    summary:
      "API and UI testing across authentication, role-based access, bulk email, and automation workflows.",
    problem:
      "TODO: Describe the CRM context without identifying a client or disclosing confidential information.",
    role:
      "Software quality assurance work covering API and UI testing with Postman, Jest, Supertest, Vitest, and Selenium. TODO: Add your exact responsibilities and engagement type.",
    stack: ["Postman", "Jest", "Supertest", "Vitest", "Selenium"],
    decisions:
      "TODO: Describe your test approach and technical decisions based on the work you performed.",
    challenge:
      "TODO: Add a verified testing challenge and how you approached it.",
    next: "TODO: Add a verified result or what you would improve next.",
    liveUrl: "https://app.crm360online.com",
    repoUrl: "https://github.com/M360-Suites/CRM-client",
    caseStudyUrl: "/case-studies/crm",
    image: {
      src: "/images/crm-preview.jpg",
      alt: "CRM360 sign-in page and public CRM product preview",
    },
  },
  {
    id: "hrm",
    title: "HRM application",
    kind: "Quality engineering · HRM",
    summary:
      "API and UI testing adapted to HR workflows and role-based access.",
    problem:
      "TODO: Describe the HRM context and workflows tested without identifying a client or user.",
    role:
      "QA scope and tooling adapted to HR workflows and role-based access. TODO: Add your exact responsibilities, modules tested, and engagement type.",
    stack: ["Postman", "Jest", "Supertest", "Vitest", "Selenium"],
    decisions:
      "TODO: Describe your test approach and technical decisions based on the work you performed.",
    challenge:
      "TODO: Add a verified testing challenge and how you approached it.",
    next: "TODO: Add a verified result or what you would improve next.",
    liveUrl: "https://www.thehrm360.com",
    repoUrl: "https://github.com/M360-Suites/hrm360-clientside",
    caseStudyUrl: "/case-studies/hrm",
    image: {
      src: "/images/hrm-preview.jpg",
      alt: "HRM360 public homepage introducing its workforce management product",
    },
  },
] as const;

export const experience = [
  {
    role: "Software QA Engineer",
    organization: "M360 Solutions",
    context: "Marketing agency",
    period: "Aug 2026 – Present",
    highlights: [
      "Test and assure the quality of web products for agency clients, including Testing with Jest, Selenium & Postman.",
      "Carried out quality engineering on a CRM/HRM platform, covering authentication, role-based access control (RBAC), and tenant isolation.",
      "TODO: Add a verified bug, release, or process improvement and its real outcome, if available.",
    ],
  },
  {
    role: "Software Engineer",
    organization: "Freelancing",
    context: "",
    period: "Sept 2025 – July 2026",
    highlights: [
      "Developed full-stack applications and managed deployments and cloud configurations.",
      "Software Design & Engineering.",
    ],
  },
] as const;

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React", percentage: 85 },
      { name: "TypeScript", percentage: 85 },
      { name: "Tailwind CSS", percentage: 65 },
    ],
  },
  {
    title: "API & Backend",
    skills: [
      { name: "Java", percentage: 65 },
      { name: "Spring Boot", percentage: 65 },
      { name: "Frontend/backend integration", percentage: 65 },
    ],
  },
  {
    title: "Quality Engineering",
    skills: [
      { name: "Postman", percentage: 65 },
      { name: "Jest & Supertest", percentage: 65 },
      { name: "Vitest & Selenium", percentage: 65 },
      { name: "API and UI testing", percentage: 65 },
    ],
  },
  {
    title: "Product & Design",
    skills: [
      { name: "User-flow thinking", percentage: 40 },
      { name: "Product & UX practice", percentage: 40 },
      { name: "Branding / marketing interest", percentage: 40 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git & GitHub", percentage: 65 },
      { name: "EmailJS", percentage: 65 },
      { name: "Paystack integration", percentage: 40 },
    ],
  },
] as const;

export const bugCategories = [
  "Functional",
  "API",
  "UI",
  "Security",
  "Auth & Access",
] as const;

export const severities = ["Critical", "High", "Medium", "Low"] as const;

const bugReportSlots = Array.from({ length: 3 }, (_, index) => ({
  id: `TODO: ${index + 1}`,
  title: "TODO: Add a verified, sanitised bug title.",
  category: "TODO: Select a category.",
  severity: "TODO: Select a severity.",
  priority: "TODO: Set priority.",
  environment: "TODO: Add browser, device, build, and test environment.",
  steps: [
    "TODO: Add the first reproducible step.",
    "TODO: Add the next reproducible step.",
  ],
  expected: "TODO: Describe the expected behavior.",
  actual: "TODO: Describe the observed behavior.",
  evidence: "TODO: Attach a sanitised screenshot, request/response, or log.",
  status: "TODO: Add status or resolution, if known.",
}));

export const caseStudies = [
  {
    id: "crm",
    name: "CRM",
    title: "CRM application",
    overview:
      "TODO: Describe what the CRM does in a way that does not identify a client or expose confidential details.",
    modules: [
      "Authentication",
      "Role-based access",
      "Bulk email functionality",
      "Automation workflows",
    ],
    scope:
      "Software quality assurance work covering API and UI testing. TODO: Add your exact responsibilities and engagement type.",
    approach: [
      "Exercise authentication and role-based access across relevant user journeys.",
      "Validate bulk email behavior and automation workflow paths.",
      "Use Postman for API checks and the listed test tools for API/UI coverage.",
      "TODO: Describe security-related checks actually performed; do not imply a security audit.",
    ],
    patterns:
      "TODO: Add recurring patterns only after reviewing real, sanitised findings.",
    recommendations:
      "TODO: Add prevention recommendations grounded in your findings.",
    impact:
      "TODO: Explain how the testing improved product quality, without inventing metrics.",
    reports: bugReportSlots,
  },
  {
    id: "hrm",
    name: "HRM",
    title: "HRM application",
    overview:
      "TODO: Describe what the HRM does without naming a company, client, or user.",
    modules: ["TODO: List HR workflows or modules you tested."],
    scope:
      "TODO: Describe your testing scope and whether this was paid work, an internship, or a project.",
    approach: [
      "Adapt functional, API, and UI checks to the HR workflows and role-based access you tested.",
      "Use Postman for API checks and the listed test tools for API/UI coverage.",
      "TODO: Name authentication, bulk email, or automation workflows only if you tested them in this HRM.",
      "TODO: Describe security-related checks actually performed; do not imply a security audit.",
    ],
    patterns:
      "TODO: Add recurring patterns only after reviewing real, sanitised findings.",
    recommendations:
      "TODO: Add prevention recommendations grounded in your findings.",
    impact:
      "TODO: Explain how the testing improved product quality, without inventing metrics.",
    reports: bugReportSlots,
  },
] as const;

export const sampleSeleniumTest = `// TODO: Replace this illustrative sample with a real test you wrote.
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

class UserJourneyTest {
  @Test
  void TODO_describeVerifiedUserJourney() {
    WebDriver driver = new ChromeDriver();
    try {
      driver.get("TODO: application URL");
      driver.findElement(By.name("TODO: field name")).sendKeys("TODO: test value");
      driver.findElement(By.cssSelector("TODO: action selector")).click();
      assertTrue(driver.findElement(By.cssSelector("TODO: expected result selector")).isDisplayed());
    } finally {
      driver.quit();
    }
  }
}`;
