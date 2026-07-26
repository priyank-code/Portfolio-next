import ConnectGo from "../assets/ConnectGo.webp";
import GeniusTech from "../assets/GeniusTech.png";
import mkbu from "../assets/MKBU.png";
import vdvs from "../assets/VDVS.png";

import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiRedux,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiTailwindcss,
  SiGit,
  SiGitlab,
  SiPostman,
  SiJsonwebtokens,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { PiMicrosoftTeamsLogoFill } from "react-icons/pi";
import { LuUtensilsCrossed } from "react-icons/lu";

const FigmaIcon = () => {
  return (
    <svg
      width="17"
      height="25"
      viewBox="0 0 17 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.12856 25C6.40752 25 8.25711 23.1334 8.25711 20.8334V16.6669H4.12856C1.84959 16.6669 0 18.5335 0 20.8334C0 23.1334 1.84959 25 4.12856 25Z"
        fill="#23C881"
      />
      <path
        d="M0 12.4997C0 10.1998 1.84959 8.33313 4.12856 8.33313H8.25711V16.6663H4.12856C1.84959 16.6663 0 14.7997 0 12.4997Z"
        fill="#9C5DF4"
      />
      <path
        d="M0.00115967 4.16658C0.00115967 1.86663 1.85075 0 4.12972 0H8.25827V8.33317H4.12972C1.85075 8.33317 0.00115967 6.46654 0.00115967 4.16658Z"
        fill="#F04F2B"
      />
      <path
        d="M8.25781 0H12.3864C14.6653 0 16.5149 1.86663 16.5149 4.16658C16.5149 6.46654 14.6653 8.33317 12.3864 8.33317H8.25781V0Z"
        fill="#FD7366"
      />
      <path
        d="M16.5149 12.4997C16.5149 14.7997 14.6653 16.6663 12.3864 16.6663C10.1074 16.6663 8.25781 14.7997 8.25781 12.4997C8.25781 10.1998 10.1074 8.33313 12.3864 8.33313C14.6653 8.33313 16.5149 10.1998 16.5149 12.4997Z"
        fill="#2AB3EE"
      />
    </svg>
  );
};

export const skills = {
  tech: [
    { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
    { name: "CSS", Icon: SiCss3, color: "#1572B6" },
    { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
    { name: "React.js", Icon: SiReact, color: "#61DAFB" },
    { name: "Redux Toolkit", Icon: SiRedux, color: "#764ABC" },
    { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
    { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
    { name: "Express.js", Icon: SiExpress, color: "#000000" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    { name: "Mongoose", Icon: SiMongoose, color: "#880000" },
    { name: "JWT Authentication", Icon: SiJsonwebtokens, color: "#4479A1" },
  ],

  tools: [
    { name: "Git", Icon: SiGit, color: "#F05032" },
    { name: "GitLab", Icon: SiGitlab, color: "#FC6D26" },
    { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
    { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
    { name: "Figma", Icon: FigmaIcon, color: "#F24E1E" },
    { name: "Teams", Icon: PiMicrosoftTeamsLogoFill, color: "#6264A7" },
  ],
};

export const experience = [
  {
    orgName: "Self-Employed (Remote / Bhavnagar, India)",
    logo: null,
    role: "Freelance Full-Stack Developer",
    duration: "Jan 2026 - Present",
    desc: [
      "Developed custom full-stack MERN applications for clients, engineering secure RESTful APIs and high-performance responsive UIs",
      "Managed database schemas, JWT authentication, query optimization, and media integration using MongoDB, Mongoose, and Cloudinary",
    ],
  },
  {
    orgName: "ConnectGo Infoware",
    logo: ConnectGo,
    role: "MERN-Stack Developer",
    duration: "May 2025 - Sep 2025",
    desc: [
      "Developed full-stack MERN applications with seamless frontend-backend integration and responsive UI design",
      "Resolved critical bugs to improve application stability and performance",
      "Enhanced mobile responsiveness using React.js and Tailwind CSS for consistent cross-device experience",
      "Collaborated using Git & GitHub for version control and agile deployment workflows",
    ],
  },
  {
    orgName: "Genius Tech",
    logo: GeniusTech,
    role: "MERN Stack Developer",
    duration: "Feb 2024 - March 2025",
    desc: [
      "Architected production-grade full-stack applications following clean code and best practices",
      "Designed secure RESTful APIs with Express.js handling authentication, authorization, and validation",
      "Built scalable MongoDB databases with optimized schemas and efficient queries",
      "Implemented JWT and Bcrypt authentication ensuring strong security and data protection",
    ],
  },
];

export const projects = [
  {
    name: "Fouji Car Rental",
    link: "https://foujicarrental.vercel.app",
    logo: LuUtensilsCrossed,
    about: "Full-stack car rental platform featuring vehicle listings, search filters, and booking management.",
    techStack: "React.js, Node.js, Express.js, MongoDB, Tailwind CSS",
    desc: [
      "Delivered full-stack car rental platform for client featuring vehicle listings, search filters, and booking management",
      "Engineered responsive UI and secure backend integration for seamless user bookings",
    ],
  },
  {
    name: "AI Resume Analyzer",
    link: "https://resume-analyzer-ercs.onrender.com/",
    logo: LuUtensilsCrossed,
    about:
      "AI-powered resume analysis tool that evaluates resumes and provides smart suggestions.",
    techStack:
      "React, Node.js, Express, MongoDB, OpenAI/Groq API, Tailwind CSS",
    desc: [
      "Built AI-based resume analyzer to extract and process resume data",
      "Implemented PDF parsing and text extraction system",
      "Integrated AI to identify missing skills and generate suggestions",
      "Displayed keywords and improvement insights for better job matching",
      "Designed clean UI for uploading and viewing analysis results",
    ],
  },
  {
    name: "Grocery MERN App",
    link: "https://grocery-mern.onrender.com/",
    logo: LuUtensilsCrossed,
    about:
      "Full-stack grocery app with cart, auth & online payments.",
    techStack:
      "React, Node, Express, MongoDB, Redux, Tailwind, Stripe",
    desc: [
      "Built MERN e-commerce app with product browsing & search",
      "Implemented JWT auth & protected routes",
      "Developed cart system with Redux Toolkit",
      "Integrated Stripe for secure payments",
      "Created admin dashboard for products & orders",
    ],
  },
  {
    name: "Revolt Voice Assistant",
    link: "https://github.com/priyank-code/revolt-voice-assistant",
    logo: LuUtensilsCrossed,
    about:
      "Real-time AI voice assistant with low latency & multi-language support.",
    techStack:
      "JS, Node, WebSocket, Gemini API, Tailwind, Web Speech API",
    desc: [
      "Built real-time voice assistant using WebSocket",
      "Integrated Gemini API for instant AI responses",
      "Implemented speech-to-text & voice output",
      "Added interruption handling for live interaction",
      "Enabled Hindi + English auto detection",
    ],
  },
];

export const education = [
  {
    course: "Bachelor of Computer Applications",
    degree: "Bachelor's",
    university: "Maharaja Krishnakumarsinhji Bhavnagar University",
    duration: "Jun 2022 - April 2025",
    logo: mkbu,
  },
  {
    course: "Higher Secondary Education",
    degree: "Commerce stream",
    university: "Vidyadhish Vidyasankul, Bhavnagar",
    duration: "Jan 2021 - March 2022",
    logo: vdvs,
  },
];