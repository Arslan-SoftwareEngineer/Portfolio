import { piece } from "./load.jsx";

/* Each page is its own file, fetched when it's needed or about to be. */
export const Home = piece(() => import("./pages/Home.jsx"), "hero");
export const About = piece(() => import("./pages/About.jsx"), "text");
export const Skills = piece(() => import("./pages/Skills.jsx"), "skills");
export const Experience = piece(() => import("./pages/Experience.jsx"), "text");
export const Projects = piece(() => import("./pages/Projects.jsx"), "page");
export const ProjectPage = piece(() => import("./pages/ProjectPage.jsx"), "text");
export const Portfolio = piece(() => import("./pages/Portfolio.jsx"), "page");
export const Resume = piece(() => import("./pages/Resume.jsx"), "text");
export const Services = piece(() => import("./pages/Services.jsx"), "form");
export const Contact = piece(() => import("./pages/Contact.jsx"), "form");
export const NotFound = piece(() => import("./pages/NotFound.jsx"), "text");

const table = { "/": Home, "/about": About, "/skills": Skills, "/experience": Experience, "/projects": Projects, "/portfolio": Portfolio, "/resume": Resume, "/services": Services, "/contact": Contact };
/* Fetch a page ahead of time, for example when the visitor points at its link. */
export const preload = (path) => (table[path] || (path.startsWith("/projects/") ? ProjectPage : null))?.preload();
