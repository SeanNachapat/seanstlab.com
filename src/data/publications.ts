export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: string;
  paperUrl?: string;
  codeUrl?: string;
  projectUrl?: string;
  thumbnail?: string;
}

// Add peer-reviewed papers, workshop papers, posters, or arXiv preprints here.
// Example:
// {
//   id: "example-2026",
//   title: "Example Paper Title",
//   authors: ["Nachapat Iamphuang", "Co-Author"],
//   venue: "arXiv 2026",
//   year: "2026",
//   paperUrl: "https://arxiv.org/abs/...",
//   codeUrl: "https://github.com/SeanNachapat/...",
// }
export const publications: Publication[] = [];
