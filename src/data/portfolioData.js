// ============================================================
// portfolioData.js — Central content file for your portfolio
// Edit this file to update all sections across the site.
// ============================================================

export const personal = {
  name: "Shruti .",           // e.g. "Alex Johnson"
  initials: "S.",              // e.g. "AJ"
  tagline: "Fresher · Frontend & Full-Stack Developer",
  heroIntro: "I'm a Fresher who enjoys turning ideas into real, working web applications. I build with curiosity, learn by doing, and care about writing clean, readable code.",
  aboutBio: `I'm a B.Tech graduate in Computer Science and Engineering with a specialization in Artificial Intelligence. My journey into development started with a curiosity about how things on the web actually work, which gradually grew into a passion for building practical and user-focused applications.

I focus on frontend and full-stack web development, working with technologies like React.js, Node.js, and modern web tools. Through academic and personal projects, I've gained hands-on experience in developing applications, exploring new technologies, and solving problems along the way.

I'm currently seeking opportunities in software development where I can apply my technical skills, contribute to meaningful projects, learn from experienced professionals, and continue growing as a developer.`,
  location: "India",           // e.g. "Bangalore, India"
  openToWork: true,
  email: "prasadshruti4321@gmail.com",   // Replace with your real email
  github: "https://github.com/shrutiprasad8",
  linkedin: "https://www.linkedin.com/in/shruti-b8221a264/",
  // resumeUrl: "/resume.pdf", // Add your resume PDF to /public and uncomment this
};

export const education = [
  {
    degree: "B.Tech — Computer Science & Engineering (Artificial Intelligence)",
    institution: "Pranveer Singh Institute of Technology",   // e.g. "ABC Institute of Technology"
    location: "Kanpur, Uttar Pradesh",  // e.g. "Bangalore, India"
    period: "2022 — 2026",                   // Update years
    // cgpa: "8.5 / 10",                    // Uncomment and add if you want to display
    relevantCourses: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Machine Learning",
      "Operating Systems",
      "Computer Networks",
      "Web Technologies",
    ],
  },
];

export const certifications = [
  {
    title: "Java Full Stack Developer",
    date: "July 2026",
    accent: "#3498db",
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    date: "Jul 2025",
    accent: "#1abc9c",
  },
  {
    title: "Deloitte – Data Analytics Job Simulation",
    date: "Jun 2025",
    accent: "#9b59b6",
  },
  {
    title: "Forage – AWS APAC Solutions Architecture",
    date: "Apr 2025",
    accent: "#2ecc71",
  },
];

export const skills = {
  languages: ["JavaScript", "Python", "Java", "HTML", "CSS"],
  frontend: ["React.js", "Tailwind CSS", "Vite", "Responsive Design"],
  backend: ["Node.js", "Express.js", "REST APIs"],
  databases: ["MongoDB", "MySQL", "PostgreSQL"],
  tools: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
};

export const projects = [
  {
    id: 1,
    title: "Bookora",
    description: "An all-in-one booking platform enabling users to book flights, hotels, buses, and food delivery from a unified portal with personalized profiles.",
    techStack: ["JavaScript", "Vite", "Tailwind CSS"],
    features: [
      "All-in-one service discovery for travel, stays, and dining",
      "Comprehensive booking management with live status tracking and cancellations",
      "Seamless and responsive user experience optimized across mobile and desktop",
    ],
    github: null,
    liveDemo: null,
    status: "completed",
  },
  {
    id: 2,
    title: "MoneyMentor",
    description: "An intelligent personal finance platform to manage expenses, design custom budgets, and track investments with an integrated AI-powered assistant.",
    techStack: ["Django", "MongoDB", "OpenAI"],
    features: [
      "Personalized financial insights and comprehensive transaction management",
      "AI-driven assistant to guide informed budgeting and financial decision-making",
      "Centralized expense and multi-asset investment portfolio tracking",
    ],
    github: null,
    liveDemo: null,
    status: "completed",
  },
  {
    id: 3,
    title: "FinSight",
    description: "A streamlined personal finance application designed to organize financial holdings and monitor investment activities through an intuitive interface.",
    techStack: ["TypeScript", "Docker", "JWT"],
    features: [
      "Centralized tracking and real-time monitoring of investment portfolio performance",
      "Secure authentication and user session management powered by JWT",
      "Containerized deployment architecture ensuring consistent environments with Docker",
    ],
    github: null,
    liveDemo: null,
    status: "completed",
  },
];

export const currentlyLearning = [
  {
    name: "TypeScript",
    icon: "code",
    note: "Adding static typing to my JavaScript workflow",
  },
  {
    name: "Next.js",
    icon: "layout",
    note: "Exploring SSR and full-stack React applications",
  },
  {
    name: "PostgreSQL",
    icon: "database",
    note: "Learning relational databases alongside MongoDB",
  },
  {
    name: "Docker",
    icon: "box",
    note: "Understanding containerization for deployment",
  },
  {
    name: "System Design",
    icon: "git-branch",
    note: "Studying scalable architecture patterns",
  },
  {
    name: "DSA",
    icon: "cpu",
    note: "Consistent practice for technical interviews",
  },
];
