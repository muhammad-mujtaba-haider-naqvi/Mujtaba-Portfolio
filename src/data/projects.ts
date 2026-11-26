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
    description: 'An ongoing Final Year Project integrating multimodal AI, conversational memory and real-time digital human interaction for emotionally adaptive communication.',
    technologies: 'Python, FastAPI, Gemini AI, ChromaDB, Redis, WhisperX, Three.js, Node.js',
    cardContent: {
      title: 'LUMINA',
      description: 'Emotion-aware digital human with conversational memory. Ongoing FYP.',
      technologies: 'FastAPI, Gemini AI, ChromaDB, Three.js',
    },
    image: projectPlaceholder,
    platform: '3D AI Application',
    useCase: 'Human-AI Interaction',
    designApproach: 'Multimodal AI',
    problem: 'Conventional AI assistants often lack emotional awareness, contextual continuity and natural human-like interaction, resulting in conversations that feel generic, mechanical and disconnected.',
    solution: 'LUMINA integrates emotional context, generative AI, hybrid memory and an expressive 3D avatar to deliver context-aware conversations through synchronized speech, facial expressions and real-time responses.',
    features: [
      'Multimodal and emotion-aware conversational intelligence',
      'Hybrid session and semantic memory',
      'Real-time response streaming through SSE',
      'Speech recognition and synthesis',
      'Interactive 3D avatar with lip synchronization',
      'Context-aware and personalized responses',
      'AI safety guardrails',
    ],
  },
  {
    number: '03',
    category: 'DevOps & Cloud',
    title: 'AutoShip | End-to-End DevOps Pipeline',
    description: 'An automated software delivery infrastructure integrating continuous integration, containerization and controlled cloud deployments across multiple environments.',
    technologies: 'Git, GitHub Actions, Docker, Docker Hub, Jenkins, Kubernetes, Nginx, Render',
    cardContent: {
      title: 'AutoShip',
      description: 'Automated DevOps pipeline for CI/CD and multi-environment cloud deployment.',
      technologies: 'GitHub Actions, Docker, Jenkins, Kubernetes',
    },
    image: projectPlaceholder,
    platform: 'Cloud Infrastructure',
    useCase: 'Software Delivery',
    designApproach: 'Multi-Environment CI/CD',
    problem: 'Manual deployments, inconsistent environments and limited automated validation increase the risk of configuration conflicts, unreliable releases and inefficient software delivery.',
    solution: 'AutoShip establishes an automated CI/CD pipeline with containerized builds, version-controlled workflows and separate development, staging and production environments, supported by deployment approval mechanisms.',
    features: [
      'Automated continuous integration and deployment',
      'Git Flow branching and protected releases',
      'Docker containerization and image versioning',
      'Development, staging and production environments',
      'Automated code quality and build validation',
      'Kubernetes orchestration configurations',
      'Declarative Jenkins pipeline',
    ],
    githubUrl: 'https://github.com/muhammad-mujtaba-haider-naqvi/university-cs-dept-devop-pipeline',
    linkedinUrl: 'https://lnkd.in/p/dA3_wBka',
  },
  {
    number: '04',
    category: 'Computer Vision',
    title: 'AI Face Recognition Attendance System',
    description: 'A computer vision-based desktop application that identifies students through real-time facial recognition and automates attendance recording.',
    technologies: 'Python, OpenCV, LBPH, Tkinter, MySQL, NumPy, Pillow',
    cardContent: {
      title: 'Face Recognition Attendance',
      description: 'Real-time facial recognition for automated student attendance tracking.',
      technologies: 'Python, OpenCV, LBPH, MySQL',
    },
    image: projectPlaceholder,
    platform: 'Desktop Application',
    useCase: 'Attendance Automation',
    designApproach: 'LBPH Recognition',
    problem: 'Traditional attendance systems require manual verification and record keeping, consuming classroom time and creating opportunities for recording errors and proxy attendance.',
    solution: 'The system trains an LBPH facial recognition model using grayscale student images, identifies registered individuals through a live camera feed and automatically updates attendance records.',
    features: [
      'Real-time facial detection and recognition',
      'LBPH-based facial recognition model',
      'Custom student image dataset training',
      'Grayscale image preprocessing',
      'Automated attendance recording',
      'Reusable trained classifier',
      'Desktop graphical user interface',
    ],
    githubUrl: 'https://github.com/muhammad-mujtaba-haider-naqvi/AI-Face-Recognition-System',
  },
  {
    number: '05',
    category: 'Cybersecurity',
    title: 'CIPHER | Secure Password Vault',
    description: 'A privacy-focused desktop password manager combining authenticated encryption, secure credential management and automated session protection.',
    technologies: 'Python, CustomTkinter, SQLite, Cryptography, AES-256-GCM, PBKDF2, zxcvbn',
    cardContent: {
      title: 'CIPHER',
      description: 'Secure password vault with authenticated encryption and session protection.',
      technologies: 'Python, AES-256-GCM, PBKDF2, SQLite',
    },
    image: projectPlaceholder,
    platform: 'Desktop Application',
    useCase: 'Credential Management',
    designApproach: 'Local-First Security',
    problem: 'Weak passwords, credential reuse and insecure password storage expose sensitive information to unauthorized access, credential theft and account compromise.',
    solution: 'CIPHER implements a local password vault using AES-256-GCM encryption, PBKDF2-based key derivation, master password authentication and automated security mechanisms to protect stored credentials.',
    features: [
      'AES-256-GCM authenticated password encryption',
      'PBKDF2-SHA256 master password protection',
      'Secure password generation and strength analysis',
      'Brute-force protection through login lockouts',
      'Automatic inactivity-based vault locking',
      'Automatic clipboard clearing',
      'Local-only credential storage',
    ],
    githubUrl: 'https://github.com/muhammad-mujtaba-haider-naqvi/cipher_password_vault',
    linkedinUrl: 'https://lnkd.in/p/dK3yUHCp',
  },
  {
    number: '06',
    category: 'AI & NLP',
    title: 'Emotion-Aware AI | Intelligent Emotion Recognition',
    description: 'An AI-powered emotion recognition system combining transformer-based NLP, optional speech transcription and persistent emotional interaction logging.',
    technologies: 'Python, FastAPI, Transformers, Whisper, MongoDB, FFmpeg, Uvicorn',
    cardContent: {
      title: 'Emotion-Aware AI',
      description: 'Transformer-based emotion classification with persistent emotion logging.',
      technologies: 'Python, FastAPI, Transformers, MongoDB',
    },
    image: projectPlaceholder,
    platform: 'Web Application',
    useCase: 'Emotion Recognition',
    designApproach: 'Transformer-Based NLP',
    problem: 'Conventional applications process user inputs without understanding their emotional context, limiting their ability to provide personalized and emotionally appropriate interactions.',
    solution: 'The system applies transformer-based emotion classification to textual inputs, supports optional Whisper speech transcription and stores structured emotion predictions and interaction metadata in MongoDB.',
    features: [
      'Transformer-based emotion classification',
      'Text and audio input support',
      'Optional Whisper speech-to-text processing',
      'Emotion prediction with confidence scoring',
      'Persistent emotion logging through MongoDB',
      'Lightweight rule-based development mode',
      'REST API with structured JSON responses',
    ],
    githubUrl: 'https://github.com/muhammad-mujtaba-haider-naqvi/EmotionAwareAI',
    linkedinUrl: 'https://lnkd.in/p/dm9XV4Qg',
  },
  {
    number: '07',
    category: 'Data Science',
    title: 'Income Prediction | Machine Learning Pipeline',
    description: 'An end-to-end data science project for census-based income classification, combining feature engineering, dimensionality reduction and comparative machine learning evaluation.',
    technologies: 'Python, Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn, Jupyter Notebook, PCA',
    cardContent: {
      title: 'Income Prediction',
      description: 'Machine learning pipeline for income prediction and model benchmarking.',
      technologies: 'Python, Scikit-learn, Pandas, PCA',
    },
    image: projectPlaceholder,
    platform: 'Jupyter Notebook',
    useCase: 'Predictive Analytics',
    designApproach: 'Comparative ML Pipeline',
    problem: 'Raw census data contains missing values, correlated attributes and complex socioeconomic relationships that can affect classification performance and model generalization.',
    solution: 'The project processes census data through exploratory analysis, feature engineering and PCA, followed by comparative evaluation of five machine learning models to identify the most effective classification approach.',
    features: [
      'Analysis of 48,842 census dataset records',
      'Exploratory data analysis and visualization',
      'Domain-based feature engineering',
      'Correlation-based feature selection',
      'PCA dimensionality reduction',
      'Comparative evaluation of five ML models',
      'Random Forest identified as the best-performing model',
    ],
    githubUrl: 'https://github.com/muhammad-mujtaba-haider-naqvi/Income-Prediction-ML-pipeline',
    linkedinUrl: 'https://lnkd.in/p/dGsExmwh',
  },
]

export { projectPlaceholder }
