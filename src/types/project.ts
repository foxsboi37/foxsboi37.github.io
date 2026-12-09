
export interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  category:
    | "Web App"
    | "Portfolio"
    | "Tool"
    | "Other"
    | "Full-Stack SaaS";
  featured: boolean;
  status: "Live" | "In Development" | "Completed";
}
