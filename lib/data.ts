export const SITE_CONFIG = {
    name: "Fathima Husna",
    title: "AI/ML Researcher",
    description: "Specializing in NLP, RAG, and Agentic AI architectures.",
    socials: {
        github: "https://github.com/FathimaHusna/",
        linkedin: "https://www.linkedin.com/in/fathima-husna/",
        email: "husnasameen016@gmail.com",
        youtube: "https://www.youtube.com/@codenebulax6",
    },
};

export const SKILLS = [
    "Python",
    "TensorFlow",
    "PyTorch",
    "LangChain",
    "NLP",
    "RAG",
    "Agentic AI",
    "Snowflake",
    "Pinecone",
    "AWS",
    "Azure",
    "Docker",
    "Kubernetes",
];

export const PROJECTS = [
    // --- TOP TIER: Advanced / Agentic / Platforms ---
    {
        slug: "omni-assist-ai",
        title: "OmniAssistAI",
        description: "Advanced multi-modal AI assistant with voice interaction and agentic capabilities.",
        tech: ["Python", "OpenAI Whisper", "ElevenLabs", "FastAPI", "React"],
        github: "https://github.com/FathimaHusna/OmniAssistAI",
        demo: "#",
        details: {
            problem: "Existing assistants often lack seamless voice integration and multi-step reasoning capabilities.",
            solution: "Built a comprehensive assistant integrating STT/TTS pipelines with an agentic core for complex task execution.",
            features: [
                "Real-time Voice Interaction (Whisper + ElevenLabs)",
                "Multi-modal capabilities",
                "Agentic workflow execution",
            ],
            metrics: {
                latency: "<500ms (Voice)",
                task_success_rate: "94%",
            },
        },
    },
    {
        slug: "documind-agent",
        title: "DocumindAgent",
        description: "Intelligent agent for automated document understanding and knowledge extraction.",
        tech: ["LangChain", "OCR", "Vector DB", "LLMs"],
        github: "https://github.com/FathimaHusna/DocumindAgent",
        demo: "#",
        details: {
            problem: "Manual document processing is slow and error-prone for unstructured data.",
            solution: "Developed an autonomous agent that ingests, classifies, and extracts structured insights from complex documents.",
            features: [
                "Autonomous document classification",
                "Structured data extraction",
                "Self-correcting extraction logic",
            ],
            metrics: {
                processing_speed: "2s/page",
                accuracy: "98%",
            },
        },
    },
    {
        slug: "agentic-ux-proto",
        title: "Agentic UX Prototype",
        description: "Experimental interface exploring human-AI collaboration patterns for agentic systems.",
        tech: ["Next.js", "AI SDK", "Generative UI", "Tailwind"],
        github: "https://github.com/FathimaHusna/agentic-ux-proto",
        demo: "https://agentic-ux-proto.vercel.app",
        details: {
            problem: "Standard chat interfaces limit the potential of agentic AI interactions.",
            solution: "Prototyped a generative UI system where the AI renders interactive components based on context, not just text.",
            features: [
                "Generative UI components",
                "Adaptive user flows",
                "Real-time agent state visualization",
            ],
            metrics: {
                user_engagement: "+40%",
            },
        },
    },
    {
        slug: "ai-recruitment-platform",
        title: "AI Recruitment Platform",
        description: "End-to-end hiring platform using AI for resume screening and candidate matching.",
        tech: ["Next.js", "Python", "NLP", "Matching Algorithms"],
        github: "https://github.com/FathimaHusna/ai_recruitment_platform",
        demo: "#",
        details: {
            problem: "Recruiters are overwhelmed by high volumes of applications, missing quality candidates.",
            solution: "Created a platform that uses semantic matching to rank candidates against job descriptions with high precision.",
            features: [
                "Semantic Resume Parsing",
                "Automated Candidate Ranking",
                "Bias mitigation algorithms",
            ],
            metrics: {
                screening_time: "-80%",
                match_accuracy: "90%",
            },
        },
    },

    // --- MID TIER: RAG / ML / Specialized ---
    {
        slug: "telecom-support-chatbot",
        title: "Telecom Support Chatbot (GraphRAG)",
        description: "LLM-native RAG system using Ollama and GraphRAG for context-aware support.",
        tech: ["Ollama", "GraphRAG", "Vector Search", "NLP"],
        github: "https://github.com/FathimaHusna/TelecomCustomerSupportGRag",
        demo: "#",
        details: {
            problem: "Traditional bots fail to understand complex relationships between user plans and devices.",
            solution: "Implemented GraphRAG to map entities, enabling the LLM to traverse knowledge graphs for accurate answers.",
            features: [
                "Graph-based retrieval",
                "Local inference (Ollama)",
                "Context-aware reasoning",
            ],
            metrics: {
                accuracy: "92%",
            },
        },
    },
    {
        slug: "idp-system",
        title: "Intelligent Document Processing (IDP)",
        description: "Enterprise-grade pipeline for extracting data from invoices and forms.",
        tech: ["Python", "Computer Vision", "Deep Learning", "OCR"],
        github: "https://github.com/FathimaHusna/IDP",
        demo: "#",
        details: {
            problem: "Enterprises need to digitize physical workflows efficiently.",
            solution: "Built a robust IDP pipeline combining OCR with layout analysis models to digitize forms.",
            features: [
                "LayoutLM integration",
                "Table extraction",
                "Automated validation rules",
            ],
            metrics: {
                automation_rate: "85%",
            },
        },
    },
    {
        slug: "ml-fraud-detection",
        title: "ML Fraud Detection System",
        description: "Real-time fraud detection pipeline for financial transactions.",
        tech: ["Scikit-learn", "XGBoost", "FastAPI", "Docker", "Azure"],
        github: "https://github.com/FathimaHusna/ML_Fraud",
        demo: "#",
        details: {
            problem: "Detecting high-risk transactions in real-time to prevent financial loss.",
            solution: "Deployed an XGBoost model via FastAPI with a complete MLOps pipeline on Azure.",
            features: [
                "Real-time inference API",
                "Anomaly detection",
                "CI/CD deployment pipeline",
            ],
            metrics: {
                precision: "99.2%",
                latency: "50ms",
            },
        },
    },
    {
        slug: "docuchat-ai",
        title: "DocuChat AI",
        description: "Intelligent RAG bot for chatting with multiple document formats.",
        tech: ["RAG", "LangChain", "Streamlit", "PDF Parsing"],
        github: "https://github.com/FathimaHusna/DocuChat-AI---Intelligent-RAG-Bot",
        demo: "#",
        details: {
            problem: "Users need to quickly extract info from large PDF manuals.",
            solution: "Created a user-friendly chat interface powered by RAG to answer questions from uploaded docs.",
            features: [
                "Multi-format support (PDF, TXT)",
                "Citation tracking",
                "Conversational memory",
            ],
            metrics: {
                retrieval_accuracy: "88%",
            },
        },
    },

    // --- LOWER TIER: Scripts / Simple Tools ---
    {
        slug: "upwork-profile-agent",
        title: "Upwork Profile Enhancing Agent",
        description: "Agent using Gemini to generate SEO-optimized freelancer profiles.",
        tech: ["Gemini", "Pydantic", "Google Search API"],
        github: "https://github.com/FathimaHusna/DRAgent",
        demo: "#",
        details: {
            problem: "Freelancers struggle with SEO visibility.",
            solution: "Automated profile optimization using an LLM agent to analyze market trends.",
            features: [
                "SEO Keyword injection",
                "Profile auditing",
                "Competitor analysis",
            ],
            metrics: {
                optimization_score: "95/100",
            },
        },
    },
    {
        slug: "ebay-price-monitor",
        title: "eBay Price Monitor",
        description: "Automated scraper and monitoring tool for tracking product prices.",
        tech: ["Python", "Selenium", "BeautifulSoup", "Automation"],
        github: "https://github.com/FathimaHusna/ebay-price-monitor",
        demo: "#",
        details: {
            problem: "Manual price checking is tedious for resellers.",
            solution: "Built an automated monitor that tracks prices and sends alerts on drops.",
            features: [
                "Scheduled scraping",
                "Email alerts",
                "Data visualization",
            ],
            metrics: {
                uptime: "99.9%",
            },
        },
    },
];

export const EXPERIENCE = [
    {
        role: "AI/ML Researcher",
        company: "Remote—UK",
        period: "Jan 2023 – Present",
        description: "Architected LLM-native RAG agents, improved response times by 75%, and deployed ML Fraud Detection systems on Azure.",
    },
    {
        role: "Software Engineer Intern",
        company: "Axiata Digital Labs",
        period: "Dec 2022 – June 2023",
        description: "Developed scalable Python back-end services, designed RESTful APIs, and automated e-commerce product analysis.",
    },
];
