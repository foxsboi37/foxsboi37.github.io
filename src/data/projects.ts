
import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: 1,
    name: "ProjectFlow Demo",
    description:
      "An interactive project management application featuring project tracking, Kanban task management, team management, analytics, and browser-based data persistence. A responsive standalone demonstration of a modern project management platform.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Recharts",
      "Lucide React",
      "CSS",
      "LocalStorage",
    ],
    githubUrl:
      "https://github.com/foxsboi37/Project-Flow-Demo",
    liveUrl:
      "https://foxsboi37.github.io/Project-Flow-Demo/",
    category: "Web App",
    featured: true,
    status: "Live",
  },
  {
    id: 2,
    name: "WeatherNow",
    description:
      "A weather forecasting application featuring location search, current weather conditions, daily forecasts, precipitation information, wind conditions, and weather data powered by the Open-Meteo API.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Open-Meteo API",
      "CSS",
    ],
    githubUrl:
      "https://github.com/foxsboi37/weather-forecast-app",
    liveUrl:
      "https://foxsboi37.github.io/weather-forecast-app/",
    category: "Web App",
    featured: true,
    status: "In Development",
  },
  {
    id: 3,
    name: "Developer Portfolio",
    description:
      "My personal developer portfolio showcasing my technical skills, professional background, Oracle ERP experience, and software development projects.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
    ],
    githubUrl:
      "https://github.com/foxsboi37/james-houston-portfolio",
    liveUrl:
      "https://foxsboi37.github.io/james-houston-portfolio/",
    category: "Portfolio",
    featured: true,
    status: "Live",
  },
  {
    id: 4,
    name: "Futuristic Portfolio",
    description:
      "A futuristic developer portfolio featuring a modern interface, interactive elements, visual effects, and a showcase of my software development skills and projects.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
    ],
    githubUrl:
      "https://github.com/foxsboi37/james-houston-futuristic-portfolio",
    liveUrl:
      "https://foxsboi37.github.io/james-houston-futuristic-portfolio/",
    category: "Portfolio",
    featured: true,
    status: "Completed",
  },
  {
    id: 5,
    name: "FOXDEV Project Flow",
    description:
      "An in-development full-stack SaaS project management platform designed around project tracking, task management, team collaboration, notifications, and user profiles. Built with a React and TypeScript frontend, backend API, and PostgreSQL database.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "REST API",
    ],
    githubUrl:
      "https://github.com/foxsboi37/FOXDEV-Project-Flow",
    category: "Full-Stack SaaS",
    featured: true,
    status: "In Development",
  },
];
