// All text and links on the site live here. Edit this file to update the portfolio.
import {
  siBootstrap, siClaudecode, siClickup, siCplusplus, siCss, siCursor, siElementor, siFramer, siGit, siGithub, siGsap,
  siHtml5, siJavascript, siJquery, siMysql, siN8n, siPhp, siPostman, siPython, siReact, siSass, siTailwindcss,
  siTypescript, siWebflow, siWoocommerce, siWordpress, siZapier,
} from "simple-icons";

export const profile = {
  name: "Saif Uddin Bijoy",
  email: "bijoycodes@gmail.com",
  whatsapp: "8801995581952",
  github: "https://github.com/bijoycodes",
  linkedin: "https://www.linkedin.com/in/bijoycodes/",
  wordpress: "https://profiles.wordpress.org/bijoycodes/",
  facebook: "https://facebook.com/bijoycodes",
  cv: "https://drive.google.com/file/d/1SXseXc7HFbceG5FFlRBF0YHepLOO_eE5/view?usp=sharing",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Stack", href: "#stack" },
  { label: "Location", href: "#location" },
  { label: "Experience", href: "#experience" },
];

export type Project = { name: string; pitch: string; tech: string; url?: string; points: string[]; tags: string[]; featured?: boolean };

export const projects: Project[] = [
  {
    name: "SiteSuitcase",
    pitch: "Moves a whole WordPress site to another server with one file.",
    tech: "PHP",
    points: ["No size limit", "Restore from inside WordPress", "Admin screens in React"],
    tags: ["Migration", "Backups"],
    featured: true,
  },
  {
    name: "MCP Commerce Connector",
    pitch: "Lets AI clients read WooCommerce data through an MCP server.",
    tech: "PHP",
    url: "https://github.com/bijoycodes/MCP-Commerce-Connector",
    points: ["Product search and filters", "Orders by status and date", "One REST endpoint"],
    tags: ["AI", "WooCommerce"],
  },
  {
    name: "WooCommerce Ajax Filter",
    pitch: "Filters shop products by category, price and attributes in real time.",
    tech: "PHP",
    url: "https://github.com/bijoycodes/WooCommerce-Filter-with-Ajax-with-Elementor-Integration",
    points: ["No page reloads", "Works with Elementor templates", "Works for guests"],
    tags: ["WooCommerce", "Elementor"],
  },
  {
    name: "Work Log",
    pitch: "Daily task logging for a team, with history for admins.",
    tech: "JavaScript",
    url: "https://github.com/bijoycodes/Work-Log",
    points: ["List and calendar views", "CSV export", "Shortcodes and widgets"],
    tags: ["Teams", "Elementor"],
  },
];

export const process = ["Requirements", "Planning", "Development", "Troubleshooting", "Deployment", "Client communication"];

export const services = [
  { title: "WordPress and WooCommerce", text: "Custom themes, plugins and stores, built for what the project needs.", points: ["Custom plugin development", "Themes and Elementor widgets", "WooCommerce features"], height: 420 },
  { title: "React front ends", text: "Responsive interfaces in React and Tailwind, with JavaScript or TypeScript.", points: ["React and Tailwind", "Dynamic content", "Animation with GSAP"], height: 300 },
  { title: "API integrations", text: "Connect a website to the systems a business already runs on.", points: ["REST API development", "Supplier and backend data", "Scheduled updates"], height: 420 },
  { title: "Automation and AI", text: "Take repeated work off people's hands with workflows and assistants.", points: ["n8n and Zapier workflows", "Chatbots", "RAG systems"], height: 340 },
  { title: "Speed and SEO", text: "Make an existing website faster and easier to find.", points: ["Performance optimization", "SEO improvements", "Webflow and Framer sites"], height: 420 },
];

