export interface NavLink {
  label: string
  href: string
  hasMenu?: boolean
}

export interface StatCard {
  value: string
  label: string
}

export interface ProjectItem {
  id: string
  index: string
  year: string
  role: string
  title: string
  summary: string
  metric: string
  tags: string[]
  href: string
}

export interface ExperienceRole {
  company: string
  role: string
  period: string
  location?: string
  highlights: {
    heading: string
    stack?: string
    bullets: string[]
  }[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface AwardItem {
  title: string
  detail: string
}

export interface SocialLink {
  label: string
  href: string
}

export const siteMeta = {
  brand: 'Prayag Bhoir',
  watermark: 'PRAYAG',
  title: 'Prayag Bhoir — AI Engineer II | Agentic AI & AWS',
  description:
    'AWS Certified AI Engineer delivering cloud-native Agentic AI solutions, multi-agent orchestration, RAG pipelines, and HITL workflows for Life Sciences & Pharma.',
  email: 'prayagbhoir8055@gmail.com',
  phone: '+91-8369204930',
  locationNote: 'AI Engineer II · New Mumbai · Agentic AI & Cloud',
}

export const navLinks: NavLink[] = [
  { label: 'Work', href: '#work', hasMenu: true },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
]

export const heroContent = {
  headlineLines: ['Agentic AI', 'Built for Production'],
  headlineLastPrefix: 'Not ',
  headlineItalicWord: 'Demos',
  subheadline:
    'AI Engineer delivering cloud-native multi-agent systems, RAG pipelines, and human-in-the-loop workflows across biopharma manufacturing and commercial insights.',
  ctaLabel: 'Explore Work',
  ctaHref: '#work',
}

export const midScrollContent = {
  eyebrow: '02 · Production Impact',
  title: 'Multi-agent systems in regulated enterprise.',
  copy: 'Owning end-to-end production use cases on AWS AgentCore, Strands, and Step Functions—from biopharma yield forecasting to GxP deviation & CAPA workflows.',
  stats: [
    { value: '~30%', label: 'Manual data-prep effort reduced via AWS ETL' },
    { value: '~35%', label: 'Manual labeling automated via LLM pipelines' },
  ] satisfies StatCard[],
}

export const climaxScrollContent = {
  eyebrow: '03 · Architecture & Governance',
  title: 'Orchestrating agents, data, and HITL.',
  copy: 'Combining AWS Bedrock, deterministic Step Functions, vector retrieval, and OpenTelemetry observability for reliable production AI.',
  ctaLabel: 'Explore Projects & Experience',
  ctaHref: '#work',
  ghostKpiValue: '4x Awards',
  ghostKpiLabel: 'Kudos, Brainiacs &\nClient Trailblazer',
  ghostBars: [38, 56, 48, 74, 92],
}

export const projects: ProjectItem[] = [
  {
    id: 'mct-yield-prediction',
    index: '01',
    year: 'Apexon · AWS LS',
    role: 'Phase 1 · Yield & Harvest',
    title: 'Manufacturing Control Tower — Yield Agent',
    summary:
      'Built the Yield Prediction & Harvest Scenario Agent end-to-end using statistical forecasting tools (EWMA, Cpk/Ppk, regression), what-if simulation APIs, an operator chatbot, and a one-click agent deployment pipeline.',
    metric: 'Biopharma Ops',
    tags: ['AWS Bedrock', 'AgentCore', 'Strands', 'Python'],
    href: '#experience',
  },
  {
    id: 'mct-deviation-capa',
    index: '02',
    year: 'Apexon · AWS LS',
    role: 'Phase 2 · Deviation & CAPA',
    title: 'Multi-Agent Deviation & HITL Approval',
    summary:
      'Engineered an orchestration layer coordinating Identification, Investigation, and CAPA agents with Step Functions and AgentCore, plus persona-based GxP HITL gates across operators, engineers, supervisors, and managers.',
    metric: 'GxP HITL Flow',
    tags: ['Step Functions', 'AgentCore', 'DynamoDB', 'API Gateway'],
    href: '#experience',
  },
  {
    id: 'pharma-competitive-intel',
    index: '03',
    year: 'Apexon · AWS LS',
    role: 'Commercial Insights',
    title: 'Pharma Competitive Intelligence Platform',
    summary:
      'Built the Campaign Optimizer Agent and Launch Insight Agent backed by a RAG pipeline grounded in internal commercial data and supporting workflow APIs.',
    metric: 'RAG Grounded',
    tags: ['AWS Bedrock', 'RAG', 'Lambda', 'Python'],
    href: '#experience',
  },
  {
    id: 'enterprise-data-llm',
    index: '04',
    year: 'IC4 & Bridgelabz',
    role: 'Data & LLM Engineering',
    title: 'Medallion Lakes & Dockerized LLM Pipelines',
    summary:
      'Delivered Medallion (Bronze–Silver–Gold) PySpark pipelines on Azure Databricks, AWS S3/Lambda ETL (~30% effort saved), LLM enrichment (~35% less manual labeling), a first RAG PoC, and Dockerized CI/CD workflows.',
    metric: '~35% Automated',
    tags: ['Azure Databricks', 'Delta Lake', 'PySpark', 'Docker'],
    href: '#experience',
  },
]

export const experiences: ExperienceRole[] = [
  {
    company: 'Apexon India Pvt. Ltd.',
    role: 'AI Engineer II',
    period: 'Nov 2024 – Present',
    highlights: [
      {
        heading: 'AWS LS — AI & Agent-Based Analytics Platform',
        stack:
          'AWS Bedrock, AgentCore, Strands, Step Functions, Lambda, DynamoDB, API Gateway, Python',
        bullets: [
          'MCT Phase 1 (Yield Prediction): Built Yield Prediction & Harvest Scenario Agent with EWMA, Cpk/Ppk, and regression tools, what-if simulation APIs, an operator yield chatbot, and one-click agent deployment.',
          'MCT Phase 2 (Deviation & CAPA): Orchestrated Identification, Investigation, and CAPA agents via Step Functions and AgentCore with persona-based GxP HITL approval gates and case state APIs.',
          'Competitive Intelligence: Built Campaign Optimizer and Launch Insight agents with a RAG pipeline grounding answers in internal commercial datasets.',
        ],
      },
      {
        heading: 'IC4 — Controlled Quality for Consumption',
        stack: 'Azure Databricks, Delta Lake, PySpark, SQL',
        bullets: [
          'Built and enhanced Medallion (Bronze–Silver–Gold) data ingestion pipelines using PySpark and SQL.',
          'Implemented enterprise data quality checks including validation rules, null checks, and deduplication across regulated domains.',
        ],
      },
    ],
  },
  {
    company: 'Bridgelabz',
    role: 'AI / Data Engineer',
    period: 'May 2024 – Nov 2024',
    location: 'Navi Mumbai',
    highlights: [
      {
        heading: 'Data Engineering, LLM Enrichment & RAG PoC',
        stack: 'Python, AWS S3, Lambda, REST APIs, Vector Retrieval, Docker',
        bullets: [
          'Engineered Python, S3, and Lambda ETL pipelines for structured and unstructured data, reducing manual data-prep effort by ~30%.',
          'Built LLM-integrated Python applications for classification, summarization, and enrichment, automating ~35% of manual labeling.',
          'Designed REST APIs linking AI models to enterprise services, prototyped the team’s first RAG PoC, and containerized components with Docker.',
        ],
      },
    ],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'SQL'],
  },
  {
    category: 'Generative AI & LLM',
    items: [
      'AWS Bedrock',
      'AgentCore',
      'Strands',
      'LangGraph',
      'MCP',
      'Prompt Engineering',
      'RAG',
      'Embeddings',
      'Bedrock Knowledge Bases',
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    items: [
      'Lambda',
      'Step Functions',
      'API Gateway',
      'SageMaker',
      'IoT SiteWise',
      'S3',
      'Cognito',
      'IAM',
      'CI/CD',
      'Docker',
      'Terraform',
      'CloudFormation',
      'Azure',
    ],
  },
  {
    category: 'Data & Orchestration',
    items: [
      'DynamoDB',
      'Aurora',
      'Redshift',
      'S3 Tables / Iceberg',
      'OpenSearch (Vector)',
      'Delta Lake',
      'Apache Airflow',
      'MWAA',
    ],
  },
  {
    category: 'Observability',
    items: [
      'CloudWatch',
      'X-Ray',
      'Bedrock Invocation Logging',
      'OpenTelemetry',
    ],
  },
  {
    category: 'Tools',
    items: ['GitHub', 'Claude Code', 'GitHub Copilot', 'Kiro', 'VS Code', 'Postman'],
  },
]

export const certification = {
  title: 'AWS Certified AI Practitioner',
  subtitle: 'AWS AI/ML services and agentic AI concepts',
}

export const awards: AwardItem[] = [
  {
    title: 'Kudos Award',
    detail: 'Ownership, accountability, and teamwork on project deliverables',
  },
  {
    title: 'Brainiacs Award',
    detail: 'Strong technical problem-solving ability',
  },
  {
    title: 'Client Trailblazer Award',
    detail: 'Going above and beyond to drive client outcomes',
  },
  {
    title: 'Early AI Adopter Recognition',
    detail: 'Proactively adopting emerging AI/agentic technologies in delivery',
  },
]

export const education = {
  degree: 'B.E. in Information Technology',
  period: '2020 – 2024',
  institution: 'Pillai HOC College of Engineering and Technology, Rasayani, Mumbai',
}

export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://in.linkedin.com/in/prayagbhoir' },
  { label: 'GitHub', href: 'https://github.com/Prayag321' },
  { label: 'Call +91-8369204930', href: 'tel:+918369204930' },
]
