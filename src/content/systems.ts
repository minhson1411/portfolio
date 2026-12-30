// The agent-systems section. `proof` says where each kind of system was built,
// and must stay in line with experience.ts. The avatar has no client project
// behind it: it is a demo that runs on this page, and says so.

export type System = {
  id: string
  /** Short name for the switcher. */
  name: string
  title: string
  body: string
  proof: string
  stack: string[]
}

// Order matters: it is the order of the shapes in three/systemShapes.ts.
export const systems: System[] = [
  {
    id: 'orchestration',
    name: 'Multi-agent',
    title: 'One master agent, a team of specialists',
    body: 'The master agent works out what you need and hands the job to the right specialists, then brings their work together in one answer. Simple requests take a fast path and skip the LLM.',
    proof: 'In production at Epic Medical and Techvify',
    stack: ['LangGraph', 'LangChain', 'Claude', 'AWS Bedrock'],
  },
  {
    id: 'voice',
    name: 'Voice',
    title: 'Voice, for when hands are busy',
    body: 'Speech streams in, the agents work out the answer, and it comes back out loud in real time. Clinicians can troubleshoot a device at the bedside without touching a screen.',
    proof: 'In production at Epic Medical',
    stack: ['WebRTC', 'Speech recognition', 'Amazon Polly', 'FastAPI'],
  },
  {
    id: 'avatar',
    name: 'Avatar',
    title: 'A face for the agents',
    body: 'An avatar gives people someone to talk to. This one is drawn from thousands of points and talks with a recorded voice.',
    proof: 'A demo built for this page, reading a prepared script',
    stack: ['three.js', 'GLSL', 'Web Audio API'],
  },
  {
    id: 'documents',
    name: 'Documents',
    title: 'Documents in, cited answers out',
    body: 'PDF, Word, Excel and PowerPoint files are read, split and embedded into a searchable knowledge base. Ask a question and the answer arrives with its sources.',
    proof: 'Used by 2,000+ people at Techvify',
    stack: ['Python', 'RAG', 'Azure Cosmos DB', 'Azure Blob Storage'],
  },
  {
    id: 'automation',
    name: 'Automation',
    title: 'Workflows that run themselves',
    body: 'An event starts the flow. Agents read, look things up and act, every result is checked, and a failed step goes back for another try.',
    proof: 'Draws on agent, Airflow and Kafka work across several roles',
    stack: ['LangGraph', 'Airflow', 'Kafka', 'FastAPI'],
  },
]

// The words spoken in assets/audio/avatar-voice.wav. Change both together.
export const avatarScript =
  'Hi, I’m the avatar for Michael’s portfolio. Michael builds multi-agent systems that listen, read documents, and get work done. Keep scrolling to see how.'
