// Experience content, extracted verbatim from the previous site (legacy/index.html).
// Bullet text is unchanged from the original; only the leading "●" marker was
// removed, since the list marker is now supplied by the design system.

import logo_techvify from '../assets/imgs/techvify.png'
import logo_omigroup from '../assets/imgs/omigroup.jpg'
import logo_rikai from '../assets/imgs/rikai.jpg'
import logo_eastgate from '../assets/imgs/eastgate.jpeg'

export type Role = {
  id: string
  company: string
  location: string
  title: string
  period: string
  start: string
  end: string
  logo: string
  bullets: string[]
}

export const roles: Role[] = [
  {
    id: "techvify",
    company: "Techvify Software",
    location: "Vietnam",
    title: "Software Engineer / AI Engineer",
    period: "Dec 2024 - Present",
    start: "Dec 2024",
    end: "Present",
    logo: logo_techvify,
    bullets: [
      "Engineered and productionized an enterprise-grade Retrieval-Augmented Generation (RAG) platform that enables 2,000+ users to upload and query heterogeneous enterprise documents, including PDF, DOCX, Excel, and PowerPoint, for knowledge discovery and contextual question answering",
      "Designed and implemented a scalable document intelligence pipeline using Python to ingest, parse, chunk, and transform multi-format documents into vector embeddings using an embedding model, storing vectors in Azure Cosmos DB NoSQL with Vector Search and raw documents in Azure Blob Storage",
      "Architected and implemented a multi-agent AI workflow using LangGraph and LangChain, integrating specialized RAG, SQL, Summary, In-depth Analysis, and Web Search agents to support multi-step reasoning and tool-augmented LLM workflows across heterogeneous data sources",
      "Designed a Master Agent orchestration layer that dynamically analyzes user intent and routes requests to the appropriate specialized agents, coordinating multiple LLM calls and data sources to improve response accuracy, reasoning quality, and task completion",
      "Developed production-grade FastAPI services with Server-Sent Events (SSE) to stream token-level LLM responses in real time, providing a Copilot-style user experience with structured responses, contextual source citations, and sensitive-content validation",
      "Implemented reusable prompt templates, structured reasoning workflows, and post-processing pipelines with LangChain and LangGraph to standardize LLM behavior, improve response consistency, and maintain explainable multi-agent execution flows",
      "Optimized the end-to-end RAG and agentic retrieval workflow across document ingestion, vector search, context construction, and LLM generation, achieving approximately 92% query accuracy while maintaining responsive performance for a production user base of 2,000+ users",
      "Collaborated across engineering and product teams to move AI capabilities from prototype to production, contributing to system architecture, API design, debugging, performance optimization, and continuous improvement of the production AI platform",
    ],
  },
  {
    id: "omigroup",
    company: "OmiGroup",
    location: "Vietnam",
    title: "AI Engineer",
    period: "Jun 2023 - Nov 2024",
    start: "Jun 2023",
    end: "Nov 2024",
    logo: logo_omigroup,
    bullets: [
      "AI-Powered Recruitment Platform: Engineered a full-stack automated recruitment and candidate matching system using Python, FastAPI, and Streamlit, integrating Gemini LLM for precise data extraction and semantic candidate-to-job requirement matching",
      "Database & Search Optimization: Architected and scaled a PostgreSQL database schema to store and handle complex candidate search queries, streamlining recruitment workflows and increasing operational efficiency by 30%",
      "Healthcare Chatbot & OCR Pipeline: Developed a production-grade health-assessment chatbot leveraging the GPT-4 API and PaddleOCR for automated text extraction from scanned PDF documents, optimizing data analysis pipelines and recommendation accuracy",
      "Full-Stack System Deployment: Deployed robust full-stack applications using Spring Boot, Angular, and AWS cloud infrastructure, implementing persistent session handling and personalized conversation history in MySQL to drive a 25% increase in user engagement",
      "Computer Vision Scorecard Recognition: Designed and deployed an end-to-end automated scoring system for golf scorecards utilizing YOLOv7, PyTorch, FastAPI, and AWS, successfully scaling the production solution to support over 4,000 active users",
    ],
  },
  {
    id: "rikai",
    company: "Rikai Mind",
    location: "Vietnam",
    title: "AI Engineer",
    period: "Jul 2021 - May 2023",
    start: "Jul 2021",
    end: "May 2023",
    logo: logo_rikai,
    bullets: [
      "Developed workflow automation, scheduled and monitored data and computing workflows with Airflow, reducing the number of manual hand-offs by 2 times per day",
      "Developed an API system to seamlessly retrieve data from the Odoo system and integrate it into Chatfule's chat script, enabling efficient handling of customer inquiries via Messenger on the SIM selling page",
      "Developed a web system and comic application for Japanese customers in the role of Backend Golang, responsible for project maintenance, API development, database updates, and task exchanges via Jira Software",
      "Designed and automated an ETL process, leveraging Apache Airflow to extract real-time weather data from the OpenWeatherMap API, transform the information, and efficiently load it into an AWS S3 bucket",
      "Developed and deployed Web APIs using FastAPI to update the Milvus database and integrated the ChatbotAI model into the website, utilizing Kafka for real-time data processing, effectively supporting over 3,000 users",
      "Utilized Python frameworks such as Scrapy, Selenium, and Beautiful Soup to systematically crawl logo images from design websites, employing PySpark for batch processing to enhance the dataset for training text-to-logo generator models, which improved the performance of AI algorithms",
      "Explored algorithms for Initial Depth Estimation, crafted a Keypoint Detection model (Keypoint R-CNN), and developed a Volume Estimation model. Combined these components to establish a robust system capable of accurately estimating the volume of trash from images",
    ],
  },
  {
    id: "eastgate",
    company: "Eastgate Software",
    location: "Vietnam",
    title: "AI Engineer",
    period: "Oct 2020 - Jun 2021",
    start: "Oct 2020",
    end: "Jun 2021",
    logo: logo_eastgate,
    bullets: [
      "Addressed challenges posed by noisy data, trained the model using YOLOv5 OBB, and achieved an impressive 87% accuracy in identifying car serial numbers",
      "Augmented and trained invoice data using the MMOCR model, achieving an accuracy of 92% for key information extraction challenges",
      "Developed a Searching Palm Line Hand service for a database of 3 thousand hands, achieving remarkable efficiency with a response time of 0.04 seconds/request utilizing Faiss Facebook",
      "Utilized ResNet101 with triplet loss to extract features from Palm line hand images, achieving an impressive accuracy of 90%",
      "Sped up model inference 2 times by converting the model from Tensorflow, and Pytorch to TensorRT",
    ],
  },
]
