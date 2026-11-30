export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
]

export const socialLinks = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Mahadevan-g",
    icon: "Github",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/mahadevan-g288a4b258",
    icon: "Linkedin",
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:mahadevan.g.tp@gmail.com",
    icon: "Mail",
  },
]

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "SQL", "TypeScript"],
  },
  {
    title: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "Vite", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Python", "Node.js", "REST APIs", "Django (basic)"],
  },
  {
    title: "Database",
    items: ["MySQL", "PostgreSQL", "Prisma ORM"],
  },
  {
    title: "Cloud & Tools",
    items: ["AWS", "Git & GitHub", "VS Code", "Linux"],
  },
]

export const experience = [
  {
    id: "incuxai",
    role: "Full Stack Developer Intern",
    company: "IncuxAI",
    period: "Aug 2026 – Present",
    location: "Remote",
    points: [
      "Contributing to live production features using Python and React.js in a cross-functional engineering team",
      "Building and integrating REST-based application workflows using modern JavaScript tooling",
      "3-month internship with a full-time offer contingent on performance",
    ],
  },
]

export const education = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "Anna University",
    year: "2022 – 2024",
    grade: "CGPA 8.4 / 10",
  },
  {
    id: "bsc",
    degree: "B.Sc Mathematics",
    institution: "Thiruvalluvar University",
    year: "2019 – 2022",
    grade: "CGPA 8.2 / 10",
  },
]

export const projects = [
  {
    id: "readysetjob",
    title: "ReadySetJob",
    description:
      "A full-stack job-focused application that connects candidates with opportunities. Built with a clean separation between frontend and backend, featuring structured data exchange and a robust database schema.",
    shortDescription:
      "Full-stack job platform connecting candidates with employers.",
    tech: ["Python", "React.js", "PostgreSQL", "Prisma ORM", "Vite"],
    liveLink: "https://jr.incuxai.com",
    githubLink: "https://github.com/Mahadevan-g",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
    status: "Ongoing",
  },
  {
    id: "jobrecipie",
    title: "JobRecipie",
    description:
      "A recipe-discovery platform that helps users find and organize cooking recipes by ingredients and dietary preferences. Includes advanced search, user favorites, and step-by-step cooking instructions.",
    shortDescription:
      "Recipe discovery and organization platform.",
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    liveLink: "#",
    githubLink: "https://github.com/Mahadevan-g",
    image: "https://images.unsplash.com/photo-1556912197-4c92d7b56e5d?w=800&q=80",
    status: "Completed",
  },
  {
    id: "eventms",
    title: "Event Management System",
    description:
      "Web application to manage student event registrations with full CRUD across 6 relational database tables (students, events, registrations). Includes session-based login authentication, server-side validation, and password hashing for admin and student roles.",
    shortDescription:
      "Student event registration with CRUD and auth.",
    tech: ["Python", "SQL", "HTML/CSS", "Flask"],
    liveLink: "#",
    githubLink: "https://github.com/Mahadevan-g/techproject01",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    status: "Completed",
  },
]

export const softSkills = [
  "Problem-solving",
  "Team collaboration",
  "Time management",
  "Adaptability",
  "Communication",
]

export const languages = [
  { name: "English", level: "Professional" },
  { name: "Tamil", level: "Native" },
  { name: "Kannada", level: "Additional" },
]

export const contactMessage =
  "Open to full-time Full Stack / Cloud roles. Let's build something great."

export const stats = [
  { label: "CGPA (MCA)", value: "8.4", unit: "/10", desc: "Anna University" },
  { label: "Major Projects", value: "3", desc: "Full-stack applications" },
  { label: "Internship", value: "1", desc: "IncuxAI — Full Stack" },
  { label: "AWS Services", value: "5+", desc: "EC2, S3, IAM, VPC, CloudWatch" },
]
