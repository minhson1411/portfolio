// Technologies are organised as the layers of a production AI system rather than
// as one flat list. Nothing here is invented: every entry appears either in the
// previous site's "Frequently used" icon row (marked `core: true`, matching the
// original 16) or in the experience bullets, which are reproduced verbatim in
// experience.ts. `from` records where an item is evidenced.

export type Tech = {
  name: string
  /** Was in the previous site's explicit "Frequently used" row. */
  core?: boolean
  /** Role id(s) whose bullets evidence this technology. */
  from?: string[]
}

export type Layer = {
  id: string
  index: string
  title: string
  caption: string
  items: Tech[]
}

export const layers: Layer[] = [
  {
    id: 'models',
    index: '01',
    title: 'Models',
    caption: 'Training, fine-tuning and optimising deep learning and computer vision models.',
    items: [
      { name: 'PyTorch', core: true, from: ['omigroup', 'eastgate'] },
      { name: 'TensorFlow', core: true, from: ['eastgate'] },
      { name: 'scikit-learn', core: true },
      { name: 'YOLOv7', from: ['omigroup'] },
      { name: 'YOLOv5 OBB', from: ['eastgate'] },
      { name: 'ResNet101', from: ['eastgate'] },
      { name: 'Keypoint R-CNN', from: ['rikai'] },
      { name: 'MMOCR', from: ['eastgate'] },
      { name: 'PaddleOCR', from: ['omigroup'] },
      { name: 'TensorRT', from: ['eastgate'] },
    ],
  },
  {
    id: 'reasoning',
    index: '02',
    title: 'Reasoning',
    caption: 'LLM orchestration, multi-agent workflows and prompt systems.',
    items: [
      { name: 'LangGraph', from: ['techvify'] },
      { name: 'LangChain', from: ['techvify'] },
      { name: 'Multi-agent orchestration', from: ['techvify'] },
      { name: 'RAG', from: ['techvify'] },
      { name: 'GPT-4 API', from: ['omigroup'] },
      { name: 'Gemini', from: ['omigroup'] },
      { name: 'Prompt templates', from: ['techvify'] },
    ],
  },
  {
    id: 'retrieval',
    index: '03',
    title: 'Retrieval',
    caption: 'Embeddings, vector stores and semantic search at production scale.',
    items: [
      { name: 'Azure Cosmos DB Vector Search', from: ['techvify'] },
      { name: 'Milvus', from: ['rikai'] },
      { name: 'Faiss', from: ['eastgate'] },
      { name: 'MongoDB', core: true },
      { name: 'PostgreSQL', from: ['omigroup'] },
      { name: 'MySQL', core: true, from: ['omigroup'] },
    ],
  },
  {
    id: 'services',
    index: '04',
    title: 'Services',
    caption: 'APIs and interfaces that put models in front of real users.',
    items: [
      { name: 'FastAPI', from: ['techvify', 'omigroup', 'rikai'] },
      { name: 'Server-Sent Events', from: ['techvify'] },
      { name: 'Flask', core: true },
      { name: 'Spring Boot', from: ['omigroup'] },
      { name: 'Angular', from: ['omigroup'] },
      { name: 'Streamlit', from: ['omigroup'] },
      { name: 'Go', from: ['rikai'] },
      { name: 'Python', core: true },
    ],
  },
  {
    id: 'data',
    index: '05',
    title: 'Data',
    caption: 'Ingestion, streaming and batch pipelines feeding the models.',
    items: [
      { name: 'Airflow', core: true, from: ['rikai'] },
      { name: 'Kafka', core: true, from: ['rikai'] },
      { name: 'Spark', core: true },
      { name: 'PySpark', from: ['rikai'] },
      { name: 'Scrapy', from: ['rikai'] },
      { name: 'Selenium', from: ['rikai'] },
      { name: 'Beautiful Soup', from: ['rikai'] },
    ],
  },
  {
    id: 'runtime',
    index: '06',
    title: 'Runtime',
    caption: 'Where it all ships, scales and stays up.',
    items: [
      { name: 'AWS', core: true, from: ['omigroup', 'rikai'] },
      { name: 'Azure', from: ['techvify'] },
      { name: 'Azure Blob Storage', from: ['techvify'] },
      { name: 'Docker', core: true },
      { name: 'Kubernetes', core: true },
      { name: 'Git / GitHub', core: true },
      { name: 'Jupyter', core: true },
      { name: 'VS Code', core: true },
    ],
  },
]
