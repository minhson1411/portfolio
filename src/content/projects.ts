// Projects condensed from the experience bullets in experience.ts, plus personal
// projects. `roleId` links a project to the job it belongs to; personal projects
// have none.
//
// Describe client work by what it does. Never use a company's internal project or
// product name here, in `id`s included: they end up in the published files.

export type Project = {
  id: string
  index: string
  title: string
  /** Role id in experience.ts this project belongs to, if any. */
  roleId?: string
  org: string
  year: string
  /** One-line positioning, condensed from the source bullet. */
  summary: string
  /** Headline figure that appears in the source bullet, or null if none. */
  metric: { value: string; label: string } | null
  stack: string[]
  /** Longer description, condensed from the source bullet(s). */
  detail: string
  href?: string
  /** Text for the `href` link. */
  linkLabel?: string
}

export const featured: Project[] = [
  {
    id: 'device-support',
    index: '01',
    title: 'AI Troubleshooting Assistant for Medical Devices',
    roleId: 'epic-medical',
    org: 'Epic Medical',
    year: '2026 — Present',
    summary:
      'A production AI assistant that guides clinicians through medical device troubleshooting by chat, voice and QR scan.',
    metric: { value: '~17×', label: 'lower response latency' },
    stack: ['LangGraph', 'LangChain', 'Claude', 'AWS Bedrock', 'ChromaDB', 'PostgreSQL', 'FastAPI', 'WebRTC', 'Amazon Polly'],
    detail:
      'A master agent routes each request to specialised agents powered by Claude on AWS Bedrock. Answers come from verified, clinician-approved content through semantic vector search. Deterministic fast paths and a lightweight decision model cut AI decision cost by about 95%, and an evaluation framework held accuracy at 99% across multi-turn production scenarios. A real-time voice pipeline keeps it hands-free at the bedside.',
  },
  {
    id: 'rag-platform',
    index: '02',
    title: 'Enterprise RAG Platform',
    roleId: 'techvify',
    org: 'Techvify Software',
    year: '2024 — 2026',
    summary:
      'A production retrieval-augmented generation platform for querying heterogeneous enterprise documents.',
    metric: { value: '2,000+', label: 'users in production' },
    stack: ['Python', 'LangGraph', 'LangChain', 'FastAPI', 'Azure Cosmos DB', 'Azure Blob Storage'],
    detail:
      'A document intelligence pipeline ingests, parses, chunks and embeds PDF, DOCX, Excel and PowerPoint files into Azure Cosmos DB NoSQL with Vector Search, with raw documents in Azure Blob Storage. A Master Agent orchestration layer analyses user intent and routes requests across specialised RAG, SQL, Summary, In-depth Analysis and Web Search agents. FastAPI services stream token-level responses over Server-Sent Events with contextual source citations.',
  },
  {
    id: 'event-platform',
    index: '03',
    title: 'High-Throughput Event Processing & Transaction Platform',
    roleId: 'epic-medical',
    org: 'Epic Medical (independent project)',
    year: '2026',
    summary:
      'A distributed Rust platform for high-volume business transactions and asynchronous workloads.',
    metric: null,
    stack: ['Rust', 'Tokio', 'Axum', 'Apache Kafka', 'Redis', 'PostgreSQL', 'SQLx', 'Docker', 'OpenTelemetry', 'AWS ECS'],
    detail:
      'Tokio channels, bounded queues and backpressure coordinate concurrent work. Kafka consumer groups with idempotent consumers keep events ordered per entity, while Redis locks with unique tokens and PostgreSQL row-level locking prevent conflicting transactions. A transactional outbox with retry and recovery makes delivery reliable, and OpenTelemetry tracing exposes bottlenecks.',
  },
  {
    id: 'recruitment',
    index: '04',
    title: 'AI Recruitment & Candidate Matching',
    roleId: 'omigroup',
    org: 'OmiGroup',
    year: '2023 — 2024',
    summary:
      'A full-stack automated recruitment system doing semantic candidate-to-job matching.',
    metric: { value: '30%', label: 'operational efficiency gain' },
    stack: ['Python', 'FastAPI', 'Streamlit', 'Gemini', 'PostgreSQL'],
    detail:
      'Gemini LLM handles precise data extraction and semantic matching of candidates against job requirements. A PostgreSQL schema was architected and scaled to store and handle complex candidate search queries, streamlining recruitment workflows.',
  },
  {
    id: 'scorecard',
    index: '05',
    title: 'Golf Scorecard Recognition',
    roleId: 'omigroup',
    org: 'OmiGroup',
    year: '2023 — 2024',
    summary:
      'An end-to-end automated scoring system that reads golf scorecards from images.',
    metric: { value: '4,000+', label: 'active users' },
    stack: ['YOLOv7', 'PyTorch', 'FastAPI', 'AWS'],
    detail:
      'Designed and deployed as a production computer vision service, scaled to support over 4,000 active users.',
  },
  {
    id: 'workday-planner',
    index: '06',
    title: 'Workday Planner',
    org: 'Personal project',
    year: '2026',
    summary:
      'A daily planner and time tracker that turns remote work sessions into a clear weekly report.',
    metric: null,
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Recharts', 'Vercel'],
    detail:
      'Plan tasks into time blocks, track work sessions with one click, and get an alarm when a block starts or ends. Reports compare planned and actual hours, with category splits, productivity trends and per-task breakdowns. Row Level Security keeps each user’s data private, and database constraints rule out overlapping sessions.',
    href: 'https://workday-planner-five.vercel.app/',
    linkLabel: 'Open the app',
  },
  {
    id: 'palm-search',
    index: '07',
    title: 'Palm Line Search Service',
    roleId: 'eastgate',
    org: 'Eastgate Software',
    year: '2020 — 2021',
    summary:
      'A visual similarity search service over a database of three thousand hands.',
    metric: { value: '0.04s', label: 'response time per request' },
    stack: ['ResNet101', 'Triplet loss', 'Faiss'],
    detail:
      'ResNet101 with triplet loss extracts features from palm line hand images at 90% accuracy, with Faiss powering retrieval across the database at a response time of 0.04 seconds per request.',
  },
  {
    id: 'chatbot-milvus',
    index: '08',
    title: 'Real-Time Chatbot AI Integration',
    roleId: 'rikai',
    org: 'Rikai Mind',
    year: '2021 — 2023',
    summary:
      'Web APIs and a streaming data path putting a chatbot model into a live site.',
    metric: { value: '3,000+', label: 'users supported' },
    stack: ['FastAPI', 'Milvus', 'Kafka'],
    detail:
      'FastAPI services update the Milvus vector database and integrate an AI chatbot into the website, with Kafka handling real-time data processing.',
  },
  {
    id: 'grasp-detection',
    index: '09',
    title: 'One-stage Robotic Grasp Detection',
    roleId: 'rikai',
    org: 'Published research',
    year: '2023',
    summary:
      'Peer-reviewed research presented at the 15th IEEE KSE conference.',
    metric: null,
    stack: ['Computer vision', 'Deep learning'],
    detail:
      'Nguyen Van Giang, Nguyen Minh Son, Kieu Anh Van, Tran Cat Khanh, Pham Ngoc Minh, Dinh Viet Sang — presented at The 15th IEEE International Conference on Knowledge and Systems Engineering (KSE2023).',
    href: 'https://drive.google.com/file/d/1MUMNBPvSr69QhekBXYdfEw6rRptVOYIF/view?usp=sharing',
    linkLabel: 'Read the paper',
  },
]