type Icon = { path: string; hex: string };
export type Tech = { name: string; group: string; icon?: Icon };
export const techGroups = ["Languages and frameworks", "CMS and builders", "Automation and tools"];
const [lang, cms, tools] = techGroups;
export const stack: Tech[] = [
  { name: "PHP", group: lang, icon: siPhp }, { name: "JavaScript", group: lang, icon: siJavascript },
  { name: "TypeScript", group: lang, icon: siTypescript }, { name: "React", group: lang, icon: siReact },
  { name: "MySQL", group: lang, icon: siMysql }, { name: "Tailwind CSS", group: lang, icon: siTailwindcss },
  { name: "Python", group: lang, icon: siPython }, { name: "C++", group: lang, icon: siCplusplus },
  { name: "GSAP", group: lang, icon: siGsap }, { name: "Sass", group: lang, icon: siSass },
  { name: "jQuery", group: lang, icon: siJquery }, { name: "Bootstrap", group: lang, icon: siBootstrap },
  { name: "HTML5", group: lang, icon: siHtml5 }, { name: "CSS3", group: lang, icon: siCss },
  { name: "WordPress", group: cms, icon: siWordpress }, { name: "WooCommerce", group: cms, icon: siWoocommerce },
  { name: "Elementor", group: cms, icon: siElementor }, { name: "Webflow", group: cms, icon: siWebflow },
  { name: "Framer", group: cms, icon: siFramer },
  { name: "n8n", group: tools, icon: siN8n }, { name: "Zapier", group: tools, icon: siZapier },
  { name: "GoHighLevel", group: tools }, { name: "Git", group: tools, icon: siGit },
  { name: "GitHub", group: tools, icon: siGithub }, { name: "Postman", group: tools, icon: siPostman },
  { name: "Cursor", group: tools, icon: siCursor }, { name: "Claude Code", group: tools, icon: siClaudecode },
  { name: "ClickUp", group: tools, icon: siClickup },
];

export const home = { name: "Dhaka", zone: "Asia/Dhaka", lat: 23.81, lon: 90.41 };
// Cities a visitor can pick. These are not client locations.
export const cities = [
  { name: "London", zone: "Europe/London", lat: 51.5, lon: -0.12 },
  { name: "Berlin", zone: "Europe/Berlin", lat: 52.52, lon: 13.4 },
  { name: "Lagos", zone: "Africa/Lagos", lat: 6.52, lon: 3.38 },
  { name: "Dubai", zone: "Asia/Dubai", lat: 25.2, lon: 55.27 },
  { name: "Delhi", zone: "Asia/Kolkata", lat: 28.61, lon: 77.21 },
  { name: "Singapore", zone: "Asia/Singapore", lat: 1.35, lon: 103.82 },
  { name: "Tokyo", zone: "Asia/Tokyo", lat: 35.68, lon: 139.69 },
  { name: "Sydney", zone: "Australia/Sydney", lat: -33.87, lon: 151.21 },
  { name: "New York", zone: "America/New_York", lat: 40.71, lon: -74 },
  { name: "Chicago", zone: "America/Chicago", lat: 41.88, lon: -87.63 },
  { name: "Los Angeles", zone: "America/Los_Angeles", lat: 34.05, lon: -118.24 },
  { name: "São Paulo", zone: "America/Sao_Paulo", lat: -23.55, lon: -46.63 },
];

export const clientWork = [
  {
    tab: "Anixways", title: "Supplier products, imported and priced automatically", url: "https://anixways.com",
    text: "A custom WooCommerce plugin that imports products from supplier APIs, then keeps stock and prices up to date on a schedule. A price multiplier sets the selling price.",
    flow: ["Supplier API", "Price multiplier", "WooCommerce store"], note: "Runs on a schedule",
  },
  {
    tab: "Interview Kickstart", title: "A website that changes with the visitor", url: "https://interviewkickstart.com",
    text: "Custom WordPress development connected to the client's backend for real-time data, with personalized visuals, A/B testing, location-based content and central form management.",
    flow: ["Client backend", "Personalization and A/B tests", "WordPress pages"], note: "Tested on staging first",
  },
];

export const timeline = [
  { when: "2023 to now", title: "Forazitech", role: "Full Stack Developer and Head of the Custom Development Team", text: "Leads the team and still codes every project type: client websites, ERP systems, custom plugins and web apps." },
  { when: "2022 to 2023", title: "BdCalling", role: "WordPress Developer", text: "Ran WordPress projects from start to finish, including six months managing client accounts." },
  { when: "2023 to 2026", title: "Southeast University", role: "BSc in Computer Science and Engineering", text: "" },
  { when: "Before 2023", title: "Dhaka Polytechnic Institute", role: "Diploma in Computer Technology", text: "" },
];
