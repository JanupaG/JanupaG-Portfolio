// Centralized portfolio data for Janupa Nesara Gunarathna.
// Edit your bio, skills, projects, or education right here.

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: "AI & ML" | "Backend & Web" | "IoT";
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  status: "Completed" | "In Progress";
  role: string;
  featured?: boolean;
  hasLiveDemo?: boolean;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  status: string;
  details: string;
}

export interface SkillGroup {
  number: string;
  category: string;
  description: string;
  appliedIn: string;
  coreSkills: string[];
  toolsUsed: string[];
}

export const PROFILE = {
  brand: "Janupa Gunarathna",
  monogram: "JG",
  fullName: "Janupa Nesara Gunarathna",
  firstName: "Janupa Nesara",
  lastName: "Gunarathna",
  handle: "janupag@sliit",
  subtitle: "AI & Software Engineering",
  headline: "IT Undergraduate (AI Specialization) · ML & Software Development",
  bio: "I'm a second-year Information Technology undergraduate at SLIIT specializing in Artificial Intelligence. Most of my work focuses on Python machine learning models, Java Spring Boot backend applications, and database-driven web systems. I enjoy solving practical problems and writing clean, maintainable code.",
  aboutParagraphs: [
    "I'm Janupa, an IT undergraduate at SLIIT specializing in Artificial Intelligence. My main areas of focus are Artificial Intelligence, Machine Learning, and Backend Software Engineering.",
    "Through university coursework and personal projects, I have worked on a KNN-based text classification pipeline in Python, Java and Spring Boot backend applications, and relational database systems with Microsoft SQL Server.",
    "Right now, I am focused on sharpening my engineering fundamentals and looking for an internship where I can contribute to real production projects and learn from an experienced team.",
  ],
  location: "Ruwanwella, Sri Lanka",
  coordinates: "N 07.05° · E 80.26°",
  university: "SLIIT · BSc (Hons) IT (AI) · Y2S2",
  email: "janupanesara@gmail.com",
  phone: "+94 71 952 2212",
  github: "https://github.com/JanupaG",
  githubUsername: "JanupaG",
  linkedin: "https://www.linkedin.com/in/janupa-gunarathna",
  cvPath: "/Janupa-Gunarathna-CV.pdf",
  photoPath: "/janupa-hero.jpg",
  internshipStatus: "Open to AI / ML & Software Internships",
};

// Practice-backed core skills and tools (no self-rated percentages).
export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: "01",
    category: "AI & Machine Learning",
    description:
      "Applying machine learning concepts through Python-based classification, text preprocessing, and feature preparation.",
    appliedIn: "IMDB Review Sentiment Classifier",
    coreSkills: [
      "Machine Learning Fundamentals",
      "K-Nearest Neighbors (KNN)",
      "Data Preprocessing & EDA",
      "Feature Engineering",
    ],
    toolsUsed: ["Python", "scikit-learn", "pandas & NumPy", "NLTK"],
  },
  {
    number: "02",
    category: "Backend & Web",
    description:
      "Developing object-oriented Java applications, backend services, and web-based systems through practical projects.",
    appliedIn: "Photography Studio Booking · Construction & Fitness Systems",
    coreSkills: [
      "Java & OOP",
      "SDLC & Problem Solving",
      "HTML5 & CSS3",
      "JavaScript",
    ],
    toolsUsed: ["Spring Boot & JPA"],
  },
  {
    number: "03",
    category: "Databases & Storage",
    description:
      "Working with relational databases, SQL queries, and application-level data storage and persistence.",
    appliedIn: "Construction Management · Studio Booking · Fitness System",
    coreSkills: ["SQL & Database Design", "File-Based Persistence (Java I/O)"],
    toolsUsed: ["Microsoft SQL Server & SSMS", "H2 Embedded Database"],
  },
  {
    number: "04",
    category: "Development Tools",
    description:
      "Daily workflow tools used for writing, debugging, collaborating, and version-controlling software projects.",
    appliedIn: "All University & Personal Projects",
    coreSkills: ["Version Control & Collaboration", "Debugging & Testing"],
    toolsUsed: ["IntelliJ IDEA", "VS Code", "Git & GitHub", "Arduino IDE (Basic IoT)"],
  },
];