/** Shorter-form work, also drawn from the experience bullets. */
export const alsoBuilt: Pick<Project, 'id' | 'title' | 'org' | 'roleId' | 'stack' | 'summary'>[] = [
  {
    id: 'health-chatbot',
    title: 'Healthcare Assessment Chatbot & OCR',
    org: 'OmiGroup',
    roleId: 'omigroup',
    stack: ['GPT-4 API', 'PaddleOCR'],
    summary:
      'A production health-assessment chatbot with automated text extraction from scanned PDF documents.',
  },
  {
    id: 'session-platform',
    title: 'Persistent Session & Conversation History',
    org: 'OmiGroup',
    roleId: 'omigroup',
    stack: ['Spring Boot', 'Angular', 'AWS', 'MySQL'],
    summary:
      'Full-stack deployment with persistent session handling, driving a 25% increase in user engagement.',
  },
  {
    id: 'weather-etl',
    title: 'Real-Time Weather ETL',
    org: 'Rikai Mind',
    roleId: 'rikai',
    stack: ['Airflow', 'OpenWeatherMap API', 'AWS S3'],
    summary:
      'An automated ETL process extracting, transforming and loading real-time weather data into S3.',
  },
  {
    id: 'odoo-chatfuel',
    title: 'Odoo → Messenger Chat Integration',
    org: 'Rikai Mind',
    roleId: 'rikai',
    stack: ['REST APIs', 'Odoo', 'Chatfuel'],
    summary:
      'An API system retrieving Odoo data into a chat script, handling customer inquiries via Messenger.',
  },
  {
    id: 'comic-backend',
    title: 'Comic Web & App Backend',
    org: 'Rikai Mind',
    roleId: 'rikai',
    stack: ['Go', 'Jira'],
    summary:
      'Backend engineering for a Japanese client: API development, database updates and maintenance.',
  },
  {
    id: 'logo-dataset',
    title: 'Text-to-Logo Dataset Pipeline',
    org: 'Rikai Mind',
    roleId: 'rikai',
    stack: ['Scrapy', 'Selenium', 'Beautiful Soup', 'PySpark'],
    summary:
      'Systematic crawling and batch processing of logo images to enrich text-to-logo generator training data.',
  },
  {
    id: 'serial-number',
    title: 'Car Serial Number Recognition',
    org: 'Eastgate Software',
    roleId: 'eastgate',
    stack: ['YOLOv5 OBB'],
    summary:
      'Identification of car serial numbers from noisy data at 87% accuracy.',
  },
  {
    id: 'invoice-kie',
    title: 'Invoice Key Information Extraction',
    org: 'Eastgate Software',
    roleId: 'eastgate',
    stack: ['MMOCR'],
    summary:
      'Augmented and trained invoice data for key information extraction, reaching 92% accuracy.',
  },
  {
    id: 'tensorrt',
    title: 'Inference Optimisation',
    org: 'Eastgate Software',
    roleId: 'eastgate',
    stack: ['TensorRT', 'TensorFlow', 'PyTorch'],
    summary:
      'Converted models from TensorFlow and PyTorch to TensorRT, doubling inference speed.',
  },
]
