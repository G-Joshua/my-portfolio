import {
  BadgeCheck,
  Braces,
  Code2,
  Database,
  Github,
  Globe2,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  ServerCog,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Wrench
} from "lucide-react";

export const contactDetails = {
  primaryEmail: "gjoshua2016@gmail.com",
  secondaryEmail: "gabrielselvakumar01@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/joshua-koil-sahayam-7464363a3",
  linkedInLabel: "linkedin.com/in/joshua-koil-sahayam-7464363a3",
  githubUrl: "https://github.com/G-Joshua",
  githubLabel: "github.com/G-Joshua",
  twitterUrl: "https://x.com/Gjoshua2025",
  twitterLabel: "@Gjoshua2025"
};

export const hireMailto =
  "mailto:gjoshua2016@gmail.com?cc=gabrielselvakumar01@gmail.com&subject=Hiring%20Opportunity%20-%20Joshua&body=Hello%20Joshua,%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20potential%20opportunity%20with%20you.%0D%0A%0D%0ARegards,";

export const navItems = [
  "About",
  "Internships",
  "Skills",
  "Projects",
  "Architecture",
  "Contact"
];

export const typedSkills = [
  "Python",
  "Django",
  "ASP.NET Core",
  "FastAPI",
  "REST API",
  "JavaScript",
  "HTML",
  "CSS",
  "MySQL",
  "Git"
];

export const stats = [
  { value: "2+", label: "Internships" },
  { value: "10+", label: "Projects" },
  { value: "100%", label: "Dedication" },
  { value: "2026", label: "Graduate" }
];

export const internships = [
  {
    company: "Bezhominds",
    location: "Tirunelveli",
    role: "Backend Developer Intern",
    image: "/visily/visily-internships.jpg",
    points: ["REST APIs", "Authentication", "CRUD", "MySQL", "Backend Development"]
  },
  {
    company: "Quandatum Analytics LLP",
    location: "Nagercoil",
    role: "Software Developer Intern",
    image: "/visily/visily-about.jpg",
    points: ["Python", "Django", "API Integration", "Database Management", "Team Collaboration"]
  }
];

export const skillGroups = [
  {
    title: "Backend",
    icon: ServerCog,
    items: ["Python", "Django", "ASP.NET Core", "FastAPI", "REST API", "JWT Authentication"]
  },
  {
    title: "Frontend",
    icon: Code2,
    items: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Database",
    icon: Database,
    items: ["MySQL"]
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "Postman", "VS Code"]
  }
];

export const projects = [
  {
    title: "Shopping API",
    summary: "Secure product and order API with token-based access and relational persistence.",
    tech: ["ASP.NET Core", "JWT", "MySQL"],
    image: "/visily/visily-shopping-api.jpg"
  },
  {
    title: "Partner Management System",
    summary: "Role-aware partner operations platform with Django APIs and a React interface.",
    tech: ["React", "Django", "Role Based Auth"],
    image: "/visily/visily-partner-management-system.jpg"
  },
  {
    title: "Company Management System",
    summary: "FastAPI service layer for company data, dashboards, and workflow management.",
    tech: ["FastAPI", "React", "MySQL"],
    image: "/visily/visily-company-management-system.jpg"
  },
  {
    title: "AI Employee Generator",
    summary: "Automation tool that generates structured employee datasets and Excel outputs.",
    tech: ["Python", "AI", "Excel Automation"],
    image: "/visily/visily-ai-employee-generator.jpg"
  }
];

export const architecture = [
  { label: "Client", icon: Globe2 },
  { label: "REST API", icon: Braces },
  { label: "Authentication", icon: ShieldCheck },
  { label: "Business Logic", icon: Layers3 },
  { label: "Database", icon: Database }
];

export const dashboardStats = [
  { value: "12+", label: "Projects", icon: Sparkles },
  { value: "10+", label: "Technologies", icon: TerminalSquare },
  { value: "2", label: "Internships", icon: BadgeCheck },
  { value: "20+", label: "GitHub Repositories", icon: Github }
];

export const contactItems = [
  { label: "Primary Email", value: contactDetails.primaryEmail, href: `mailto:${contactDetails.primaryEmail}`, icon: Mail },
  { label: "GitHub", value: contactDetails.githubLabel, href: contactDetails.githubUrl, icon: Github },
  { label: "LinkedIn", value: contactDetails.linkedInLabel, href: contactDetails.linkedInUrl, icon: BadgeCheck },
  { label: "Location", value: "India", href: undefined, icon: MapPin },
  { label: "Availability", value: "Open to fresher backend roles", href: undefined, icon: GraduationCap }
];