// Projects marked status: "In Progress" appear on the Hero portrait card (auto-sliding horizontally if 2+).
export const PROJECTS: ProjectItem[] = [
  {
    id: "imdb-sentiment-knn",
    number: "01",
    title: "IMDB Review Sentiment Classifier",
    category: "AI & ML",
    description:
      "SLIIT group ML project classifying 49,582 deduplicated IMDB movie reviews using a K-Nearest Neighbors pipeline with TF-IDF features, achieving 85.31% test accuracy and 0.9308 ROC-AUC.",
    highlights: [
      "Led the 6-member project team, coordinating milestones and code integration.",
      "Removed 418 duplicates before stratified 80/20 splitting and fit vectorizers on training data only to prevent data leakage.",
      "Compared 6 text representations, lifting KNN CV accuracy by ~8% using sublinear TF-IDF (1-2 n-grams) and a negation whitelist.",
      "Evaluated final cosine-KNN model (K=201) on 9,917 held-out reviews: 85.31% accuracy, 0.8556 F1, and 0.9308 ROC-AUC.",
    ],
    tech: ["Python", "scikit-learn", "KNN", "TF-IDF", "NLTK"],
    githubUrl: "https://github.com/JanupaG/imdb-sentiment-classifier",
    status: "Completed",
    role: "Team Leader",
    featured: true,
    hasLiveDemo: true,
  },
  {
    id: "photography-studio-booking",
    number: "02",
    title: "Photography Studio Booking App",
    category: "Backend & Web",
    description:
      "A web-based booking application currently under development for a photography studio, focusing on backend services, booking management, and database integration.",
    highlights: [
      "Developing RESTful backend services using Java and Spring Boot.",
      "Working with JPA entities and database persistence.",
      "Structuring the application using a layered backend architecture.",
      "Applying software development concepts to a real-world business requirement.",
    ],
    tech: ["Java", "Spring Boot", "JPA", "H2 Database"],
    status: "In Progress",
    role: "Backend Developer",
    featured: true,
  },
  {
    id: "construction-management",
    number: "03",
    title: "Construction Management System",
    category: "Backend & Web",
    description:
      "A university group project developed across Software Engineering and Database Design & Development modules, delivering a web-based construction management application.",
    highlights: [
      "Developed the Material Inventory and Stock Control module.",
      "Worked on database integration using Microsoft SQL Server.",
      "Contributed to application development and system implementation.",
      "Collaborated with team members on the overall system.",
    ],
    tech: ["Java", "SQL Server", "SSMS", "Web Technologies"],
    githubUrl: "https://github.com/Hiruxs/Construction_Management_System",
    status: "Completed",
    role: "Inventory Module",
  },
  {
    id: "fitness-center-system",
    number: "04",
    title: "Fitness Center Management System",
    category: "Backend & Web",
    description:
      "A university group project focused on developing a web-based fitness center management system using Java and Object-Oriented Programming concepts.",
    highlights: [
      "Implemented the user login functionality.",
      "Developed file-based data storage using Java.",
      "Applied core Object-Oriented Programming concepts.",
      "Contributed to the development of the web application.",
    ],
    tech: ["Java", "OOP", "HTML", "CSS"],
    githubUrl: "https://github.com/IT25101700/FitnessCenterSystem",
    status: "Completed",
    role: "Auth & File Storage",
  },
  {
    id: "smart-security-alarm",
    number: "05",
    title: "Smart Security Alarm System",
    category: "IoT",
    description:
      "A small university Fundamentals of Computing hardware project using an ESP32 and PIR sensors to detect motion and trigger basic buzzer, LED, and Blynk alerts.",
    highlights: [
      "Integrated PIR sensors for basic motion detection.",
      "Implemented buzzer and LED alert triggers.",
      "Connected Blynk app for simple arm/disarm controls.",
      "Tested monitoring logic across multiple zones.",
    ],
    tech: ["ESP32", "PIR Sensors", "Blynk", "Arduino IDE"],
    status: "Completed",
    role: "Academic Exercise",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "2025 – Present",
    degree:
      "BSc (Hons) in Information Technology Specializing in Artificial Intelligence",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    status: "Year 2, Sem 2",
    details:
      "Focusing on Artificial Intelligence while developing knowledge in machine learning, software engineering, database systems, and application development.",
  },
  {
    period: "2026 – Present",
    degree: "Diploma in Human Resource Management",
    institution: "SITC Campus",
    status: "Following",
    details:
      "Developing skills in communication, teamwork, leadership, and people management alongside technical studies.",
  },
  {
    period: "2023",
    degree: "Diploma in Information Technology",
    institution: "SITC Campus",
    status: "Completed",
    details:
      "Built a foundation in programming, information technology, databases, and computing fundamentals.",
  },
  {
    period: "G.C.E. A/L",
    degree: "Advanced Level — Technology Stream",
    institution: "Ruwanwella Ranasinghe Central College",
    status: "Completed",
    details: "Built strong analytical and engineering-technology foundations.",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
