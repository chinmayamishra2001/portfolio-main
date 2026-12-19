export type SkillCategory = {
  id: string;
  index: string;
  title: string;
  blurb: string;
  icon: "code" | "layout" | "workflow" | "brain" | "cable" | "building";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    index: "01",
    title: "Programming",
    blurb: "The languages behind every bot, service and agent.",
    icon: "code",
    skills: ["Python", "JavaScript", "Node.js"],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend",
    blurb: "Fast, accessible interfaces and dashboards.",
    icon: "layout",
    skills: ["React", "Next.js", "HTML", "CSS"],
  },
  {
    id: "automation",
    index: "03",
    title: "Automation",
    blurb: "Hyper-automation for real business processes.",
    icon: "workflow",
    skills: ["Power Automate", "UiPath", "RPA"],
  },
  {
    id: "ai",
    index: "04",
    title: "AI",
    blurb: "Language models wired into production workflows.",
    icon: "brain",
    skills: ["LLMs", "RAG", "AI Agents", "LangChain"],
  },
  {
    id: "integration",
    index: "05",
    title: "Integration",
    blurb: "Connecting the systems a business already runs on.",
    icon: "cable",
    skills: ["REST APIs", "Microsoft Graph API"],
  },
  {
    id: "enterprise",
    index: "06",
    title: "Enterprise",
    blurb: "ERP and platform know-how.",
    icon: "building",
    skills: ["ERP Integration", "Epicor ERP", "Azure AD"],
  },
];

/** Platforms from the resume. */
export const platforms = ["Epicor ERP", "ABBYY Vantage", "Azure AD", "Darwinbox", "Freshservice", "ServiceNow", "Jira"];
