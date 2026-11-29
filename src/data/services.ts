/**
 * The six service lines of V K Global.
 * Only capabilities confirmed by the founder's profile are described.
 * `titleParts` drives the serif-italic accent inside page banners.
 */
export interface Capability {
  title: string;
  description: string;
}

export interface Service {
  slug: string;
  icon: string;
  title: string;
  cardDescription: string;
  bullets: string[];
  bannerTitle: { pre: string; em: string; post: string };
  lead: string;
  overview: string[];
  capabilities: Capability[];
  requirements: string[];
  approach: { title: string; description: string }[];
  tools: string[];
  caseNote: string;
}

export const services: Service[] = [
  {
    slug: "data-processing",
    icon: "Database",
    title: "Data Processing & Operations Management",
    cardDescription:
      "End-to-end processing, consolidation and delivery of research and operational data through structured workflows.",
    bullets: [
      "Data consolidation & standardization",
      "Cleaning, validation & workflows",
      "Operational & delivery management",
    ],
    bannerTitle: { pre: "Data Processing &", em: "Operations", post: "Management" },
    lead: "Structured, accurate and dependable handling of data — from raw intake to final delivery.",
    overview: [
      "Data processing sits at the centre of every research and analytics program. V K Global manages the full operational cycle — receiving raw data, understanding its structure, and converting it into clean, standardized, decision-ready datasets.",
      "Engagements are run with documented workflows, defined checkpoints and clear delivery coordination, so that quality and timelines remain predictable even when inputs change mid-project.",
    ],
    capabilities: [
      { title: "Data Consolidation", description: "Combining datasets from multiple sources, formats or markets into one structured base." },
      { title: "Data Standardization", description: "Aligning variables, codes and layouts to a consistent master specification." },
      { title: "Data Cleaning", description: "Identifying and resolving duplicates, gaps, inconsistencies and structural errors." },
      { title: "Data Validation", description: "Verifying processed data against specifications before it moves downstream." },
      { title: "Processing Workflows", description: "Designing repeatable, documented steps from intake to output." },
      { title: "Delivery Coordination", description: "Managing final file preparation and transfer to designated locations." },
    ],
    requirements: [
      "Raw data files in any structure or format",
      "Output templates, tabulation plans or data maps",
      "Delivery timelines and file-format specifications",
      "Quality expectations and validation rules",
      "Client research-team points of contact",
    ],
    approach: [
      { title: "Requirement Mapping", description: "Review data structures, formats and expected outputs with the client team." },
      { title: "Workflow Design", description: "Define processing steps, validation checkpoints and responsibilities." },
      { title: "Processing & Validation", description: "Clean, standardize and verify data against the agreed specification." },
      { title: "Delivery & Handover", description: "Prepare final files, document decisions and transfer to designated locations." },
    ],
    tools: ["SPSS", "Quantum", "Structured SOP frameworks"],
    caseNote:
      "See how 34 differently structured country datasets were consolidated into a single master dataset after a mid-project requirement change.",
  },
  {
    slug: "market-research",
    icon: "Globe2",
    title: "Market Research Data Processing",
    cardDescription:
      "Survey data management, multi-market handling and regional consolidation for research programs.",
    bullets: [
      "Survey & multi-market data handling",
      "Regional data consolidation",
      "Research project coordination",
    ],
    bannerTitle: { pre: "Market Research", em: "Data", post: "Processing" },
    lead: "Reliable processing support for research teams running single-market and multi-country studies.",
    overview: [
      "Research teams need processing partners who understand survey data — questionnaires, sampling structures, quotas, weighting and the realities of coordinating across markets.",
      "V K Global provides dedicated market research data processing: managing survey data from intake through validation, consolidating regional files, and coordinating with research teams so that deliverables arrive exactly where they are needed.",
    ],
    capabilities: [
      { title: "Survey Data Management", description: "Handling wave, tracker and ad-hoc survey data with disciplined version control." },
      { title: "Multi-Market Handling", description: "Processing datasets across many countries with differing structures and languages." },
      { title: "Regional Consolidation", description: "Merging market-level files into regional and global datasets without losing detail." },
      { title: "Research Data Validation", description: "Checking processed outputs against questionnaires and tabulation plans." },
      { title: "Project Coordination", description: "Aligning research teams, fieldwork partners and processing schedules." },
      { title: "Deliverable Preparation", description: "Producing final tables, datasets and documentation in agreed formats." },
    ],
    requirements: [
      "Survey data files and questionnaires",
      "Market-wise structure variations and layouts",
      "Tabulation plans and cross-break requirements",
      "Weighting specifications and targets",
      "Delivery deadlines across time zones",
    ],
    approach: [
      { title: "Requirement Review", description: "Study questionnaires, data structures and market-specific differences." },
      { title: "Market-Wise Plan", description: "Define a processing sequence that scales across all markets in scope." },
      { title: "Consolidation & Validation", description: "Merge regional files and verify outputs against the master specification." },
      { title: "Deliverable Transfer", description: "Place validated files in the designated locations and confirm receipt." },
    ],
    tools: ["SPSS", "Quantum", "Structured validation checklists"],
    caseNote:
      "A documented 34-market program — consolidated mid-project into one master dataset and delivered with minimal revisions.",
  },
  {
    slug: "statistical-analysis",
    icon: "LineChart",
    title: "Statistical Analysis & Tabulation",
    cardDescription:
      "SPSS data processing, Quantum tabulation, weighting and decision-ready analytical tables.",
    bullets: [
      "SPSS processing & Quantum tabulation",
      "Weighting & statistical analysis",
      "Analytical table preparation",
    ],
    bannerTitle: { pre: "Statistical Analysis &", em: "Tabulation", post: "" },
    lead: "From cleaned data to decision-ready tables and statistical outputs.",
    overview: [
      "Analysis is only as good as the data behind it. V K Global prepares datasets for reliable analysis and produces tabulation that research teams can present with confidence.",
      "Work spans SPSS-based processing, Quantum tabulation, weighting and the preparation of analytical tables — always validated against the agreed data maps and tab plans before delivery.",
    ],
    capabilities: [
      { title: "SPSS Data Processing", description: "Dataset preparation, derived variables and syntax-based processing in SPSS." },
      { title: "Quantum Tabulation", description: "Running and verifying Quantum tables against tabulation specifications." },
      { title: "Statistical Analysis", description: "Supporting analysis with appropriate statistical treatment of survey data." },
      { title: "Data Weighting", description: "Applying and verifying weighting schemes across markets and audiences." },
      { title: "Analytical Tables", description: "Preparing clear, presentation-ready cross-breaks and summary tables." },
      { title: "Output Validation", description: "Reconciling every table against the data map before it is released." },
    ],
    requirements: [
      "Cleaned datasets with data maps or questionnaires",
      "Tabulation plans, banners and break structures",
      "Weighting variables, targets and scheme details",
      "Significance testing preferences, where applicable",
      "Output formats and delivery templates",
    ],
    approach: [
      { title: "Tab Plan Review", description: "Confirm break structures, bases and expected outputs with the research team." },
      { title: "Weighting & Setup", description: "Apply weighting schemes and prepare the processing environment." },
      { title: "Table Run & Verification", description: "Run tables and reconcile results against the specification." },
      { title: "Review & Delivery", description: "Complete final checks and deliver tables in the agreed format." },
    ],
    tools: ["SPSS", "Quantum"],
    caseNote:
      "Within the documented 34-market program, weighting requirements across most markets were managed and final tables were delivered with minimal revisions.",
  },
  {
    slug: "data-quality",
    icon: "ShieldCheck",
    title: "Data Quality Assurance",
    cardDescription:
      "Quality control, accuracy checks, root cause analysis and KPI monitoring across data operations.",
    bullets: [
      "Quality control frameworks",
      "Accuracy checks & validation",
      "Root cause analysis & KPIs",
    ],
    bannerTitle: { pre: "Data Quality", em: "Assurance", post: "" },
    lead: "Protecting decision-making with disciplined checks at every stage of the pipeline.",
    overview: [
      "Quality cannot be inspected in at the end of a project — it has to be designed into the workflow. V K Global builds quality checkpoints into every engagement, from data intake to final delivery.",
      "Beyond checking outputs, the practice covers root cause analysis and KPI monitoring, so recurring issues are corrected at the source and quality performance remains visible over time.",
    ],
    capabilities: [
      { title: "Quality Control Frameworks", description: "Structured QC procedures embedded across the processing workflow." },
      { title: "Accuracy Checks", description: "Systematic verification of data, tables and deliverables against specifications." },
      { title: "Validation Routines", description: "Repeatable validation steps applied at defined project checkpoints." },
      { title: "Root Cause Analysis", description: "Tracing errors to their source and correcting the process, not just the output." },
      { title: "Quality Monitoring", description: "Ongoing review of quality indicators across projects and teams." },
      { title: "KPI Management", description: "Defining, tracking and reporting the metrics that matter to delivery." },
    ],
    requirements: [
      "Defined quality benchmarks and tolerance levels",
      "Existing error or issue logs, where available",
      "Process documentation and workflow descriptions",
      "Escalation paths for exceptions",
      "Review cadence and reporting expectations",
    ],
    approach: [
      { title: "Benchmark Definition", description: "Agree what quality means in measurable terms for the engagement." },
      { title: "Checkpoint Design", description: "Place validation and review points at the highest-risk stages." },
      { title: "Monitoring & RCA", description: "Track indicators and trace recurring issues to their root causes." },
      { title: "Corrective Action", description: "Fix the process, document the change and verify the improvement." },
    ],
    tools: ["Structured QC checklists", "SPSS validation routines", "Documented escalation frameworks"],
    caseNote:
      "The documented 34-market program was delivered within a client-set minimum efficiency target of 80%.",
  },
  {
    slug: "project-management",
    icon: "ClipboardList",
    title: "Project & Operations Management",
    cardDescription:
      "Planning, resource allocation, team coordination and delivery management for data projects.",
    bullets: [
      "Planning & resource allocation",
      "Team & workload management",
      "Client & delivery coordination",
    ],
    bannerTitle: { pre: "Project &", em: "Operations", post: "Management" },
    lead: "Keeping complex data projects organized, resourced and on schedule.",
    overview: [
      "Data projects fail less often on technique and more often on coordination. V K Global brings structured project and operations management to research and analytics work — planning, resourcing and steering delivery from start to finish.",
      "With experience leading teams of 20+ professionals and coordinating with international stakeholders, the practice keeps workloads realistic, communication clear and delivery dates dependable.",
    ],
    capabilities: [
      { title: "Project Planning", description: "Translating scope into workflows, milestones and realistic schedules." },
      { title: "Resource Allocation", description: "Matching skills and capacity to the demands of each project stage." },
      { title: "Workload Planning", description: "Balancing team load across concurrent projects and deadlines." },
      { title: "Team Management", description: "Directing, supporting and developing teams of 20+ professionals." },
      { title: "Performance Monitoring", description: "Tracking progress and quality against agreed indicators." },
      { title: "Client Coordination", description: "Managing communication with international clients and research teams." },
    ],
    requirements: [
      "Project scope, milestones and deliverable list",
      "Team structure and capacity information",
      "Preferred client communication cadence",
      "Reporting formats and review points",
      "Known risks, dependencies or constraints",
    ],
    approach: [
      { title: "Scope & Plan", description: "Define deliverables, milestones and the operating plan with the client." },
      { title: "Resource & Schedule", description: "Allocate people and workload across the project timeline." },
      { title: "Execute & Monitor", description: "Run the plan while tracking progress, quality and emerging risks." },
      { title: "Review & Report", description: "Report status transparently and close out lessons learned." },
    ],
    tools: ["Workload planning frameworks", "Performance tracking templates", "Structured status reporting"],
    caseNote:
      "The documented program required revised requirements, new workflows and coordinated delivery across 34 markets — executed without missing the client's targets.",
  },
  {
    slug: "process-improvement",
    icon: "Workflow",
    title: "Process Improvement & SOP Development",
    cardDescription:
      "Workflow standardization, SOP development, training and coaching for stronger operations.",
    bullets: [
      "Workflow standardization",
      "SOP development & documentation",
      "Training, coaching & follow-through",
    ],
    bannerTitle: { pre: "Process Improvement &", em: "SOP", post: "Development" },
    lead: "Building repeatable, teachable processes that raise the floor on quality and speed.",
    overview: [
      "Consistent output comes from consistent process. V K Global reviews existing workflows, identifies where errors and delays originate, and turns the improved way of working into clear, practical SOPs.",
      "Improvement only sticks when people own it — so documentation is paired with training, coaching and performance follow-through until the new standard becomes the normal standard.",
    ],
    capabilities: [
      { title: "Workflow Standardization", description: "Bringing consistency to how work moves through the team." },
      { title: "SOP Development", description: "Writing clear, usable standard operating procedures for every key task." },
      { title: "Process Improvement", description: "Redesigning steps to remove errors, rework and avoidable delays." },
      { title: "Efficiency Reviews", description: "Assessing operational efficiency against defined targets." },
      { title: "Training & Coaching", description: "Equipping team members to execute and sustain the new process." },
      { title: "Performance Management", description: "Aligning individual performance with process quality goals." },
    ],
    requirements: [
      "Existing workflow or process documentation",
      "Known pain points, error patterns or delays",
      "Team structure and skill profiles",
      "Target KPIs or quality benchmarks",
      "Stakeholders available for review sessions",
    ],
    approach: [
      { title: "Current-State Review", description: "Map how work actually happens, including exceptions and workarounds." },
      { title: "SOP Drafting", description: "Document the improved process in clear, task-level SOPs." },
      { title: "Implementation Support", description: "Guide the team through adoption and refine the process in practice." },
      { title: "Training & Measurement", description: "Train, coach and track performance against the agreed KPIs." },
    ],
    tools: ["SOP documentation frameworks", "Training material templates", "Performance review structures"],
    caseNote:
      "Structured processes were central to delivering the documented 34-market consolidation under a revised requirement.",
  },
];

export const getService = (slug: string | undefined): Service | undefined =>
  services.find((s) => s.slug === slug);
