import React from 'react';
import { Project, Experience, SkillCategory, Certification, Education, Achievement } from './types';

export const PERSONAL_INFO = {
  name: "Hayden Anand",
  role: "Transforming Ideas into Intelligent Solutions for Real-World Problems",
  valueProp: "I build modern full-stack applications and AI-powered solutions that turn ideas into practical digital products. Combining thoughtful user experiences, scalable backend systems, and AI integrations, I focus on building software that solves real-world problems.",
  bio: "I’m a Software Developer and Computer Science Engineering undergraduate focused on building full-stack applications and AI-powered solutions that solve practical problems.Through industry experience and independent projects, I’ve worked across modern frontend development, backend systems, REST APIs, databases, and AI integrations. I enjoy taking ideas from concept to working products while focusing on clean architecture, maintainable code, and thoughtful user experiences.Currently, I’m expanding my knowledge of AI systems, LLMs, RAG, and scalable software architecture while continuing to build and learn through real-world development.",
  email: "ahayden.anand@gmail.com",
  phone: "+91 6380669179",
  linkedIn: "https://linkedin.com/in/haydenanand",
  github: "https://github.com/ahayden-anand",
  avatar: "./assets/profile.png"
};


export const PROJECTS: Project[] = [
  {
    id: "echoverge",
    title: "EchoVerge AI",
    problem: "During emergencies, victims may be unable to clearly call for help or communicate their situation, making traditional manual emergency alerts unreliable in critical moments.",
    stack: ["Python", "Machine Learning", "Audio Analysis", "React", "FastAPI", "REST APIs"],
    role: "AI & Full-Stack Developer",
    impact: "Developed an AI-powered distress detection system that analyzes recorded audio patterns for voice tremors, breathing changes, pitch variations, panic signals, and non-verbal distress. The system evaluates potential risk and can automatically alert trusted contacts when an emergency is detected.",
    treatment: "Featured flagship",
    imageUrl: "./assets/echo.jpg",
    category: "AI · Safety Technology",
    keyCapabilities: ["Audio Intelligence", "Distress Detection", "Automated Alerts"]
  },
  {
    id: "serp-oracle",
    title: "SERP Oracle",
    problem: "SEO analysis often requires working across multiple tools and large amounts of keyword and SERP data, making it difficult to quickly identify competition, trends, and actionable opportunities.",
    stack: ["React", "TypeScript", "Python", "FastAPI", "AI/ML", "REST APIs", "Data Analytics"],
    role: "Full-Stack Developer",
    impact: "Built an AI-powered SEO intelligence platform that transforms search data into actionable insights through competition analysis, keyword intelligence, predictive analytics, anomaly detection, interactive dashboards, and AI-assisted recommendations.",
    treatment: "Featured flagship",
    imageUrl: "./assets/serp.jpg",
    category: "Full-Stack · AI",
    keyCapabilities: ["SEO Intelligence", "Predictive Analytics", "AI Recommendations"]
  },
  {
    id: "lectraai",
    title: "LectraAI – Smart Lecture Assistant",
    problem: "Students often struggle to simultaneously listen, take detailed notes, identify important topics, and revisit key information during and after lectures.",
    stack: ["React", "TypeScript", "Python", "Speech-to-Text", "Gemini AI", "REST APIs"],
    role: "Full-Stack & AI Developer",
    impact: "Developed an AI-powered lecture assistant that transforms spoken lectures into structured learning resources through real-time transcription, AI-generated summaries, topic tracking, intelligent Q&A, multilingual translation, and voice-based interactions.",
    githubUrl: "https://github.com/ahayden-anand/Smart_Lecture_Assistant.git",
    imageUrl: "./assets/project4.png",
    treatment: "Featured",
    category: "AI · Education",
    keyCapabilities: ["Real-Time Transcription", "AI Summaries", "Voice Interaction"]
  },
  {
    id: "specforge",
    title: "SpecForge AI – SRS Generator",
    problem: "Students and beginner developers often struggle to convert project ideas into clear, structured Software Requirements Specification documents, making the early planning stage of software development challenging and time-consuming.",
    stack: ["React", "TypeScript", "Python", "FastAPI", "Google Gemini AI", "Prompt Engineering"],
    role: "Full-Stack & AI Developer",
    impact: "Built an AI-powered developer tool that transforms project ideas into structured SRS documents containing functional and non-functional requirements, user stories, system modules, and other essential specifications.",
    treatment: "Featured",
    imageUrl: "./assets/srs.png",
    category: "AI · Developer Tools",
    keyCapabilities: ["Requirements Generation", "User Stories", "System Modules"]
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    problem: "A developer's projects, experience, and technical growth can become fragmented across platforms, making it difficult to present a clear and cohesive professional identity.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    role: "Frontend Developer & Designer",
    impact: "Designed and developed a responsive personal portfolio that brings together projects, industry experience, technical skills, credentials, and achievements in one curated experience, with a focus on accessibility, performance, and visual hierarchy.",
    imageUrl: "./assets/project1.png",
    liveUrl: "https://ahayden-anand.github.io/personal-portfolio-website/",
    githubUrl: "https://github.com/ahayden-anand/personal-portfolio-website.git",
    treatment: "Other Work"
  },
  {
    id: "medcare",
    title: "MedCare – Hospital Appointment Booking System",
    problem: "Traditional appointment scheduling can involve unnecessary delays and manual coordination, making it inconvenient for patients to discover doctors and organize healthcare appointments.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    role: "Full-Stack Developer",
    impact: "Developed a responsive hospital appointment booking application that enables users to explore healthcare services, discover doctors, and manage appointment scheduling through a streamlined digital interface.",
    imageUrl: "./assets/project3.png",
    githubUrl: "https://github.com/ahayden-anand/med-core.git",
    treatment: "Other Work"
  },
  {
    id: "restaurant-ui",
    title: "Restaurant Web UI",
    problem: "Restaurant websites need to present menus, branding, and essential information in a visually engaging experience that remains intuitive across different devices.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    role: "Frontend Developer",
    impact: "Designed and developed a responsive restaurant web interface focused on clean visual presentation, intuitive navigation, structured content, and mobile responsiveness.",
    imageUrl: "./assets/project2.png",
    liveUrl: "https://ahayden-anand.github.io/Restaurant-Web-UI/",
    githubUrl: "https://github.com/ahayden-anand/Restaurant-Web-UI.git",
    treatment: "Archive"
  },
  {
    id: "devchat",
    title: "DevChat AI",
    problem: "Developers need a focused conversational interface for exploring ideas and receiving AI-assisted responses during their workflow.",
    stack: ["React", "Express.js", "Gemini API"],
    role: "Full-Stack Developer",
    impact: "Built an AI-powered chatbot with a React interface and Express backend for natural, real-time conversations and adaptive responses.",
    imageUrl: "./assets/project5.png",
    githubUrl: "https://github.com/ahayden-anand/evochat-ai.git",
    treatment: "Other Work"
  }
];

