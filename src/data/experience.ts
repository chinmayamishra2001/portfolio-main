export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  focus: string[];
  points: string[];
};

/** From the resume. Most recent first. */
export const experience: Experience[] = [
  {
    role: "RPA Developer",
    company: "Sterling Oil Exploration & Energy Production Co. Ltd",
    location: "Nigeria",
    period: "July 2024 – Present",
    current: true,
    focus: [
      "Enterprise automation",
      "Power Automate",
      "API integrations",
      "Python development",
      "ERP integrations",
      "Business process automation",
    ],
    points: [
      "Engineered and deployed enterprise-grade hyper-automation workflows, driving TMS Orchestrator, Finance Autopilot, Agentic AI Core and HR Orchestrator across critical business functions.",
      "Transformed business requirements into automation-ready technical solutions, working with stakeholders to identify process gaps and architect optimisation opportunities.",
      "Integrated document extraction (ABBYY Vantage) with Epicor ERP and connected Azure AD, Darwinbox and Freshservice through APIs and Python services.",
      "Supported enterprise data modernisation by migrating critical operational data to an in-house data centre.",
      "Orchestrated delivery across business, automation and IT teams from requirement gathering through deployment.",
      "Optimised ServiceNow-based MACD and requirement-management workflows, and resolved CUCM, gateway and IP telephony issues through root-cause analysis.",
    ],
  },
  {
    role: "Full Stack Developer (Training)",
    company: "J Spider",
    location: "Bangalore",
    period: "Aug 2023 – Dec 2023",
    focus: ["HTML / CSS / JavaScript", "SQL", "Java OOP"],
    points: [
      "Designed and developed responsive web interfaces with HTML, CSS and JavaScript from client requirements.",
      "Queried and managed relational databases with SQL for data-driven application features.",
      "Applied Java OOP principles to build modular, maintainable software.",
    ],
  },
  {
    role: "Support Engineer",
    company: "VOIP Trainers Private Limited",
    location: "Chennai",
    period: "Jul 2023 – Nov 2023",
    focus: ["Cisco CUCM", "Root-cause analysis", "Monitoring"],
    points: [
      "Administered Cisco Unified Communications Manager: call management, extensions, dial plans and device configuration.",
      "Diagnosed Cisco IP phone, Jabber and CIPC issues, reducing communication downtime by 20%.",
      "Investigated voice-quality issues (latency, jitter, packet loss, one-way audio) with network teams, and monitored environments with RTMT.",
    ],
  },
];
