import projectPlaceholder from '../assets/projects/project-placeholder.svg'

export type ProjectImage = {
  src: string
  alt?: string
  /** Defaults to contain so screenshots are never cropped. */
  fit?: 'contain' | 'cover'
  position?: string
}

export type Project = {
  number: string
  category: string
  title: string
  description: string
  technologies: string
  /** Concise card text; the full fields above remain available to the modal. */
  cardContent?: {
    title: string
    description: string
    technologies: string
  }
  image: string
  heroImage?: ProjectImage
  galleryImages?: ProjectImage[]
  problem?: string
  solution?: string
  features?: string[]
  platform?: string
  useCase?: string
  designApproach?: string
  githubUrl?: string
  demoUrl?: string
  linkedinUrl?: string
  youtubeUrl?: string
  videoThumbnail?: string
  videoTitle?: string
  videoDuration?: string
}

// The single source of truth for both the carousel and details modal.
// Add verified details to each record as they become available. Missing values
// render as "To be added" / "Coming soon", never as invented project facts.
// See docs/project-details.md for a complete field and image example.
export const projects: Project[] = [
  {
    number: '01',
    category: 'Agentic AI',
    title: 'JARVIS | Multi-Agent AI Orchestrator',
    description: 'An intelligent AI orchestrator for multi-agent coordination, research and workflow automation.',
    technologies: 'Next.js, React, Tailwind CSS, n8n, Cloudflare Tunnel, ElevenLabs, Tavily',
    cardContent: {
      title: 'JARVIS',
      description: 'Multi-agent AI orchestrator for intelligent research and workflow automation.',
      technologies: 'Next.js, React, n8n, ElevenLabs',
    },
    image: projectPlaceholder,
    platform: 'Web Application',
    useCase: 'Productivity & Research',
    designApproach: 'Modular & Extensible',
    problem: 'Traditional AI assistants often provide answers but still leave users to manually research information, switch between tools and execute tasks themselves. This creates friction in workflows that require both reasoning and action.',
    solution: 'JARVIS acts as a centralized AI orchestrator that interprets user requests, routes them to specialized agents, performs Tavily-powered research and connects automation workflows through external tools and integrations.',
    features: [
      'Multi-agent orchestration for handling different task types',
      'Tavily-powered web research for information gathering',
      'Workflow automation through external tool integrations',
      'Natural language interaction for task delegation',
      'Voice-ready experience with ElevenLabs integration',
      'Modular architecture designed for future extensibility',
    ],
    githubUrl: 'https://github.com/muhammad-mujtaba-haider-naqvi/JARVIS',
    linkedinUrl: 'https://lnkd.in/p/duHfjrQU',
  },
  {
    number: '02',
    category: 'Generative AI',
    title: 'LUMINA | Emotion-Aware Digital Human',
    description: 'An ongoing FYP integrating emotion-aware AI, conversational memory and real-time 3D avatar interaction.',
    technologies: 'Python, FastAPI, Gemini AI, ChromaDB, Redis, Three.js, WhisperX',
    cardContent: {
      title: 'LUMINA',
      description: 'Emotion-aware digital human with conversational memory. Ongoing FYP.',
      technologies: 'FastAPI, Gemini AI, ChromaDB, Three.js',
    },
    image: projectPlaceholder,
    platform: '3D AI Application',
    useCase: 'Human-AI Interaction',
    designApproach: 'Multimodal AI',
  },
  {
    number: '03',
    category: 'DevOps & Cloud',
    title: 'AutoShip',
    description: 'An end-to-end DevOps pipeline for automated CI/CD, containerization and multi-environment cloud deployment.',
    technologies: 'GitHub Actions, Docker, Jenkins, Kubernetes, Render, Git Flow',
    cardContent: {
      title: 'AutoShip',
      description: 'Automated DevOps pipeline for CI/CD and multi-environment cloud deployment.',
      technologies: 'GitHub Actions, Docker, Jenkins, Kubernetes',
    },
    image: projectPlaceholder,
    platform: 'Cloud Infrastructure',
    useCase: 'Software Delivery',
    designApproach: 'Multi-Environment CI/CD',
  },
  {
    number: '04',
    category: 'Computer Vision',
    title: 'AI Face Recognition Attendance System',
    description: 'Real-time facial recognition system for automated student attendance tracking using LBPH.',
    technologies: 'Python, OpenCV, LBPH, Tkinter, MySQL',
    cardContent: {
      title: 'Face Recognition Attendance',
      description: 'Real-time facial recognition for automated student attendance tracking.',
      technologies: 'Python, OpenCV, LBPH, MySQL',
    },
    image: projectPlaceholder,
    platform: 'Desktop Application',
    useCase: 'Attendance Automation',
    designApproach: 'LBPH Recognition',
  },
  {
    number: '05',
    category: 'Cybersecurity',
    title: 'CIPHER | Secure Password Vault',
    description: 'A local password vault featuring authenticated encryption, secure password generation and session protection.',
    technologies: 'Python, AES-256-GCM, PBKDF2, SQLite, CustomTkinter',
    cardContent: {
      title: 'CIPHER',
      description: 'Secure password vault with authenticated encryption and session protection.',
      technologies: 'Python, AES-256-GCM, PBKDF2, SQLite',
    },
    image: projectPlaceholder,
    platform: 'Desktop Application',
    useCase: 'Credential Management',
    designApproach: 'Local-First Security',
  },
  {
    number: '06',
    category: 'AI & NLP',
    title: 'Emotion-Aware AI',
    description: 'A transformer-based emotion classification system with optional speech transcription and persistent emotion logging.',
    technologies: 'Python, FastAPI, Transformers, Whisper, MongoDB',
    cardContent: {
      title: 'Emotion-Aware AI',
      description: 'Transformer-based emotion classification with persistent emotion logging.',
      technologies: 'Python, FastAPI, Transformers, MongoDB',
    },
    image: projectPlaceholder,
    platform: 'Web Application',
    useCase: 'Emotion Recognition',
    designApproach: 'Transformer-Based NLP',
  },
  {
    number: '07',
    category: 'Data Science',
    title: 'Income Prediction Pipeline',
    description: 'A machine learning pipeline for income prediction using feature engineering, PCA and model benchmarking.',
    technologies: 'Python, Scikit-learn, Pandas, NumPy, PCA',
    cardContent: {
      title: 'Income Prediction',
      description: 'Machine learning pipeline for income prediction and model benchmarking.',
      technologies: 'Python, Scikit-learn, Pandas, PCA',
    },
    image: projectPlaceholder,
    platform: 'Jupyter Notebook',
    useCase: 'Predictive Analytics',
    designApproach: 'Comparative ML Pipeline',
  },
]

export { projectPlaceholder }
