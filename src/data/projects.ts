export type PreviewKind = "chat" | "whatsapp" | "invoice" | "dashboard" | "pipeline" | "document";

export type Project = {
  slug: string;
  title: string;
  short: string;
  category: "AI" | "Automation" | "Dashboard";
  year: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  /** Ordered stages shown as the architecture diagram. */
  architecture: { label: string; detail: string }[];
  tech: string[];
  preview: PreviewKind;
  /**
   * Optional real screenshot in /public (e.g. "/images/projects/vira.webp").
   * When set, it replaces the animated cover art.
   */
  screenshot?: string;
  /** Leave undefined when the repository is private; the UI then says so instead of linking. */
  github?: string;
  /** Only set for something actually deployed and public. */
  demo?: string;
  /**
   * true = the write-up was drafted from the project name and resume context and
   * still needs the owner's review. Purely a reminder; not rendered.
   */
  draft: boolean;
};

export const projects: Project[] = [
  {
    slug: "vira-enterprise-ai-assistant",
    title: "VIRA Enterprise AI Assistant",
    short: "A conversational assistant that answers from company knowledge and triggers automations.",
    category: "AI",
    year: "2025",
    overview:
      "VIRA is an internal AI assistant that lets employees ask questions in plain language and get answers grounded in company documents, with the ability to hand routine requests to automation workflows.",
    problem:
      "Policies, SOPs and system know-how were spread across documents and teams, so simple questions turned into tickets and repeated manual look-ups.",
    solution:
      "A retrieval-augmented LLM assistant: documents are chunked and indexed, relevant passages are retrieved for each question, and the model answers with that context. Intents that map to a known process are routed to automation instead of a human.",
    features: [
      "Natural-language Q&A grounded in indexed enterprise documents (RAG)",
      "Agent tools that call internal APIs and automation flows",
      "Conversation memory for follow-up questions",
      "Guardrails: answers limited to retrieved context",
    ],
    architecture: [
      { label: "Chat UI", detail: "Web / Teams front end" },
      { label: "API layer", detail: "Python service, auth, session memory" },
      { label: "Retriever", detail: "Embeddings + vector search over documents" },
      { label: "LLM agent", detail: "LangChain agent with tools" },
      { label: "Actions", detail: "Power Automate / REST integrations" },
    ],
    tech: ["Python", "LangChain", "LLM", "RAG", "REST APIs", "Power Automate"],
    preview: "chat",
    draft: true,
  },
  {
    slug: "whatsapp-mfa-reset-automation",
    title: "WhatsApp MFA Reset Automation",
    short: "Self-service MFA reset over WhatsApp, verified and executed through Microsoft Graph.",
    category: "Automation",
    year: "2025",
    overview:
      "A self-service flow that lets employees reset their multi-factor authentication from WhatsApp, after identity verification, without waiting on the IT service desk.",
    problem:
      "MFA resets are frequent, urgent and manual: users locked out of their accounts had to raise tickets and wait for an administrator.",
    solution:
      "A WhatsApp conversation collects the request, verifies the employee against HR and directory records, then calls Microsoft Graph to reset the registered authentication methods and logs the action to the service desk.",
    features: [
      "Guided WhatsApp conversation with step-by-step verification",
      "Identity checks against directory and HR data before any change",
      "MFA method reset via Microsoft Graph API",
      "Automatic ticket logging for audit trail",
    ],
    architecture: [
      { label: "WhatsApp", detail: "Business API webhook" },
      { label: "Flow engine", detail: "Power Automate / Python orchestration" },
      { label: "Verification", detail: "Azure AD + HR record checks" },
      { label: "Graph API", detail: "Reset authentication methods" },
      { label: "Audit", detail: "Freshservice / ServiceNow ticket" },
    ],
    tech: ["Power Automate", "Microsoft Graph API", "Azure AD", "Python", "WhatsApp API"],
    preview: "whatsapp",
    draft: true,
  },
  {
    slug: "ai-invoice-validation-engine",
    title: "AI Invoice Validation Engine",
    short: "Extracts invoice data and validates it against ERP records before posting.",
    category: "AI",
    year: "2025",
    overview:
      "An intelligent invoice pipeline that reads supplier invoices, validates every field against purchase orders and receipts in the ERP, and posts clean invoices automatically.",
    problem:
      "Accounts-payable teams keyed invoices by hand and cross-checked them against POs, which was slow and let mismatches slip through.",
    solution:
      "ABBYY Vantage extracts header and line data; a validation layer applies business rules and LLM checks for ambiguous fields; matched invoices post to Epicor ERP and exceptions go to a reviewer queue.",
    features: [
      "Document extraction for header and line items",
      "Two- and three-way matching against PO and receipt data",
      "Rule engine plus LLM checks for ambiguous fields",
      "Exception queue with reasons for human review",
    ],
    architecture: [
      { label: "Inbox", detail: "Email / shared folder intake" },
      { label: "Extraction", detail: "ABBYY Vantage skills" },
      { label: "Validation", detail: "Python rules + LLM checks" },
      { label: "ERP", detail: "Epicor REST / OData posting" },
      { label: "Review", detail: "Exception queue & notifications" },
    ],
    tech: ["ABBYY Vantage", "Epicor ERP", "Python", "LLM", "Power Automate", "OData"],
    preview: "invoice",
    draft: true,
  },
  {
    slug: "digitalization-tv-dashboard",
    title: "Digitalization TV Dashboard",
    short: "A wall-mounted live dashboard showing automation and operations KPIs.",
    category: "Dashboard",
    year: "2025",
    overview:
      "A full-screen dashboard designed for office TVs that shows the live state of digitalisation and automation work across departments.",
    problem:
      "Progress on automation and digitalisation was tracked in spreadsheets, so teams and leadership had no shared, real-time view.",
    solution:
      "A web dashboard that pulls metrics from automation logs and business systems through APIs, refreshes automatically, and cycles through views sized for a TV screen.",
    features: [
      "Auto-refreshing KPI tiles and trend charts",
      "Rotating views tuned for large displays",
      "Data pulled from automation logs and business APIs",
      "No interaction needed once launched",
    ],
    architecture: [
      { label: "Sources", detail: "Automation logs, ERP & HR APIs" },
      { label: "API", detail: "Node.js aggregation service" },
      { label: "Store", detail: "SQL metrics tables" },
      { label: "Dashboard", detail: "Web UI in kiosk mode" },
    ],
    tech: ["JavaScript", "Node.js", "SQL", "REST APIs", "HTML", "CSS"],
    preview: "dashboard",
    draft: true,
  },
  {
    slug: "intelligent-document-processing",
    title: "Intelligent Document Processing",
    short: "Classifies, extracts and routes business documents with IDP and LLMs.",
    category: "AI",
    year: "2025",
    overview:
      "An intelligent document processing service that classifies incoming documents, extracts structured data and routes the results to the right business system.",
    problem:
      "Mixed document types arrived through shared mailboxes and folders, and had to be sorted, read and re-typed by people.",
    solution:
      "Documents are classified first, then processed by the matching extraction model; LLMs handle unstructured text, confidence scores decide between straight-through processing and human review.",
    features: [
      "Automatic document classification",
      "Structured extraction with confidence scoring",
      "LLM summarisation for unstructured documents",
      "Routing to ERP, HR or ticketing systems",
    ],
    architecture: [
      { label: "Intake", detail: "Mailbox / folder watchers" },
      { label: "Classify", detail: "Document type detection" },
      { label: "Extract", detail: "ABBYY Vantage + LLM" },
      { label: "Validate", detail: "Confidence thresholds, rules" },
      { label: "Route", detail: "APIs into target systems" },
    ],
    tech: ["Intelligent Document Processing", "ABBYY Vantage", "Python", "LLM", "LangChain"],
    preview: "document",
    draft: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
