// Projects derived from the experience bullets in experience.ts. Every summary
// line is a condensation of text that already existed on the previous site — no
// project, client, metric or technology here is new. `roleId` links each project
// back to the job it was built in, and the full original bullets remain intact
// in the experience section.

export type Project = {
  id: string
  index: string
  title: string
  /** Role id in experience.ts this project was built in. */
  roleId: string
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
}

export const featured: Project[] = [
  {
    id: 'rag-platform',
    index: '01',
    title: 'Enterprise RAG Platform',
    roleId: 'techvify',
    org: 'Techvify Software',
    year: '2024 — Present',
    summary:
      'A production retrieval-augmented generation platform for querying heterogeneous enterprise documents.',
    metric: { value: '2,000+', label: 'users in production' },
    stack: ['Python', 'LangGraph', 'LangChain', 'FastAPI', 'Azure Cosmos DB', 'Azure Blob Storage'],
    detail:
      'A document intelligence pipeline ingests, parses, chunks and embeds PDF, DOCX, Excel and PowerPoint files into Azure Cosmos DB NoSQL with Vector Search, with raw documents in Azure Blob Storage. A Master Agent orchestration layer analyses user intent and routes requests across specialised RAG, SQL, Summary, In-depth Analysis and Web Search agents. FastAPI services stream token-level responses over Server-Sent Events with contextual source citations.',
  },
  {
    id: 'recruitment',
    index: '02',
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
    index: '03',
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
    id: 'palm-search',
    index: '04',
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
    index: '05',
    title: 'Real-Time Chatbot AI Integration',
    roleId: 'rikai',
    org: 'Rikai Mind',
    year: '2021 — 2023',
    summary:
      'Web APIs and a streaming data path putting a chatbot model into a live site.',
    metric: { value: '3,000+', label: 'users supported' },
    stack: ['FastAPI', 'Milvus', 'Kafka'],
    detail:
      'FastAPI services update the Milvus vector database and integrate the ChatbotAI model into the website, with Kafka handling real-time data processing.',
  },
  {
    id: 'grasp-detection',
    index: '06',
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
    id: 'trash-volume',
    title: 'Trash Volume Estimation',
    org: 'Rikai Mind',
    roleId: 'rikai',
    stack: ['Depth estimation', 'Keypoint R-CNN'],
    summary:
      'Depth estimation, keypoint detection and volume estimation combined to measure trash volume from images.',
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