export const INTERNSHIP_PROJECTS: Project[] = [
  {
    id: "6",
    title: "Inkflow Creative",
    problem: "Client organization struggled with outdated queue management and inconsistent marketing collaterals negatively impacting customer experience and operational efficiency.",
    stack: ["React", "Node.js", "Express.js", "PostgreSQL", "CSS3"],
    role: "Project Intern - Inkflow Creative (Sept 2025 - Present)",
    impact: "Currently working on multiple digital products as a Project Intern at Inkflow Creative, gaining hands-on experience in digital operations and frontend development. Developing responsive, production-optimized solutions that strengthen the organization's digital presence. Implementing modern UI architecture, responsive layouts, and performance optimizations that improve customer engagement.",
    imageUrl: "./assets/project6.png"
  },
  {
    id: "7",
    title: "RoboAiQ",
    problem: "RoboAiQ required a professional digital presence to showcase their robotics platform and educational initiatives focused on empowering future entrepreneurs through innovative technologies.",
    stack: ["React", "CSS3", "Typescript", "SEO", "Responsive Design", "Performance Optimization", "N8N Integration", "Google workflow"],
    role: "Project Intern (Paid – Stipend-Based)",
    impact: "Designed and developed the official website for RoboAiQ as a paid internship project. Implemented SEO best practices, responsive design across all devices, and integrated N8N automation workflows. Successfully strengthened the organization's digital presence and demonstrated ability to deliver production-ready solutions, leading to continued collaboration and future project opportunities.",
    imageUrl: "./assets/project7.png"
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: ["C", "Python", "JavaScript", "TypeScript",]
  },
  {
    title: "FRONTEND",
    skills: ["React", "Next.js", "Typescript", "CSS3", "Tailwind CSS"]
  },
  {
    title: "BACKEND & DATA",
    skills: ["FastAPI", "Node.js", "Express.js", "postgreSQL", "MongoDB", "REST API"]
  },
  {
    title: "TOOLS & AI",
    skills: ["VS Code", "Git & GitHub", "Docker", "Gemini API", "Prompt Engineering",]
  },



];

