import {
  Bot,
  Code2,
  Cpu,
  Layers,
  Lightbulb,
  Megaphone,
  PenTool,
  Rocket,
  ShieldCheck,
  Smartphone,
  ThumbsUp,
  Timer,
  Users,
} from "lucide-react";
import {
  AwsIcon,
  ExpressIcon,
  FirebaseIcon,
  FlutterIcon,
  GitIcon,
  GraphQlIcon,
  MongoDbIcon,
  NextJsIcon,
  NodeJsIcon,
  ReactIcon,
  StripeIcon,
  TailwindIcon,
  TwilioIcon,
  TypescriptIcon,
} from "@/components/shared/tech-icons";
import type {
  Service,
  Value,
  Project,
  Testimonial,
  TeamMember,
  TimelineEvent,
  Technology,
  BlogArticle,
  NavLink,
} from "./types";

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/technologies", label: "Technologies" },
  { href: "/blog", label: "Blog" },
];

export const SERVICES: Service[] = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Responsive, SEO-friendly, and scalable web solutions using MERN/Next.js.",
    longDescription: "We build high-performance, scalable, and secure web applications tailored to your business needs. Using modern frameworks like Next.js and the MERN stack, we ensure your web presence is robust, fast, and ready for future growth. From e-commerce platforms to complex dashboards, we deliver excellence.",
    link: "/services#web",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Smooth UI & API integrations for Android & iOS with Flutter/React Native.",
    longDescription: "We specialize in creating cross-platform mobile applications for both Android and iOS using Flutter and React Native. Our focus is on delivering a seamless user experience, smooth performance, and robust functionality, complete with complex API integrations and beautiful, intuitive interfaces.",
    link: "/services#mobile",
  },
  {
    icon: Bot,
    title: "AI & Automation",
    description: "Integrate AI chatbots, recommendation systems, and automation workflows.",
    longDescription: "Leverage the power of Artificial Intelligence to automate processes, gain insights, and enhance user engagement. We develop and integrate AI-powered solutions like intelligent chatbots, personalized recommendation engines, and automated business workflows to give you a competitive edge.",
    link: "/services#ai",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description: "Figma-based designs, user research, and interactive prototyping.",
    longDescription: "Great products start with great design. Our UI/UX design process is centered around your users. Through in-depth research, wireframing, and interactive prototyping in Figma, we create intuitive, engaging, and visually stunning interfaces that are a joy to use and drive user satisfaction.",
    link: "/services#ui-ux",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing & SEO",
    description: "Branding, SEO optimization, and strategic ads management.",
    longDescription: "Amplify your online presence with our digital marketing and SEO services. We help you build a strong brand identity, climb search engine rankings, and reach your target audience through strategic content marketing and paid advertising campaigns. Let's grow your business together.",
    link: "/services#seo",
  },
];

export const VALUES: Value[] = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly explore new technologies to deliver cutting-edge solutions.",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description: "Our clients are our partners. We succeed when they succeed.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description: "We believe in transparency, honesty, and accountability in all our dealings.",
  },
  {
    icon: ThumbsUp,
    title: "Quality",
    description: "We are committed to the highest standards of quality and excellence in our work.",
  },
];

