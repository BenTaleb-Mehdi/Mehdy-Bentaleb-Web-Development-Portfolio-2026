export const site = "https://mehdy-bentaleb.vercel.app";
export type Project = { title: string; text: string; tags: string[]; images: string[] };
const pics = (folder: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/images/projects/${folder}/pro${i + 1}.png`);

export const projects: Project[] = [
  { title: "E-Commerce Flower Shop", text: "A beautiful product showcase and shopping platform.", tags: ['Next.js', 'Tailwind CSS', 'Framer Motion'], images: pics("project-flowers", 8) },
  { title: "Coach Achraf Fitness", text: "Client management and fitness platform for personal trainers.", tags: ['Laravel', 'MySQL', 'PHP'], images: pics("project-fitness", 9) },
  { title: "Plomberie Pro", text: "Service showcase and landing page for plumbing services.", tags: ['Next.js', 'Tailwind CSS', 'Framer Motion'], images: pics("project-plomberie", 9) },
  { title: "SupplementStack", text: "Inventory and product catalog for supplement retailers.", tags: ['Laravel', 'MySQL', 'PHP'], images: pics("project-supplements", 8) },
  { title: "StockMaster Pro", text: "Inventory and order management with real-time tracking and RBAC.", tags: ['Laravel 12', 'PHP', 'Spatie'], images: pics("project-management-stock", 7) },
  { title: "Website Coach", text: "A fluid showcase platform for a professional coach.", tags: ['Next.js', 'React', 'Tailwind CSS'], images: pics("website-coach", 5) },
];
export const timeline = [
  ["Jun 2026 – Present", "Full-Stack Web Developer Intern", "IKSATECH", "AI-powered recruitment platform: Next.js, TypeScript, Node.js, Prisma, MongoDB, n8n, Better Auth."],
  ["Dec 2025 – Jan 2026", "Freelance Web Developer", "Freelance", "Custom e-commerce platforms and responsive landing pages."],
  ["Sep 2025 – Jun 2026", "Full-Stack Web and Mobile Development", "Solicode Tangier", "Advanced training in modern web frameworks."],
  ["Sep 2022 – Jun 2025", "IT Development Technician", "Miage Tangier", "Backend architecture, MVC and database optimization."],
];
export const skills = "Laravel,PHP,MySQL,Next.js,React,Tailwind CSS,TypeScript,Node.js,Express,MongoDB,Prisma,Better Auth,n8n,JavaScript,Git,Alpine.js".split(",");

export const about = [
  "I’m Mehdi, a web developer from Morocco, with ties to the Tanger and Tétouan region. I like building software that solves real problems.",
  "I hold a two-year (bac+2) development degree and a Solicode certificate, and I’m ready to grow my developer career in 2027.",
];
export const services = [
  ["Frontend", "Responsive interfaces with Next.js, TypeScript and Tailwind CSS."],
  ["Full-stack", "Complete apps with Laravel or Node.js and a solid database."],
  ["SEO", "Audits and fixes so people can find your site."],
  ["Multilingual", "Sites in French, English, Spanish, Arabic and Darija."],
];
// Replace these with your real hobbies
export const hobbies = [
  ["⚽", "Hobby 1", "Add your first hobby here."],
  ["🎧", "Hobby 2", "Add your second hobby here."],
  ["✈️", "Hobby 3", "Add your third hobby here."],
];
