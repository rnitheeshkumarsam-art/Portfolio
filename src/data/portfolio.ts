export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string[];
  highlights: string[];
  accent: "cyan" | "blue" | "indigo" | "sky";
  visualTheme: "vision-auto" | "vision-textile" | "healthcare-ai" | "hackathon-web";
  screenshotPath: string | null;
  githubUrl: string | null;
  demoUrl: string | null;
}

export interface SkillCategory {
  id: string;
  title: string;
  tagline: string;
  skills: {
    name: string;
    focus: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badge?: string;
  subtitle: string;
  imagePath: string | null;
  category: "Academic" | "Industry" | "Internship" | "Hackathon";
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  yearOrTag: string;
  description: string;
  type: "hackathon" | "industry" | "leadership" | "academic";
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  isDurationEditablePlaceholder: boolean;
  responsibilities: string[];
  isResponsibilitiesEditablePlaceholder: boolean;
}

export const portfolioConfig = {
  identity: {
    greeting: "HELLO, I'M",
    name: "R. NITHEESH KUMAR",
    title: "Aspiring AI / Machine Learning Engineer",
    typingRoles: [
      "AI/ML Engineer",
      "Machine Learning Developer",
      "Generative AI Enthusiast",
      "Computer Vision Developer",
    ],
    intro:
      "I build intelligent solutions using Artificial Intelligence and Machine Learning to solve real-world problems.",
    /**
     * Foreground passport-size portrait and background casual portrait from public/.
     */
    profileImagePath: "/passport-cutout.png?v=2",
    casualBackgroundImagePath: "/134427.jpg",
    /**
     * Exact uploaded resume stored at public/resume/R_Nitheesh_Kumar_Resume.docx.
     */
    resumePath: "/resume/R_Nitheesh_Kumar_Resume.docx",
    resumeDownloadName: "R_Nitheesh_Kumar_Resume.docx",
    resumeAvailable: true,
  },

  contact: {
    heading: "Let's Build Something Intelligent.",
    location: "Gobichettipalayam, Erode, Tamil Nadu, India",
    email: "rnitheeshkumarsam@gmail.com" as string | null,
    linkedinUrl:
      "https://www.linkedin.com/in/nitheesh-kumar-r-85548a389" as string | null,
    githubUrl: "https://github.com/rnitheeshkumarsam-art" as string | null,
  },

  about: {
    heading: "Beyond Code. Building Intelligence.",
    paragraphs: [
      "I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Erode Sengunthar Engineering College.",
      "I am passionate about building practical AI-powered applications, exploring intelligent technologies and developing solutions that address real-world challenges.",
      "My interests include Machine Learning, Deep Learning, Computer Vision, AI-powered automation and intelligent software development.",
    ],
    stats: [
      { value: "4", label: "Major Projects", detail: "End-to-end AI, CV & Web systems" },
      {
        value: "1",
        label: "Industry Collaboration Opportunity",
        detail: "Sakthi Auto Components",
      },
      { value: "1", label: "Internship", detail: "Machine Learning Intern" },
      {
        value: "Multiple",
        label: "Technical Achievements",
        detail: "Hackathons & 1st Prizes",
      },
    ],
  },

  education: [
    {
      id: "be-cse-aiml",
      degree: "Bachelor of Engineering – Computer Science & Engineering (AI & ML)",
      institution: "Erode Sengunthar Engineering College",
      duration: "2024 – 2028",
      cgpa: "7.9 / 10",
      location: "Erode, Tamil Nadu",
      focusAreas: [
        "Artificial Intelligence",
        "Machine Learning & Deep Learning",
        "Computer Vision",
        "Data Structures & Algorithms",
      ],
    },
  ],

  skillCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      tagline: "Core systems, algorithmic logic & scripting foundations",
      skills: [
        { name: "Python", focus: "AI/ML pipelines, CV & LLM orchestration" },
        { name: "C", focus: "Structured programming & low-level fundamentals" },
        { name: "JavaScript", focus: "Interactive interfaces & full-stack web apps" },
      ],
    },
    {
      id: "web",
      title: "Web Technologies",
      tagline: "Responsive, accessible frontend & interactive interfaces",
      skills: [
        { name: "HTML", focus: "Semantic document architecture" },
        { name: "CSS", focus: "Modern layouts, glassmorphism & motion" },
        { name: "JavaScript", focus: "Dynamic client workflows & state logic" },
      ],
    },
    {
      id: "aiml",
      title: "AI & Machine Learning",
      tagline: "Applied intelligence, perception models & algorithmic engineering",
      skills: [
        { name: "Artificial Intelligence", focus: "Intelligent agents & decision workflows" },
        { name: "Machine Learning", focus: "Predictive modeling & evaluation" },
        { name: "Deep Learning", focus: "Neural architectures & representation learning" },
        { name: "Computer Vision", focus: "Automated visual inspection & object detection" },
        { name: "Data Structures & Algorithms", focus: "Efficient problem solving & optimization" },
        { name: "Software Development", focus: "Modular, production-oriented engineering" },
      ],
    },
    {
      id: "tools",
      title: "Development Tools",
      tagline: "Experimentation, version control & rapid prototyping",
      skills: [
        { name: "GitHub", focus: "Version control & collaborative workflows" },
        { name: "VS Code", focus: "Primary software & AI engineering IDE" },
        { name: "Google Colab", focus: "GPU-accelerated model training notebooks" },
        { name: "Jupyter Notebook", focus: "Interactive data & experiment analysis" },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: "auto-io",
      number: "01",
      title: "AUTO.IO",
      subtitle: "AI-Powered Quality Inspection System",
      category: "AI / Computer Vision",
      description:
        "Developed an AI-powered defect detection system for manufacturing quality inspection using computer vision.",
      technologies: ["Python", "Computer Vision", "Deep Learning", "Automated Inspection"],
      highlights: [
        "Automated defect detection.",
        "Improved productivity and quality control.",
        "Better traceability through automated inspection.",
        "Presented at Sakthi Hackathon.",
        "Secured an industry collaboration opportunity with Sakthi Auto Components.",
      ],
      accent: "cyan",
      visualTheme: "vision-auto",
      screenshotPath: null,
      githubUrl: null,
      demoUrl: null,
    },
    {
      id: "tailor-io",
      number: "02",
      title: "TAILOR.IO",
      subtitle: "AI-Powered Textile Defect Detection System",
      category: "YOLOv8 / Machine Learning",
      description:
        "Built a YOLOv8-based textile defect detection platform with automated reporting.",
      technologies: ["YOLOv8", "Python", "Machine Learning", "Computer Vision"],
      highlights: [
        "AI-based textile defect detection.",
        "Automated quality monitoring.",
        "Digital defect tracking.",
        "Textile industry-focused solution.",
      ],
      accent: "blue",
      visualTheme: "vision-textile",
      screenshotPath: null,
      githubUrl: null,
      demoUrl: null,
    },
    {
      id: "nuvi",
      number: "03",
      title: "NUVI",
      subtitle: "AI-Powered Healthcare & Intelligent Patient Assistance Platform",
      category: "AI / Generative AI / Healthcare Technology",
      description:
        "Developed an offline-first healthcare platform for digital patient records and intelligent healthcare workflows.",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "PostgreSQL/Supabase",
        "Python",
        "LLM",
        "RAG",
        "OCR",
        "QR",
        "Ollama",
      ],
      highlights: [
        "LLM-powered ASHA-Mitra assistant using Qwen3-VL and RAG.",
        "QR-based patient profiles.",
        "OCR-based prescription and laboratory report extraction.",
        "Role-based workflows for Patients, Doctors, ASHA/Health Workers, Pharmacy, Diagnostic Labs and Admin.",
        "Offline-first healthcare assistance.",
      ],
      accent: "sky",
      visualTheme: "healthcare-ai",
      screenshotPath: null,
      githubUrl: null,
      demoUrl: null,
    },
    {
      id: "sinthan-ai-2k26",
      number: "04",
      title: "SINTHAN AI-2K26",
      subtitle: "Department AI Hackathon Website",
      category: "Web Development",
      description:
        "Designed and developed the official website for the department's AI Hackathon.",
      technologies: ["HTML", "CSS", "JavaScript", "Web Development"],
      highlights: [
        "Event registration management.",
        "Participant communication.",
        "Centralized event platform.",
        "Event planning and coordination.",
      ],
      accent: "indigo",
      visualTheme: "hackathon-web",
      screenshotPath: null,
      githubUrl: null,
      demoUrl: null,
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: "crescent-infotech",
      role: "Machine Learning Intern",
      organization: "Crescent Infotech",
      location: "Erode",
      duration: "Duration to be updated",
      isDurationEditablePlaceholder: true,
      responsibilities: [
        "Editable responsibility slot — add verified internship tasks and deliverables when ready.",
      ],
      isResponsibilitiesEditablePlaceholder: true,
    },
  ] satisfies ExperienceItem[],

  certifications: [
    {
      id: "nptel-hci",
      title: "NPTEL – Human Computer Interaction (HCI)",
      issuer: "IIT Madras – SWAYAM",
      badge: "Elite Gold | Score: 94%",
      subtitle: "Certified Academic Excellence",
      imagePath: null,
      category: "Academic",
    },
    {
      id: "infosys-ai",
      title: "Infosys – Artificial Intelligence for All",
      issuer: "Infosys Springboard",
      subtitle: "AI Foundations & Real-World Applications",
      imagePath: null,
      category: "Industry",
    },
    {
      id: "crescent-ml-intern",
      title: "Machine Learning Internship",
      issuer: "Crescent Infotech, Erode",
      subtitle: "Applied Machine Learning Internship Credential",
      imagePath: null,
      category: "Internship",
    },
    {
      id: "nexverse-iitm",
      title: "NexVerse IITM – NexHack 2.0",
      issuer: "IIT Madras Ecosystem",
      subtitle: "National Level Hackathon – Certificate of Participation",
      imagePath: null,
      category: "Hackathon",
    },
  ] satisfies CertificationItem[],

  achievements: [
    {
      id: "nscet-nexora",
      title: "Runner-Up – NSCET NEXORA Inter-College 30-Hour Hackathon",
      context: "Hardware & Software Category",
      yearOrTag: "2026",
      description:
        "Secured Runner-Up honors across a 30-hour intensive inter-college engineering sprint combining hardware and intelligent software.",
      type: "hackathon",
    },
    {
      id: "sakthi-collab",
      title: "Industry Collaboration Opportunity – Sakthi Auto Components",
      context: "Sakthi Hackathon",
      yearOrTag: "Industry Impact",
      description:
        "Secured an industry collaboration opportunity with Sakthi Auto Components after presenting AUTO.IO at the Sakthi Hackathon.",
      type: "industry",
    },
    {
      id: "sinthan-lead",
      title: "Organized and Led SINTHAN AI-2K26",
      context: "Department AI Hackathon",
      yearOrTag: "Leadership",
      description:
        "Managed end-to-end planning, technical platform delivery, and execution of the department AI Hackathon.",
      type: "leadership",
    },
    {
      id: "paper-presentations",
      title: "4× First Prize Winner – Inter-College Technical Paper & Project Presentations",
      context: "Technical Paper & Project Competitions",
      yearOrTag: "4× 1st Prize",
      description:
        "Won 1st Prize in four inter-college Technical Paper and Project Presentation Competitions.",
      type: "academic",
    },
  ] satisfies AchievementItem[],

  languages: [
    { name: "Tamil", proficiency: "Native", scriptSample: "தமிழ்" },
    { name: "English", proficiency: "Fluent", scriptSample: "EN" },
  ],
};
