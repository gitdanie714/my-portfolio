export type SkillLevel = "Proficient" | "Familiar" | "Learning";

export const profile = {
  name: "Ella",
  title: "Frontend Product Engineer",
  statement:
    "I build clear, dependable interfaces with React and TypeScript, connecting thoughtful user flows to the product logic behind them.",
  github: "https://github.com/gitdanie714",
  email: "mailto:daniellamarachi16@gmail.com",
  linkedIn: "www.linkedin.com/in/daniella-amarachi",
  cv: "",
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
    stack: [
      "React",
      "Context API",
      "localStorage",
      "EmailJS",
      "Tailwind CSS",
    ],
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
    stack: ["Frontend (TODO: confirm exact stack)", "Google OAuth"],
    decisions:
      "TODO: Describe a technical decision you made and why.",
    challenge:
      "Investigated authentication and CORS issues while connecting the frontend to the backend.",
    next: "TODO: Add a verified result or what you would improve next.",
    liveUrl: "",
    repoUrl: "",
    linksTodo: true,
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
      "Software quality assurance work covering API and UI testing with Postman, Jest, Supertest, Vitest, and Playwright. TODO: Add your exact responsibilities and engagement type.",
    stack: ["Postman", "Jest", "Supertest", "Vitest", "Playwright"],
    decisions:
      "TODO: Describe your test approach and technical decisions based on the work you performed.",
    challenge:
      "TODO: Add a verified testing challenge and how you approached it.",
    next: "TODO: Add a verified result or what you would improve next.",
    liveUrl: "https://app.crm360online.com",
    repoUrl: "https://github.com/M360-Suites/CRM-client",
    linksTodo: true,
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
    stack: ["Postman", "Jest", "Supertest", "Vitest", "Playwright"],
    decisions:
      "TODO: Describe your test approach and technical decisions based on the work you performed.",
    challenge:
      "TODO: Add a verified testing challenge and how you approached it.",
    next: "TODO: Add a verified result or what you would improve next.",
    liveUrl: "https://www.thehrm360.com",
    repoUrl: "https://github.com/M360-Suites/hrm360-clientside",
    linksTodo: true,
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
      "Test and assure the quality of web products for agency clients, including API testing with Postman.",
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

export const skillGroups: {
  title: string;
  skills: { name: string; level: SkillLevel }[];
}[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React", level: "Proficient" },
      { name: "TypeScript", level: "Proficient" },
      { name: "Tailwind CSS", level: "Familiar" },
    ],
  },
  {
    title: "API & Backend",
    skills: [
      { name: "Java", level: "Familiar" },
      { name: "Spring Boot", level: "Familiar" },
      { name: "Frontend/backend integration", level: "Familiar" },
    ],
  },
  {
    title: "Quality Engineering",
    skills: [
      { name: "Postman", level: "Familiar" },
      { name: "Jest & Supertest", level: "Familiar" },
      { name: "Vitest & Playwright", level: "Familiar" },
      { name: "API and UI testing", level: "Familiar" },
    ],
  },
  {
    title: "Product & Design",
    skills: [
      { name: "User-flow thinking", level: "Learning" },
      { name: "Product & UX practice", level: "Learning" },
      { name: "Branding / marketing interest", level: "Learning" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git & GitHub", level: "Familiar" },
      { name: "EmailJS", level: "Familiar" },
      { name: "Paystack integration", level: "Learning" },
    ],
  },
];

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

export const samplePlaywrightTest = `// TODO: Replace this illustrative sample with a real test you wrote.
import { test, expect } from "@playwright/test";

test("TODO: describe a verified user journey", async ({ page }) => {
  await page.goto("TODO: application URL");
  await page.getByLabel("TODO: accessible field label").fill("TODO: test value");
  await page.getByRole("button", { name: "TODO: action" }).click();
  await expect(page.getByText("TODO: expected result")).toBeVisible();
});`;
