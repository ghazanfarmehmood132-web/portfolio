export const OWNER = {
  name: "Ghazanfar Mehmood",
  brand: "Ghazanfar Dev",
  title: "Junior Full-Stack Web Developer",
  level: "Fresher",
  location: "Karachi, Pakistan",
  headline: "BUILDING THE DIGITAL FUTURE.",
  intro:
    "Hi, I'm Ghazanfar Mehmood. A passionate web developer transforming ideas into elegant, functional, and modern digital experiences.",
  email: "ghazanfarmehmood131@gmail.com",
  phone: "+92 318 8974698",
  phoneHref: "tel:+923188974698",
  whatsapp: "https://wa.me/923188974698",
  resume: "/ghazanfar-mehmood-resume-v3.pdf",
  photo: "/photo.jpg",
};

export const LINKS = {
  linkedin: "https://www.linkedin.com/in/ghazanfar-mehmood-5a7698242/",
  instagram: "https://www.instagram.com/ghazanfardev26/",
  facebook: "https://www.facebook.com/61596532861656",
  youtube: "https://www.youtube.com/@DevDaily-m9",
  github: "https://github.com/ghazanfarmehmood132-web",
  email: "mailto:ghazanfarmehmood131@gmail.com",
};

export const ROLE_LINES = [
  "Frontend Developer.",
  "PHP & Laravel Developer.",
  "Full-Stack Developer.",
  "Creative Problem Solver.",
];

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "universe", label: "Universe" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export type SkillCategory = "Frontend" | "Backend" | "Database" | "Tools & More";

export const SKILLS: {
  name: string;
  category: SkillCategory;
  short: string;
  detail: string;
  level: "Learning" | "Building" | "Confident";
}[] = [
  { name: "HTML5", category: "Frontend", short: "Semantic markup", detail: "Clean, semantic, accessible HTML — the foundation of every page I build.", level: "Confident" },
  { name: "CSS3", category: "Frontend", short: "Styling & layouts", detail: "Modern layouts with Flexbox and Grid, animations, and responsive design.", level: "Confident" },
  { name: "Bootstrap", category: "Frontend", short: "Rapid UI framework", detail: "Fast, responsive interfaces with the Bootstrap grid and components.", level: "Confident" },
  { name: "JavaScript", category: "Frontend", short: "Interactive logic", detail: "DOM interaction, menus, toggles and dynamic behaviour on the front end.", level: "Building" },
  { name: "PHP", category: "Backend", short: "Server-side logic", detail: "Server-side scripting, forms, sessions and database-driven pages.", level: "Building" },
  { name: "Laravel", category: "Backend", short: "PHP framework", detail: "Routing, controllers, Blade views, authentication and Eloquent models.", level: "Building" },
  { name: "MySQL", category: "Database", short: "Relational data", detail: "Tables, relationships, queries and database design for real applications.", level: "Building" },
  { name: "Responsive Design", category: "Tools & More", short: "Every screen size", detail: "Mobile-first layouts that look right on phones, tablets and desktops.", level: "Confident" },
  { name: "Git & GitHub", category: "Tools & More", short: "Version control", detail: "Repositories, commits and GitHub Pages deployments for my projects.", level: "Building" },
];

export const PROJECTS = [
  {
    slug: "kivoz",
    title: "KIVOZ",
    subtitle: "E-commerce Website — Kitchen Appliances",
    description:
      "A complete kitchen-appliances e-commerce website I designed and built myself — 200+ products with real Rs. pricing, a homepage slider, shop and category browsing, product detail pages, and login / register and feedback flows.",
    tech: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
    features: [
      "200+ products with Rs. prices",
      "Home, Shop, Categories & product detail pages",
      "Login / Register with toggle",
      "About, Contact & Feedback pages",
      "Mobile hamburger menu",
    ],
    image: "/kivoz-homepage.jpg",
    imageAlt: "KIVOZ homepage screenshot",
    imageRatio: "1400 / 840",
    github: "https://github.com/ghazanfarmehmood132-web/TASHA-KITCHAN",
    live: "https://kivoz.vercel.app/" as string | null,
    featured: true,
  },
  {
    slug: "password-strength-checker",
    title: "Password Strength Checker",
    subtitle: "Frontend Tool — Real-time Password Checker",
    description:
      "A real-time password strength checker I built for my SKA Community internship task — type a password and instantly see if it is Weak, Medium, Strong, or Very Strong, with a requirements checklist and suggestions to make it stronger.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Real-time Weak / Medium / Strong / Very Strong result",
      "Visual strength bar",
      "Requirements checklist",
      "Suggestions to improve the password",
      "Show / Hide password button",
    ],
    image: "/password-checker.jpg",
    imageAlt: "Password Strength Checker screenshot",
    imageRatio: "1280 / 998",
    github: "https://github.com/ghazanfarmehmood132-web/password-strength-checker",
    live: "https://password-strength-checker-tan.vercel.app" as string | null,
    featured: false,
  },
  {
    slug: "qr-code-generator",
    title: "QR Code Generator",
    subtitle: "Frontend Tool — QR Code Maker",
    description:
      "A web app that makes a QR code from any text or link. User can change QR color and background color and download the QR code as a PNG image.",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
    features: [
      "QR code from any text or URL",
      "Instant QR preview",
      "QR color and background color change",
      "Download QR code in PNG image",
      "Clear / Reset button",
    ],
    image: "/qr-code-generator.jpg",
    imageAlt: "QR Code Generator screenshot",
    imageRatio: "1280 / 800",
    github: "https://github.com/ghazanfarmehmood132-web/qr-code-generator",
    live: "https://qr-code-generator-xi-rose.vercel.app/" as string | null,
    featured: false,
  },
];

export const JOURNEY = [
  {
    title: "Started Web Development",
    text: "Began my journey into the web — curious how websites are built, and decided to learn it properly, step by step.",
  },
  {
    title: "HTML & CSS",
    text: "Learned semantic HTML and modern CSS — layouts, Flexbox, Grid and responsive design. My first pages came alive.",
  },
  {
    title: "JavaScript",
    text: "Added interactivity — menus, toggles and dynamic behaviour that turn a static page into a real experience.",
  },
  {
    title: "PHP",
    text: "Moved to the server side — forms, sessions and dynamic pages with PHP.",
  },
  {
    title: "Laravel",
    text: "Picked up Laravel — routing, controllers, Blade and database-driven applications, including my Aptech eProject backend.",
  },
  {
    title: "MySQL",
    text: "Learned relational database design — tables, relationships and queries that power real applications.",
  },
  {
    title: "KIVOZ — My First Real Project",
    text: "Designed and built a complete kitchen-appliances e-commerce website with 200+ products, entirely on my own.",
  },
  {
    title: "Now — Open to Work",
    text: "Diploma in Web Development at Aptech (Nov 2025 – Nov 2028). Building, learning every day, and looking for my first internship or junior developer role.",
  },
];

export const PLANETS = [
  { id: "about", label: "About Planet", color: "#d4af37", desc: "My story, passion & goals", angle: 0.3 },
  { id: "skills", label: "Skills Planet", color: "#3478f6", desc: "My technology stack", angle: 1.5 },
  { id: "projects", label: "Projects Planet", color: "#e8c96a", desc: "KIVOZ & more", angle: 2.6 },
  { id: "journey", label: "Journey Planet", color: "#6ea8ff", desc: "How I learned to build", angle: 3.9 },
  { id: "contact", label: "Contact Planet", color: "#d4af37", desc: "Let's build together", angle: 5.1 },
];
