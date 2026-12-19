/**
 * Personal details, from the resume (Chinmaya Mishra Resume-1.pdf) and the brief.
 * Edit here; every section reads from this file.
 */
export const profile = {
  name: "Chinmaya Mishra",
  firstName: "Chinmaya",
  lastName: "Mishra",
  title: "Full-Stack Developer · RPA & AI Automation Engineer",
  roles: ["Full-Stack Developer", "RPA & AI Automation Engineer"],
  headline: "I build intelligent systems that make work smarter.",
  location: "Berhampur, Odisha, India",
  intro:
    "Computer Science graduate and RPA Developer focused on enterprise automation, intelligent applications, API integration and AI-powered solutions.",
  introLong:
    "At Sterling Oil Exploration & Energy Production Co. Ltd, I design and ship hyper-automation across HR, finance, travel and IT: UiPath and Power Automate workflows, Python and Node.js services, and LLM, RAG and agent-based tools that connect to the ERP, identity and ticketing systems teams already use.",
  objective:
    "To grow into an intelligent-automation architect role: designing AI-first systems where agents, document intelligence and reliable integrations remove repetitive work at enterprise scale, while staying hands-on with the code.",
  email: "chinmayam030@gmail.com",
  phoneDisplay: "+91 94392 39918",
  /** International format without "+" or spaces, used for tel: and wa.me links. */
  phoneE164: "919439239918",
  links: {
    linkedin: "https://www.linkedin.com/in/chinmaya-mishra-4809b234a/",
    github: "https://github.com/chinmayamishra2001",
  },
  resumePath: "/resume/Chinmaya-Mishra-Resume.pdf",
  photoPath: "/images/profile-cutout.webp",
  photoSize: { width: 1026, height: 1201 },
  education: {
    degree: "B.Tech, Computer Science & Engineering",
    school: "Vignan Institute of Technology and Management",
    city: "Berhampur, Odisha",
    period: "2019 – 2023",
  },
} as const;

export const whatsappLink = (text = "Hi Chinmaya, I came across your portfolio and would like to connect.") =>
  `https://wa.me/${profile.phoneE164}?text=${encodeURIComponent(text)}`;
