export interface Project {
  number: string;
  name: string;
  subtitle: string;
  description: string;
  technologies: string[];
  imagePlaceholderText: string;
  image?: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface ComponentItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  tech: string;
  description: string;
}

export interface TechStackCategory {
  label: string;
  items: string[];
  copies: number;
  duration: number;
  reverse?: boolean;
}

export const portfolioData = {
  name: "Rohith Kumar",
  heroTitleFirst: "ROHITH",
  heroTitleLast: "KUMAR",

  role: {
    bold: "Full-Stack Developer & AI Enthusiast",
    light: "Web Development • Backend • AI & ML",
  },

  status: "Open to internships and opportunities",

  bioIntro: [
    { text: "Hey," },
    { text: "I'm" },
    {
      text: "Rohith Kumar.",
      className:
        "font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400",
    },
    { text: "A" },
    { text: "third-year" },
    { text: "Information" },
    { text: "Technology" },
    { text: "student" },
    { text: "at" },
    { text: "Chennai" },
    { text: "Institute" },
    { text: "of" },
    { text: "Technology." },
    { text: "I" },
    { text: "enjoy" },
    { text: "building" },
    { text: "practical" },
    { text: "software" },
    { text: "solutions" },
    { text: "that" },
    { text: "combine" },
    { text: "web" },
    { text: "development," },
    { text: "backend" },
    { text: "engineering," },
    { text: "and" },
    { text: "artificial" },
    { text: "intelligence." },
    { text: "My" },
    { text: "current" },
    { text: "focus" },
    { text: "includes" },
    { text: "Next.js," },
    { text: "React," },
    { text: "TypeScript," },
    { text: "Python," },
    { text: "and" },
    { text: "database-driven" },
    { text: "applications." },
    { text: "I" },
    { text: "am" },
    { text: "particularly" },
    { text: "interested" },
    { text: "in" },
    { text: "backend" },
    { text: "systems," },
    { text: "RAG," },
    { text: "LLM-based" },
    { text: "applications," },
    { text: "and" },
    { text: "building" },
    { text: "reliable" },
    { text: "software." },
    { text: "I" },
    { text: "believe" },
    { text: "in" },
    { text: "continuous" },
    { text: "learning," },
    { text: "hands-on" },
    { text: "development," },
    { text: "and" },
    { text: "solving" },
    { text: "real-world" },
    { text: "problems." },
  ],

  stackCategories: [
    {
      label: "Web Development",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
      ],
      copies: 2,
      duration: 48,
    },
    {
      label: "Backend & Databases",
      items: [
        "Python",
        "FastAPI",
        "Flask",
        "Node.js",
        "PostgreSQL",
        "Prisma ORM",
        "REST APIs",
      ],
      copies: 2,
      duration: 44,
      reverse: true,
    },
    {
      label: "AI & Machine Learning",
      items: [
        "Machine Learning",
        "OCR",
        "OpenCV",
        "Pandas",
        "LLM Integrations",
        "RAG Concepts",
      ],
      copies: 3,
      duration: 52,
    },
    {
      label: "Programming & Tools",
      items: [
        "C++",
        "Python",
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "Linux",
      ],
      copies: 3,
      duration: 46,
      reverse: true,
    },
  ] as TechStackCategory[],

  services: [
    {
      id: "01",
      title: "FULL-STACK WEB DEVELOPMENT",
      description:
        "Developing responsive web applications using modern frontend technologies and backend integrations, with an emphasis on usability, maintainability, and practical functionality.",
      capabilities: [
        "Building interfaces with React and Next.js",
        "TypeScript-based component development",
        "Responsive layouts using Tailwind CSS",
        "Integrating frontend applications with REST APIs",
      ],
    },
    {
      id: "02",
      title: "BACKEND & API DEVELOPMENT",
      description:
        "Exploring backend engineering through API development, database integration, and server-side application logic using Python and modern web technologies.",
      capabilities: [
        "Building basic REST APIs",
        "Working with Python, Flask, and FastAPI",
        "Database integration using PostgreSQL",
        "Working with Prisma ORM and application data",
      ],
    },
    {
      id: "03",
      title: "AI-POWERED APPLICATIONS",
      description:
        "Building practical applications that incorporate machine learning, document processing, OCR, and AI-powered workflows.",
      capabilities: [
        "Integrating AI capabilities into web applications",
        "Exploring LLM-based application workflows",
        "Document processing and OCR concepts",
        "Developing practical machine learning projects",
      ],
    },
    {
      id: "04",
      title: "DATABASE-DRIVEN APPLICATIONS",
      description:
        "Working with structured data and relational databases to build applications that organize, process, and present information effectively.",
      capabilities: [
        "Working with PostgreSQL",
        "Database schema design fundamentals",
        "Prisma ORM integration",
        "CSV data processing using Python and Pandas",
      ],
    },
  ] as Service[],

  projects: [
    {
      number: "01",
      name: "Kaiken AI",
      image: "/projects/kaiken.png",
      subtitle: "AI-Powered Career Intelligence Platform",
      description:
        "A career development platform designed to help job seekers improve their applications through AI-powered resume analysis, cover letter generation, ATS analysis, and interview preparation. Built with a modern Next.js stack and a PostgreSQL database.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Prisma ORM",
        "Neon PostgreSQL",
      ],
      imagePlaceholderText: "Kaiken AI Dashboard Preview",
      demoUrl: "#",
      repoUrl: "https://github.com/rohithkumar-kr/kaiken-ai",
    },
    {
      number: "02",
      name: "CertiGuard AI",
      image: "/projects/certiguard.png",
      subtitle: "AI-Based Certificate Verification System",
      description:
        "A certificate verification project that explores machine learning and OCR to extract certificate information and support automated verification. The system focuses on document processing, information extraction, and identifying potentially suspicious certificate data.",
      technologies: [
        "Python",
        "Machine Learning",
        "OCR",
        "OpenCV",
        "Document Processing",
      ],
      imagePlaceholderText: "CertiGuard AI Verification Preview",
      demoUrl: "#",
      repoUrl: "https://github.com/rohithkumar-kr/CertiGuard-AI",
    },
    {
      number: "03",
      name: "Student Analyzer",
      image: "/projects/student-analyzer.png",
      subtitle: "Student Data Analysis Application",
      description:
        "A Python-based application that processes student datasets from CSV files and uses data analysis techniques to organize, analyze, and present meaningful academic information.",
      technologies: [
        "Python",
        "Flask",
        "Pandas",
        "CSV Processing",
        "Data Analysis",
      ],
      imagePlaceholderText: "Student Analyzer Dashboard Preview",
      demoUrl: "#",
      repoUrl: "https://github.com/rohithkumar-kr/Student-Analyzer",
    },
    {
      number: "04",
      name: "Weather Application",
      image: "/projects/weather-app.png",
      subtitle: "My First Web Development Project",
      description:
        "My first web development project, built to explore frontend development and real-time API integration. A responsive weather dashboard that allows users to search for cities and view current weather conditions, including temperature, humidity, wind speed, and weather descriptions. It also features sunrise and sunset visualization, a 24-hour temperature trend chart, and a three-day weather forecast.",
      technologies: [
        "HTML5",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "OpenWeatherMap API",
        "REST API Integration",
        "Fetch API",
        "Async/Await",
        "Chart.js",
        "Local Storage",
      ],
      imagePlaceholderText: "Weather Application Dashboard Preview",
      demoUrl: "https://weather-application-rouge-sigma.vercel.app/",
      repoUrl: "https://github.com/rohithkumar-kr/Weather-Application",
    },
  ] as Project[],

  componentsSection: [
    {
      id: "part-01",
      name: "Portrait Particle Engine",
      tagline: "Dynamic Canvas Portrait",
      category: "Canvas / Animation",
      tech: "HTML5 Canvas • TypeScript",
      description:
        "Converts portrait image data into animated grayscale circular particles with entrance animations and interactive mouse movement.",
    },
    {
      id: "part-02",
      name: "Theme Inverting Accordion",
      tagline: "Interactive Services Showcase",
      category: "UI Component",
      tech: "React • CSS",
      description:
        "Expandable service rows with smooth transitions and dynamic active-state styling.",
    },
    {
      id: "part-03",
      name: "Dual-Direction Ticker Marquee",
      tagline: "Infinite Scrolling Track",
      category: "Layout / Motion",
      tech: "CSS • Keyframes",
      description:
        "An infinite horizontal scrolling component with gradient edge masking and hover-pause interaction.",
    },
    {
      id: "part-04",
      name: "Scroll-Triggered Reveal",
      tagline: "Viewport-Based Animation",
      category: "Interaction / Motion",
      tech: "TypeScript • IntersectionObserver",
      description:
        "A reusable reveal system that animates elements as they enter the viewport.",
    },
    {
      id: "part-05",
      name: "Glassmorphic Contact Panel",
      tagline: "Translucent Contact Interface",
      category: "UI Panel",
      tech: "Tailwind CSS • CSS",
      description:
        "A modern dark contact panel with layered transparency, subtle blur effects, and interactive styling.",
    },
    {
      id: "part-06",
      name: "Reading Progress Navbar",
      tagline: "Responsive Navigation",
      category: "Navigation",
      tech: "React Hooks • IntersectionObserver",
      description:
        "A navigation component with scroll progress, active section tracking, and responsive navigation behavior.",
    },
  ] as ComponentItem[],

  contact: {
    emailPlaceholder: "krrohithkumar06@gmail.com",
    location: "Chennai, Tamil Nadu, India",
    note:
      "Feel free to reach out for internship opportunities, project collaborations, software development discussions, or technology-related conversations.",
    githubUrl: "https://github.com/rohithkumar-kr",
    linkedinUrl: "https://www.linkedin.com/in/rohithkumar-kr",
  },
};