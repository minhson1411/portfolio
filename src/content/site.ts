// Identity, meta and contact details — all carried over from the previous site.
import portrait from '../assets/imgs/portrait.webp'
import contactPortrait from '../assets/imgs/footer.jpeg'

export const site = {
  name: 'Michael Nguyen',
  fullName: 'Michael, Minh Son',
  firstName: 'Michael',
  role: 'AI Engineer',
  location: 'Viet Nam',
  portrait,
  contactPortrait,

  // Verbatim from the previous <meta name="description">
  metaDescription:
    'A Senior AI Engineer with intensive skills in Agentic AI, LLM/RAG systems, Machine Learning, and Computer Vision.',

  // Verbatim from the previous "Welcome" section, split into paragraphs at the
  // original <br> boundaries. <strong> emphasis is preserved as marked ranges.
  intro: [
    'An AI Engineer with **over 5 years of experience turning research into production** — from deep learning and computer vision models to LLM-powered, multi-agent systems serving thousands of users.',
    'He specializes in **Retrieval-Augmented Generation, agentic AI workflows, and scalable backend engineering**: building document intelligence and vector search pipelines, orchestrating multi-agent reasoning with LangGraph and LangChain, and deploying real-time, production-grade APIs on AWS and Azure.',
    'His focus is simple — AI that is **accurate, fast, and reliable at scale**.',
  ],

  contact: {
    // Verbatim from the previous contact card
    heading: 'GET IN TOUCH',
    body: 'Discuss a project or just want to say hi? My Inbox is always open',
  },

  socials: [
    { label: 'GitHub', href: 'https://github.com/minhson1411' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nms1411/' },
  ],
} as const

export const nav = [
  { label: 'Index', href: '#top', id: 'top' },
  { label: 'Agents', href: '#agents', id: 'agents' },
  { label: 'Use cases', href: '#use-cases', id: 'use-cases' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Stack', href: '#stack', id: 'stack' },
  { label: 'Background', href: '#background', id: 'background' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const
