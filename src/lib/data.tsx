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
    id: "ride-booking-app",
    title: "Ride Booking App",
    category: "Mobile App",
    tagline: "On-demand rides with real-time tracking.",
    description: "A real-time ride-hailing application built using MERN Stack and React Native, integrated with Twilio for OTP authentication and PhonePe for secure payments. The system allows riders to request rides, notifies nearby drivers instantly, and starts the ride only upon driver acceptance.",
    image: "ride-booking-app",
    features: ["Live location tracking", "Smart driver allocation", "Secure payment & wallet system", "SOS emergency alert", "Real-time chat"],
    technologies: ["Node.js", "Express.js", "MongoDB", "React Native", "Socket.io", "Twilio", "PhonePe API"],
  },
  {
    id: "dating-app",
    title: "Dating App",
    category: "Mobile App",
    tagline: "Connect and find your match with live chat.",
    description: "A cross-platform dating application enabling real-time chats, matches, and video calls using Agora SDK. It includes advanced profile matching, swiping interface, and in-app wallet management for premium features.",
    image: "dating-app",
    features: ["Swipe & match system", "In-app chat with socket integration", "Wallet-based credit system", "Push notifications", "Admin control for moderation"],
    technologies: ["React Native", "Node.js", "MongoDB", "Agora SDK", "Firebase", "AWS"],
  },
  {
    id: "astrology-app",
    title: "Astrology App",
    category: "Mobile App",
    tagline: "Live consultations with verified astrologers.",
    description: "An astrology platform connecting users with verified astrologers for live chat and video consultations. The system deducts wallet balance in real-time and distributes earnings automatically between astrologer and admin.",
    image: "astrology-app",
    features: ["Live chat & video consultation", "Wallet debit/credit system", "Daily horoscope & reports", "Astrologer verification", "Admin dashboard"],
    technologies: ["Node.js", "React Native", "MongoDB", "Agora", "Firebase", "Stripe"],
  },
  {
    id: "gym-management-app",
    title: "Gym Management App",
    category: "Web & Mobile App",
    tagline: "Streamline fitness center operations.",
    description: "A complete fitness management system for gyms and trainers. The app manages memberships, attendance, workout plans, and trainer schedules.",
    image: "gym-management-app",
    features: ["Member registration & payment", "Trainer assignment & scheduling", "Fitness progress analytics", "Subscription reminders"],
    technologies: ["MERN Stack", "Firebase", "Tailwind CSS", "Razorpay API"],
  },
  {
    id: "travel-booking-website",
    title: "Travel Booking Website",
    category: "Website",
    tagline: "Explore and book your next adventure.",
    description: "An interactive travel website that lets users explore destinations, book packages, and plan trips with real-time itinerary builders.",
    image: "travel-booking-website",
    features: ["Dynamic travel packages", "Payment integration", "Admin panel for bookings", "Customer reviews & blogs"],
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Stripe API", "Tailwind CSS"],
  },
  {
    id: "healthcare-consultation-app",
    title: "Healthcare Consultation App",
    category: "Mobile App",
    tagline: "On-demand healthcare at your fingertips.",
    description: "An on-demand healthcare platform for patients to consult doctors online, manage prescriptions, and track medical records securely.",
    image: "healthcare-consultation-app",
    features: ["Video consultations", "Electronic Health Record (EHR)", "Medicine reminders", "Wallet & payment integration"],
    technologies: ["React Native", "Node.js", "MongoDB", "Agora", "Firebase", "Razorpay"],
  },
  {
    id: "custom-business-software-erp",
    title: "Custom Business Software (ERP)",
    category: "Web Application",
    tagline: "Tailor-made ERP for mid-sized businesses.",
    description: "A tailor-made Enterprise Resource Planning (ERP) software designed for mid-sized businesses. It handles inventory, billing, and reporting in real-time.",
    image: "custom-business-software-erp",
    features: ["Role-based access", "Invoice & reporting modules", "Real-time data sync", "Analytics dashboard"],
    technologies: ["MERN Stack", "Redux", "Chart.js", "JWT Auth"],
  },
  {
    id: "email-finder-verifier",
    title: "Email Finder & Verifier",
    category: "SaaS Platform",
    tagline: "Find and validate professional emails.",
    description: "A cloud-based email search and verification tool designed for digital marketers and recruiters. Users can find and validate professional emails through domain or name-based search.",
    image: "email-finder-verifier",
    features: ["Domain-based search", "Bulk email verification", "API access", "Credit-based subscription"],
    technologies: ["Next.js", "Node.js", "MongoDB", "AWS Lambda", "REST API"],
  },
  {
    id: "sos-emergency-app",
    title: "SOS Emergency App",
    category: "Mobile App",
    tagline: "Instant alerts for your safety.",
    description: "A safety-first app that allows users to send instant emergency alerts to their trusted contacts and nearest police stations.",
    image: "sos-emergency-app",
    features: ["Single-click SOS trigger", "Live location sharing", "Real-time contact notifications", "Background tracking"],
    technologies: ["React Native", "Node.js", "Twilio", "Google Maps API", "Firebase"],
  },
  {
    id: "ecommerce-multi-vendor",
    title: "E-Commerce Multi-Vendor Platform",
    category: "Website",
    tagline: "A robust online marketplace for vendors.",
    description: "A robust online marketplace that enables multiple vendors to manage their stores, upload products, and track orders through a unified admin dashboard.",
    image: "ecommerce-multi-vendor",
    features: ["Vendor registration", "Secure checkout", "Customer wishlist & cart", "Advanced search & filter"],
    technologies: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Razorpay", "AWS"],
  },
  {
    id: "freelance-marketplace",
    title: "Freelance Marketplace",
    category: "Web Application",
    tagline: "Connecting clients with top talent.",
    description: "A full-fledged freelancing platform that connects clients with developers and designers. It includes bidding, messaging, escrow payments, and portfolio showcasing.",
    image: "freelance-marketplace",
    features: ["Job posting & bidding", "Wallet with payment milestones", "Real-time chat", "Admin dispute management"],
    technologies: ["MERN Stack", "WebSockets", "Stripe", "Firebase"],
  },
  {
    id: "meditation-wellness-app",
    title: "Meditation & Wellness App",
    category: "Mobile App",
    tagline: "Find your calm and improve mindfulness.",
    description: "A mindfulness and meditation app offering guided audio sessions, daily challenges, and progress tracking.",
    image: "meditation-wellness-app",
    features: ["Guided meditation playlists", "Daily reminders", "Sleep sounds & wellness goals", "Community feature"],
    technologies: ["React Native", "Firebase", "Node.js", "MongoDB"],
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