export const WHY_CHOOSE_US_PILLARS: Value[] = [
  {
    icon: Rocket,
    title: "Innovative Minds",
    description: "We are a team of forward-thinkers passionate about technology.",
  },
  {
    icon: Timer,
    title: "On-Time Delivery",
    description: "We respect your time and deadlines, ensuring timely project completion.",
  },
  {
    icon: ThumbsUp,
    title: "Client Satisfaction",
    description: "Your success is our ultimate goal. We're not happy until you are.",
  },
  {
    icon: Cpu,
    title: "Cutting-Edge Tech",
    description: "We leverage the latest and greatest technologies for robust solutions.",
  },
  {
    icon: Layers,
    title: "End-to-End Support",
    description: "From idea to launch and beyond, we're with you every step of the way.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "beer-distribution-game",
    title: "Beer Distribution Game",
    category: "Web Application / Simulation",
    description: "A simulation app for supply chain learning, helping students understand the bullwhip effect.",
    image: "project-1",
    technologies: ["React", "Node.js", "MongoDB", "Socket.IO"],
    details: {
      problem: "Educational institutions needed an interactive tool to teach complex supply chain concepts like the bullwhip effect without expensive, complex software.",
      solution: "We developed a real-time, multiplayer web application that simulates a beer distribution supply chain. Users can take on roles (Retailer, Wholesaler, etc.) and make ordering decisions, visualizing the impact on the entire chain.",
      results: [
        "Increased student engagement by over 60%.",
        "Adopted by 5+ universities in the first year.",
        "Reduced the time to explain the core concept from hours to minutes.",
      ],
    },
  },
  {
    id: "astrology-app",
    title: "Astrology Connect",
    category: "Mobile Application",
    description: "Connecting astrologers and their clients in real-time for consultations and insights.",
    image: "project-2",
    technologies: ["Flutter", "Firebase", "Stripe"],
    details: {
      problem: "Astrologers struggled to manage bookings and connect with a wider audience, while users found it difficult to find and consult with trusted experts.",
      solution: "We built a mobile platform for both iOS and Android where users can browse astrologer profiles, book sessions, and have live chat/video consultations. Astrologers get a full suite of tools to manage their practice.",
      results: [
        "Onboarded over 200 astrologers within 6 months.",
        "Processed over 10,000 consultations.",
        "Achieved a 4.8-star rating on both app stores.",
      ],
    },
  },
  {
    id: "ecommerce-dashboard",
    title: "E-commerce Analytics Dashboard",
    category: "Web Application / SaaS",
    description: "A comprehensive dashboard for e-commerce store owners to track sales, inventory, and customer behavior.",
    image: "project-3",
    technologies: ["Next.js", "TypeScript", "GraphQL", "PostgreSQL"],
    details: {
      problem: "E-commerce merchants were using multiple separate tools to understand their business performance, leading to data silos and inefficient decision-making.",
      solution: "A unified SaaS platform that integrates with major e-commerce systems (Shopify, WooCommerce) to provide a single source of truth. It features customizable reports, real-time analytics, and AI-powered sales forecasts.",
      results: [
        "Reduced merchants' reporting time by an average of 8 hours per week.",
        "Helped increase average customer revenue by 15% through better insights.",
        "Secured a seed funding round of $1.2M.",
      ],
    },
  },
   {
    id: "ai-content-generator",
    title: "AI Content Generator",
    category: "AI Solution / Web App",
    description: "A tool for marketing teams to generate high-quality blog posts and social media content.",
    image: "project-4",
    technologies: ["React", "Python (Flask)", "Google Cloud AI", "Firebase"],
    details: {
      problem: "Content creation is a time-consuming bottleneck for many marketing teams, hindering their ability to maintain a consistent online presence.",
      solution: "We developed a web application powered by advanced language models that allows users to generate articles, social media captions, and ad copy by providing a simple prompt. The AI is fine-tuned for marketing language and brand voice consistency.",
      results: [
        "Decreased content creation time by up to 80% for pilot users.",
        "Praised for generating human-like, SEO-friendly content.",
        "Acquired by a larger marketing tech company.",
      ],
    },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Johnson",
    title: "CEO, Innovate Inc.",
    image: "testimonial-1",
    quote: "DevifAI transformed our vision into a reality. Their team's technical expertise and commitment to quality are second to none. They delivered on time and exceeded our expectations at every turn.",
  },
  {
    name: "Michael Chen",
    title: "Founder, AstroConnect",
    image: "testimonial-2",
    quote: "Working with DevifAI was a game-changer for our startup. They're not just developers; they're true partners who invested in our success. The mobile app they built is the core of our business.",
  },
  {
    name: "David Lee",
    title: "Marketing Director, Shoplytics",
    image: "testimonial-3",
    quote: "The analytics dashboard DevifAI created is simply brilliant. It's intuitive, powerful, and has provided us with insights that have directly impacted our bottom line. Highly recommended!",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Alex Thompson",
    role: "Founder & CEO",
    image: "team-1",
  },
  {
    name: "Jessica Rodriguez",
    role: "Lead Software Engineer",
    image: "team-2",
  },
  {
    name: "Chris Williams",
    role: "Lead UI/UX Designer",
    image: "team-3",
  },
  {
    name: "Emily Davis",
    role: "Project Manager",
    image: "team-4",
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2022",
    milestone: "Company Founded",
    description: "DevifAI was born from a passion for technology and a desire to build software that makes a difference.",
  },
  {
    year: "2023",
    milestone: "50+ Projects Delivered",
    description: "In our first full year, we successfully completed over 50 projects for clients across various industries.",
  },
  {
    year: "2024",
    milestone: "Team Expansion",
    description: "Our team grew to 15+ talented developers, designers, and innovators, enhancing our capabilities.",
  },
  {
    year: "2025",
    milestone: "Expanding to Global Clients",
    description: "We started serving clients worldwide, marking a new chapter in our journey of innovation.",
  },
];

export const TECHNOLOGIES: { category: string; items: Technology[] }[] = [
  {
    category: "Frontend",
    items: [
      { name: "React", icon: <ReactIcon /> },
      { name: "Next.js", icon: <NextJsIcon /> },
      { name: "Tailwind CSS", icon: <TailwindIcon /> },
      { name: "TypeScript", icon: <TypescriptIcon /> },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: <NodeJsIcon /> },
      { name: "Express", icon: <ExpressIcon /> },
      { name: "MongoDB", icon: <MongoDbIcon /> },
      { name: "GraphQL", icon: <GraphQlIcon /> },
    ],
  },
  {
    category: "Mobile",
    items: [
      { name: "React Native", icon: <ReactIcon /> },
      { name: "Flutter", icon: <FlutterIcon /> },
    ],
  },
  {
    category: "Other Tools & Platforms",
    items: [
      { name: "Firebase", icon: <FirebaseIcon /> },
      { name: "AWS", icon: <AwsIcon /> },
      { name: "Git", icon: <GitIcon /> },
      { name: "Twilio", icon: <TwilioIcon /> },
      { name: "Stripe", icon: <StripeIcon /> },
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "how-ai-is-transforming-software-development",
    title: "How AI is Transforming Software Development",
    date: "October 26, 2024",
    description: "Explore the ways artificial intelligence is revolutionizing the software development lifecycle, from code generation to automated testing.",
    image: "blog-1",
    author: "Alex Thompson",
  },
  {
    slug: "top-5-benefits-of-custom-mobile-apps",
    title: "Top 5 Benefits of Custom Mobile Apps for Your Business",
    date: "October 22, 2024",
    description: "Discover why a bespoke mobile application can be a game-changer for customer engagement, efficiency, and revenue.",
    image: "blog-2",
    author: "Jessica Rodriguez",
  },
  {
    slug: "mern-stack-vs-mean-stack",
    title: "MERN Stack vs. MEAN Stack: Which to Choose in 2025?",
    date: "October 18, 2024",
    description: "A deep dive into two of the most popular JavaScript stacks. We compare their components, performance, and use cases to help you decide.",
    image: "blog-3",
    author: "Chris Williams",
  },
];
