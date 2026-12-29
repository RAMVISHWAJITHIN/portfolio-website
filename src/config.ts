export const config = {
  developer: {
    name: "Ramvishwajithin",
    fullName: "Ramvishwajithin Porandla",
    title: "AI & Full-Stack Developer",
    description:
      "AI & Full-Stack Developer building intelligent systems and modern web applications. Passionate about machine learning, deep learning, and creating next-gen autonomous agents.",
  },
  social: {
    github: "RAMVISHWAJITHIN",
    email: "ramvishwajithin@gmail.com",
    location: "Hyderabad, India",
  },
  about: {
    title: "About Me",
    description:
      "I am a self-taught AI & Full-Stack Developer from India.I build intelligent systems, chatbots, and modern web applications. My expertise includes  work with React, Angular, Node.js,Next.js and MongoDB, while exploring AI and emerging technologies. I enjoy turning ideas into practical products and continuously learning new technologies.I have a competitive programming mindset and a deep passion for automation. Code is poetry, AI is the canvas.",
  },

  experiences: [
    {
      position: "Learning Something New",
      company: "Self-Development",
      period: "Dec 2026 - Present",
      location: "India",
      description:
        "Continuously exploring emerging technologies, researching advanced AI systems, and pushing the boundaries of what's possible in tech.",
      responsibilities: [
        "Researching cutting-edge AI and ML technologies",
        "Experimenting with new frameworks and tools",
        "Contributing to open-source projects",
        "Building innovative personal projects",
      ],
      technologies: ["Research", "Innovation", "Open Source", "New Tech"],
    },
    {
      position: "Full-Stack Developer Trainee",
      company: "Accenture - Training Program",
      period: "April 2026- Nov 2026",
      location: "India",
      description:
        "Completed full-stack development training with a specialization in frontend development using Angular. Successfully cleared the training assessments and technical examinations.",
      responsibilities: [
        "Completed frontend development training with Angular",
        "Worked with TypeScript, components, directives, and services",
        "Learned Angular routing, forms, dependency injection, and RxJS",
        "Explored NgRx state management and application architecture",
        "Successfully cleared all training examinations",
      ],
      technologies: [
        "Angular",
        "TypeScript",
        "JavaScript",
        "RxJS",
        "NgRx",
        "HTML",
        "CSS",
      ],
    },
    {
      position: "Full-Stack Developer",
      company: "Self-Learning & Freelance Projects",
      period: "July 2025 - March 2026",
      location: "Hyderabad, India",
      description:
        "Building full-stack applications and practical software products while continuously improving development skills and exploring modern technologies.",
      responsibilities: [
        "Building full-stack applications using React and Node.js",
        "Developing REST APIs and database integrations",
        "Implementing authentication and authorization",
        "Working with AI-powered development tools",
        "Building and maintaining independent software projects",
      ],
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Next.js",
        "TypeScript",
        "Firebase",
        "Supabase",
      ],
    },

    {
      position: "B.Tech - Information Technology",
      company: "JNTUH University College of Engineering Jagtial",
      period: "Dec 2021 - June 2025",
      location: "Jagtial, Telangana, India",
      description:
        "Completed my Bachelor's degree in Information Technology, building a strong foundation in programming, software development, computer science, and modern technologies.",
      responsibilities: [
        "Studied programming, data structures, and algorithms",
        "Learned web development and software engineering concepts",
        "Worked on academic and practical development projects",
        "Developed problem-solving and technical skills",
      ],
      technologies: ["Java", "Python", "JavaScript", "HTML", "CSS", "DBMS"],
    },
    {
      position: "Intermediate",
      company: "Alphores Junior College",
      period: " May 2019 - March 2021",
      location: "Telangana, India",
      description:
        "Completed my intermediate education with a strong academic performance, developing analytical thinking and problem-solving abilities.",
      responsibilities: [
        "Completed higher secondary education",
        "Built a foundation in mathematics and science",
        "Developed analytical and logical reasoning skills",
      ],
      technologies: ["Mathematics", "Physics", "Chemistry"],
    },
    {
      position: "SSC",
      company: "Vivekananda High School",
      period: "June 2018 - April 2019",
      location: "Telangana, India",
      description:
        "Completed secondary school education with excellent academic results and developed a strong foundation for further studies.",
      responsibilities: [
        "Completed secondary school education",
        "Developed foundational academic and problem-solving skills",
      ],
      technologies: ["Mathematics", "Science", "English"],
    },
  ],
  projects: [
    {
      id: 1,
      title: "BookStore",
      category: "Full-Stack / E-commerce",
      technologies:
        "React, Vite, Redux Toolkit, RTK Query, Firebase, Node.js, Express, MongoDB, Razorpay",
      image: "/images/bookstore.png",
      description:
        "A full-stack online bookstore featuring customer authentication, shopping cart management, book requests, inventory management, order processing, payment integration, reviews, wishlists, and a comprehensive admin dashboard.",
      link: "https://book-store-frontend-nine-psi.vercel.app/",
    },
    {
      id: 2,
      title: "ATS Resume Concierge",
      category: "AI-Powered Career Tools",
      technologies:
        "React.js, Vite, Node.js, Express.js, Google Gemini API, PDF/DOCX Processing, ATS Scoring Engine, Tailwind CSS, Render",
      image: "/images/ats_resume_concierge.png",
      description:
        "An AI-powered resume optimization platform that helps job seekers tailor their resumes to specific job descriptions, improve ATS compatibility, eliminate vague wording, and highlight relevant achievements without inventing information. Features AI-powered resume tailoring using Google Gemini, deterministic ATS scoring, resume analysis, job comparison, cover letter generation, interview preparation, and downloadable optimized resumes — all without registration.",
      link: "https://ats-resume-concierge.onrender.com/",
    },
    {
      id: 3,
      title: "Event Manager",
      category: "Event Planning",
      technologies:
        "Next.js, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Neon Auth",
      image: "/images/event_plan.png",
      description:
        "An event management platform that allows users to create events, share invitation links, and collect guest RSVPs. Features a personalized event dashboard, public invitation pages, and RSVP tracking for guest responses.",
      link: "https://event-manager-red-tau.vercel.app/",
    },
    {
      id: 4,
      title: "Pizzeria",
      category: "Angular / Full-Stack",
      technologies: "Angular 16, TypeScript, NgRx, RxJS, HTML, CSS",
      image: "/images/pizza.png",
      description:
        "A modern pizza ordering application featuring pizza customization, ingredient selection, search, category filtering, cart management, and centralized state management using NgRx.",
      link: "https://peppy-toffee-6c599b.netlify.app/", // Add your GitHub repository URL
    },

    {
      id: 5,
      title: "Quick Blogger",
      category: "AI-Powered Blogging",
      technologies:
        "React.js, Vite, Node.js, Express.js, MongoDB, Google Gemini API, ImageKit, JWT, Tailwind CSS, Vercel",
      image: "/images/quick_blog.png",
      description:
        "An AI-powered blogging platform where administrators can generate blog drafts using Google Gemini, upload optimized images through ImageKit, and publish content for readers. Features secure admin authentication, blog management, search, category filters, and moderated comments.",
      link: "https://quick-blogger.vercel.app/",
    },

    {
      id: 6,
      title: "Infinite Scroll",
      category: "API Integration",
      technologies: "React, Axios, Vite",
      image: "/images/infinitescroll.png",

      description:
        "A cryptocurrency market data application that dynamically loads more market information as users scroll through the page.",
      link: "https://cheery-pithivier-fa51b1.netlify.app/",
    },
    {
      id: 7,
      title: "Stopwatch",
      category: "Time Management",
      technologies: "React, Vite, Tailwind CSS",
      image: "/images/stopwatch.png",
      description:
        "A simple stopwatch application that allows users to start, stop, and reset an elapsed-time display.",
      link: "https://iridescent-cendol-04ab3e.netlify.app/",
    },
    {
      id: 8,
      title: "Tic Tac Toe",
      category: "Browser Game",
      technologies: "React, Vite, Tailwind CSS",
      image: "/images/tictactoe.png",
      description:
        "A two-player Tic Tac Toe game featuring an interactive game board, win detection, and the ability to reset the game.",
      link: "https://jocular-crisp-12424f.netlify.app/",
    },
    {
      id: 9,
      title: "To-do List",
      category: "Productivity",
      technologies: "React, Vite, Tailwind CSS",
      image: "/images/todolist.png",
      description:
        "A task management application that allows users to add, remove, and reorder everyday tasks through a simple interface.",
      link: "https://earnest-begonia-81f60a.netlify.app/",
    },

    {
      id: 10,
      title: "Password Generator",
      category: "Utility Tool",
      technologies: "React, Vite, Tailwind CSS",
      image: "/images/passwordgen.png",
      description:
        "A password generator that creates passwords based on the selected length and character types, helping users generate customized passwords.",
      link: "https://transcendent-toffee-7faefc.netlify.app/",
    },
  ],
  contact: {
    email: "ramvishwajithin@gmail.com",
    github: "https://github.com/RAMVISHWAJITHIN",
    linkedin: "https://linkedin.com/in/porandla-ramvishwajithin",
    twitter: "https://x.com/ramvishwajithin",
  },
  skills: {
    develop: {
      title: "AI DEVELOPER",
      description: "Building intelligent systems & AI solutions",
      details:
        "Developing AI agents, chatbots, and machine learning models using Python, TensorFlow, and PyTorch. Specializing in LLMs, NLP, deep learning, and autonomous systems.",
      tools: [
        "Python",
        "TensorFlow",
        "PyTorch",
        "OpenCV",
        "Scikit-learn",
        "LLMs",
        "NLP",
        "Deep Learning",
        "Chatbots",
        "AI Agents",
      ],
    },
    design: {
      title: "FULL-STACK DEVELOPER",
      description: "Modern web development & scalable applications",
      details:
        "Building responsive and performant web applications using React, Next.js, Node.js, and databases. Creating seamless user experiences with modern UI/UX principles.",
      tools: [
        "React",
        "Next.js",
        "Node.js",
        "TypeScript",
        "MongoDB",
        "PostgreSQL",
        "TailwindCSS",
        "REST APIs",
        "Docker",
        "Git",
      ],
    },
  },
};
