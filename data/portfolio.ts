export type Project = {
  category: string;
  title: string;
  description: string;
  tools: string[];
  visual: "web" | "robot" | "dashboard" | "embedded" | "iot" | "store";
  liveUrl?: string;
  codeUrl?: string;
};

export type SkillGroup = {
  title: string;
  eyebrow: string;
  groups: { label: string; items: string[] }[];
};

export const portfolio = {
  name: "Sanaj M",
  copyrightYear: 2026,

  role: "Full-Stack Developer | Aspiring Robotics Software Engineer",

  email: "sanaj741@gmail.com",
  location: "Thiruvananthapuram, Kerala, India",
  timezone: "IST (UTC+5:30)",
  availability: "Open to remote opportunities · Worldwide",

  intro: "I build software for the web and explore intelligent machines.",

  summary:
    "I'm a Full-Stack Developer with professional experience building scalable web applications using PHP, Laravel, JavaScript and modern frontend technologies. Currently expanding my expertise into Robotics Software Engineering, focusing on C++, Python, ROS 2, embedded systems and robot control. I enjoy solving engineering problems across both software and hardware.",

  nav: [
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
  ],

  projects: [
    {
      category: "Full-Stack Development",
      title: "Liztd – Classifieds Platform",
      description:
        "A multi-tenant classifieds platform built with Laravel, featuring real-time messaging, intelligent listing descriptions, image processing, cloud-based storage and optimized application performance.",
      tools: [
        "Laravel 13",
        "PHP",
        "MySQL",
        "Redis",
        "Pusher",
        "AWS S3",
        "OpenAI",
      ],
      visual: "web",
      liveUrl: "https://www.liztd.com",
    },
    {
      category: "Full-Stack Development",
      title: "Edulooma – Education Discovery Platform",
      description:
        "An education discovery platform connecting students with the right coaching institutes and skill development centers. Institutes can list their courses, while students can discover and compare institutes. Implemented asynchronous email processing using queues, caching strategies and performance optimizations for a better user experience.",
      tools: [
        "Laravel 13",
        "Next.js",
        "TypeScript",
        "MySQL",
        "Redis",
        "Queue Processing",
      ],
      visual: "web",
    },
    {
      category: "Industrial Automation",
      title: "PLC Management & Real-Time Monitoring System",
      description:
        "An industrial monitoring system for real-time visualization of machine parameters, including values, depth and pressure. Supports serial and Modbus communication for collecting machine data, with historical data tracking and time-series storage for monitoring and analysis.",
      tools: [
        "React",
        "C#",
        ".NET",
        "PostgreSQL",
        "TimescaleDB",
        "Modbus",
        "Serial Communication",
        "SignalR",
      ],
      visual: "dashboard",
    },
    {
      category: "Backend Development",
      title: "Gourmex – Food & Beverage E-Commerce",
      description:
        "A backend-focused e-commerce application designed to manage products, orders and essential food and beverage shopping workflows.",
      tools: [
        "Laravel",
        "PHP",
        "MySQL",
        "REST API",
      ],
      visual: "store",
      liveUrl: "https://gourmex.ae/",
    },
    {
      category: "Cloud & Backend",
      title: "Staff Profile Management System",
      description:
        "A containerized Laravel application deployed on Google Cloud Run, with dedicated background workers for asynchronous job processing and automated cloud deployment.",
      tools: [
        "Laravel",
        "PHP",
        "Docker",
        "Google Cloud Run",
        "Cloud Build",
        "MySQL",
      ],
      visual: "dashboard",
    },
    {
      category: "Robotics & C++",
      title: "Robotics Engineering Journey",
      description:
        "Exploring robotics software engineering, focusing on modern C++, ROS 2, embedded programming, control systems and autonomous robotics.",
      tools: [
        "C++",
        "Python",
        "ROS 2",
        "Linux",
        "Embedded Systems",
      ],
      visual: "robot",
    },
  ] satisfies Project[],

  services: [
    {
      icon: "web",
      title: "Full-Stack Web Development",
      description:
        "Building scalable web applications, REST APIs and responsive user interfaces using modern technologies.",
    },
    {
      icon: "chip",
      title: "Backend Engineering",
      description:
        "Designing robust backend architectures, database systems, authentication, caching and background processing.",
    },
    {
      icon: "robot",
      title: "Robotics Software Exploration",
      description:
        "Exploring robot software development, embedded programming, C++ and ROS-based robotics applications.",
    },
    {
      icon: "chart",
      title: "Cloud & System Integration",
      description:
        "Integrating cloud services, third-party APIs, real-time communication and automated workflows.",
    },
  ],

  skillsHeading: {
    label: "skills",
    title: "Three toolboxes, one engineer",
  },

  skills: [
    {
      title: "Full-Stack Development",
      eyebrow: "Professional experience",
      groups: [
        {
          label: "Languages",
          items: [
            "PHP",
            "JavaScript",
            "TypeScript",
            "HTML5",
            "CSS3",
          ],
        },
        {
          label: "Frameworks",
          items: [
            "Laravel",
            "React.js",
            "Next.js",
            "Node.js",
            "Express.js",
            "NestJS",
          ],
        },
        {
          label: "Databases",
          items: [
            "MySQL",
            "MongoDB",
            "PostgreSQL",
            "TimescaleDB",
          ],
        },
        {
          label: "Tools & Technologies",
          items: [
            "Git",
            "Postman",
            "Swagger",
            "Prisma",
            "Redis",
            "Pusher",
            "Docker",
          ],
        },
      ],
    },

    {
      title: "Cloud & Infrastructure",
      eyebrow: "Backend infrastructure",
      groups: [
        {
          label: "Cloud Services",
          items: [
            "AWS S3",
            "AWS CloudFront",
            "AWS Rekognition",
            "AWS Comprehend",
            "Google Cloud Run",
            "Google Cloud Build",
          ],
        },
        {
          label: "Architecture",
          items: [
            "REST APIs",
            "Multi-Tenant Architecture",
            "Redis Caching",
            "Queue Processing",
            "WebSockets",
            "CI/CD",
          ],
        },
      ],
    },

    {
      title: "Robotics & Embedded Systems",
      eyebrow: "Currently learning",
      groups: [
        {
          label: "Programming",
          items: [
            "C++",
            "Python",
            "Linux",
          ],
        },
        {
          label: "Robotics",
          items: [
            "ROS 2",
            "Robot Architecture",
            "Robot Kinematics",
            "PID Control",
            "Computer Vision",
          ],
        },
        {
          label: "Embedded Systems",
          items: [
            "Microcontrollers",
            "Arduino",
            "ESP32",
            "Sensors",
            "Motor Control",
          ],
        },
      ],
    },
  ] satisfies SkillGroup[],

  about: {
    heading:
      "From building web applications to understanding intelligent machines.",

    paragraphs: [
      "I'm Sanaj, a software developer from Kerala, India, with a Computer Science engineering background and professional experience in full-stack web development.",

      "My professional journey has primarily focused on backend engineering and building web applications using PHP, Laravel, JavaScript, Node.js and modern frontend technologies. I've worked with databases, cloud infrastructure, real-time communication and scalable application architectures.",

      "Recently, I've been expanding my engineering interests towards robotics software development. I'm actively learning modern C++, Python, ROS 2, embedded systems and the fundamentals of robot control and automation.",

      "My long-term goal is to combine my software engineering experience with robotics knowledge to build intelligent systems that interact with the physical world.",
    ],

    facts: [
      {
        label: "Currently",
        value: "Full-Stack Developer & Robotics Learner",
      },
      {
        label: "Education",
        value: "B.Tech in Computer Science",
      },
      {
        label: "Experience",
        value: "1+ Year in Software Development",
      },
      {
        label: "Location",
        value: "Kerala, India",
      },
      {
        label: "Languages",
        value: "English · Malayalam",
      },
    ],

    cvUrl: "",
  },

  workingWorldwide: [
    {
      title: "Clear communication",
      description:
        "Comfortable collaborating with distributed teams and communicating technical ideas.",
    },
    {
      title: "Engineering mindset",
      description:
        "Focused on understanding problems, designing solutions and writing maintainable code.",
    },
    {
      title: "Continuous learning",
      description:
        "Constantly exploring new technologies, engineering concepts and development practices.",
    },
    {
      title: "Adaptability",
      description:
        "Experience working across backend development, frontend technologies, cloud infrastructure and emerging robotics technologies.",
    },
  ],

  contact: {
    heading: "Let's build something meaningful.",
    description:
      "Whether it's a web application, backend system or an opportunity in robotics software engineering, I'd love to connect and collaborate.",

    email: "sanaj741@gmail.com",

    links: [
      {
        label: "GitHub",
        href: "https://github.com/sanaj741",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/sanaj-m-40697a283",
      },
    ],
  },
} as const;