export const EXPERIENCES: Experience[] = [
  {
    id: "e1",
    company: "WiseDreamerZ",
    product: "SearchMorph",
    role: "Software Developer Intern",
    period: "May 2026 - Present",
    status: "current",
    summary: "Building SearchMorph, an SEO intelligence product that integrates search and analytics data into centralized data workflows.",
    context: [

    ],
    highlights: [
      { label: "Engineering Integrations", detail: "Working on Google Search Console and Bing Webmaster integrations, including OAuth, token handling, and API connectivity." },
      { label: "Data Workflows", detail: "Developing ingestion, normalization, and metric-storage workflows for search and analytics data." },
      { label: "Product Engineering", detail: "Contributing to API development, debugging, testing, and iterative product delivery." },
    ],
    coreStack: ["Python", "FastAPI", "PostgreSQL", "Docker", "Git"],
    description: [
      "Contributing to backend development and integration workflows for an SEO data and intelligence platform.",
      "Working on Google Search Console and Bing Webmaster integrations, including OAuth, token handling, and API connectivity.",
      "Developing and improving data ingestion, normalization, and metric storage workflows.",
      "Contributing to API development, debugging, testing, and iterative product improvements.",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "REST APIs", "OAuth", "Google Search Console API", "Bing Webmaster API", "Docker", "Git"],
  },
  {
    id: "e2",
    company: "RoboAIQ",
    product: "Official Company Website",
    role: "Web Development Intern",
    period: "Jan 2026 - Feb 2026",
    status: "completed",
    summary: "Developed RoboAIQ's official company website, translating real business requirements into a responsive, production-facing web experience.",
    context: [

    ],
    highlights: [
      { label: "Product Delivery", detail: "Developed responsive interfaces and reusable frontend components for RoboAIQ's official company website." },
      { label: "Business to Software", detail: "Translated real company requirements and designs into functional, responsive web experiences." },
      { label: "Delivery & Quality", detail: "Contributed to feature implementation, debugging, UI refinement, performance optimization, and final delivery." },
    ],
    coreStack: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Git"],
    recognition: "Performance Excellence Award for professional-grade web development delivery.",
    description: [
      "Developed and contributed to the official RoboAIQ website, focusing on responsive, user-friendly interfaces and reusable frontend components.",
      "Translated company requirements and designs into functional web pages with consistent UI and responsive behavior across devices.",
      "Worked on feature implementation, debugging, UI refinement, and performance optimization as part of the website development and delivery process.",
      "Recognised with a Performance Excellence Award for performance and contribution during the Web Development internship.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Git"],
  },
  {
    id: "e3",
    company: "Inkflow Creative",
    role: "Full-Stack & AI Developer",
    period: "2026 -  PART-TIME",
    status: "part-time",
    summary: "Building full-stack and AI-powered products in a startup environment, contributing from product requirements and technical planning through implementation and delivery.",
    context: [

    ],
    highlights: [
      { label: "Full-Stack Engineering", detail: "Developing end-to-end functionality across frontend, backend, APIs, and database systems." },
      { label: "AI Integration", detail: "Building and integrating AI-powered capabilities based on real product and client requirements." },
      { label: "Product Delivery", detail: "Collaborating on technical decisions, implementation, debugging, optimization, and iterative product delivery." },
    ],
    coreStack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    description: [
      "Developing end-to-end product features across frontend, backend, APIs, and database systems.",
      "Building and integrating AI-powered capabilities based on real product and client requirements.",
      "Collaborating closely with the startup team on product decisions, technical implementation, and iterative development.",
      "Contributing to debugging, optimization, and delivery of reliable, user-focused applications.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "AI Integration"],
  },
];

export const EDUCATION: Education[] = [
  {
    id: "edu1",
    institution: "Karunya Institute of Technology and Sciences",
    degree: "B.Tech – Computer Science Engineering",
    period: "2025 – 2029",
    details: "Building a strong foundation in data structures, algorithms, software engineering, databases, web technologies, and core computer science concepts."
  },
  {
    id: "edu2",
    institution: "Kendriya Vidyalaya",
    degree: "Senior Secondary – Bio-Maths",
    period: "Completed 2025",
    details: "Built a multidisciplinary foundation in Mathematics and Science before transitioning into Computer Science and software development.",
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "oracle-ai-foundations",
    name: "Oracle Cloud Infrastructure 2025 AI Foundations Associate",
    issuer: "Oracle",
    issuerShort: "ORACLE",
    date: "2025",
    issuedDate: "October 2025",
    category: "AI",
    skills: ["AI", "Cloud", "OCI", "Foundations"],
    imageUrl: "./assets/oracle.png",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=8D75393FE3A7F8EDA217C12B1B62DE1A66D863B725498B0AE424E6056D4398CD",
    credentialId: "OCI-AIFA-2025"
  },
  {
    id: "aws-ml-ai",
    name: "Fundamentals of Machine Learning and Artificial Intelligence",
    issuer: "Amazon Web Services",
    issuerShort: "AWS",
    date: "2025",
    issuedDate: "2025",
    imageUrl: "./assets/aws.png",
    category: "AI",
    skills: ["Machine Learning", "AI", "AWS", "Cloud"]
  },
  {
    id: "ibm-rag",
    name: "Retrieval-Augmented Generation (RAG)",
    issuer: "IBM",
    issuerShort: "IBM",
    date: "2025",
    issuedDate: "2025",
        imageUrl: "./assets/rag.png",

    category: "AI",
    skills: ["RAG", "LLM", "Generative AI", "IBM"]
  },
  {
    id: "ibm-ai-fundamentals",
    name: "Artificial Intelligence Fundamentals",
    issuer: "IBM",
    issuerShort: "IBM",
    date: "2025",
     imageUrl: "./assets/ai-fund.png",

    issuedDate: "2025",
    category: "AI",
    skills: ["AI", "Foundations", "IBM"]
  },
  {
    id: "google-gemini",
    name: "Gemini Certification for Students",
    issuer: "Google AI Education",
    issuerShort: "GOOGLE",
    date: "2025",
    issuedDate: "2025",
    category: "AI",
    skills: ["Gemini", "Generative AI", "Google"],
    imageUrl: "./assets/gem.png",
    link: "https://edu.exceedlms.com/student/award/bjnYzXoWBtqZWxPzZ67J43JH"
  },
  {
    id: "opencv-python",
    name: "Python for Beginners",
    issuer: "OpenCV University",
    issuerShort: "OPENCV",
    date: "2025",
    issuedDate: "2025",
    category: "Development",
    skills: ["Python", "Programming", "OpenCV"],
    imageUrl: "./assets/open.png"
  },
  {
    id: "ibm-web-development",
    name: "Web Development Fundamentals",
    issuer: "IBM Professional Services",
    issuerShort: "IBM",
    date: "2025",
    issuedDate: "2025",
    category: "Development",
    skills: ["Web", "Frontend", "Software", "IBM"],
    imageUrl: "./assets/ibm.png",
    link: "https://www.credly.com/badges/454a1f52-5182-4313-b2ce-523518d69b9d/public_url",
    credentialId: "454a1f52-5182-4313-b2ce-523518d69b9d"
  },
  {
    id: "cbse-intel-ai",
    name: "AI Appreciate — AI For All",
    issuer: "CBSE + Intel",
    issuerShort: "CBSE · INTEL",
    date: "2025",
    issuedDate: "2025",
    category: "AI",
        imageUrl: "./assets/afa.png",
    skills: ["AI", "Digital Literacy", "Foundations"]
  },
  {
    id: "infosys-c",
    name: "Programming in C",
    issuer: "Infosys Springboard",
    issuerShort: "INFOSYS",
    date: "2025",
    issuedDate: "2025",
    category: "Development",
    skills: ["C", "Programming", "Infosys"],
    imageUrl: "./assets/infosys.png",
    link: "https://infyspringboard.onwingspan.com"
  },
  {
    id: "google-gemini-art-forge",
    name: "Gemini Art Forge",
    issuer: "Google Student Ambassador Program",
    issuerShort: "GOOGLE",
    date: "2025",
    issuedDate: "2025",
    category: "AI",
    imageUrl: "./assets/gemini.png",
    skills: ["Gemini", "Generative AI", "Creative AI"]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "roboaiq-recognition",
    title: "Performance Excellence Award",
    organization: "RoboAIQ",
    date: "2026",
    type: "Professional Recognition",
    featured: false,
    achievementLabel: "₹10,000 Performance Excellence Award",
    description: "Recognised with a ₹10,000 Performance Excellence Award for delivering a production-ready website during the Web Development internship at RoboAIQ.",
    highlight: "₹10,000 cash award for professional-grade web development delivery",
    skills: ["Web Development", "Professional"],
    certificateUrl: "./assets/roboaiq_certificate.png",
    certificateUrls: ["./assets/aw-1.jpg",],
  },
  {
    id: "aurelion-hackathon",
    title: "Aurelion AI Hackathon",
    organization: "Aurelion AI",
    date: "2026",
    type: "Hackathon",
    featured: true,
    achievementLabel: "Top 12 out of 300+ teams · 600+ students",
    description: "Ranked in the Top 12 out of 300+ competing teams (600+ students) at the Aurelion AI Hackathon — a competitive innovation challenge focused on applied artificial intelligence.",
    highlight: "Top 12 / 300+ teams",
    editorialStat: "12",
    editorialStatLabel: "Top 12 Finalist",
    skills: ["AI", "Innovation", "Hackathon"],
    certificateUrls: ["./assets/ar-1.jpg","./assets/ar-3.jpg"],
  },
  {
    id: "g-hackathon",
    title: "G Hackathon",
    organization: "G Hackathon",
    date: "2026",
    type: "Hackathon",
    featured: false,
    achievementLabel: "Participant — Innovation Hackathon",
    description: "Participated in the G Hackathon, contributing to a collaborative development challenge focused on building innovative software solutions.",
    skills: ["Hackathon", "Innovation", "Software Development"],
    certificateUrls: ["./assets/google_cloud.png",]
  },
  
];


