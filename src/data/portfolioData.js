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

export const skills = {
  languages: ["JavaScript", "Python", "Java", "C/C++", "HTML", "CSS"],
  frontend: ["React.js", "Tailwind CSS", "Framer Motion", "Vite", "Responsive Design"],
  backend: ["Node.js", "Express.js", "REST APIs"],
  databases: ["MongoDB", "MySQL", "Firebase"],
  tools: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "Netlify"],
};

export const projects = [
  // ----------------------------------------------------------------
  // Replace these with your actual projects.
  // Only add GitHub/demo links if the repos/sites are real and public.
  // ----------------------------------------------------------------
  {
    id: 1,
    title: "[Project Name]",
    description: "A brief, honest description of what this project does and why you built it. Keep it 1–2 sentences.",
    techStack: ["React", "Node.js", "MongoDB"],
    features: [
      "Feature or capability of the project",
      "Another key functionality",
      "Something technically interesting you implemented",
    ],
    github: null,         // Set to your GitHub repo URL if public, e.g. "https://github.com/you/repo"
    liveDemo: null,       // Set to live URL if deployed, e.g. "https://myproject.vercel.app"
    status: "completed",  // "completed" | "in-progress"
  },
  {
    id: 2,
    title: "[Project Name]",
    description: "A brief, honest description of what this project does and why you built it.",
    techStack: ["React", "Firebase", "Tailwind CSS"],
    features: [
      "Feature or capability of the project",
      "Another key functionality",
      "A specific challenge you solved",
    ],
    github: null,
    liveDemo: null,
    status: "completed",
  },
  {
    id: 3,
    title: "[Project Name]",
    description: "A brief, honest description of what this project does and why you built it.",
    techStack: ["Python", "Flask", "MySQL"],
    features: [
      "Feature or capability of the project",
      "Another key functionality",
      "What you learned building this",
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
