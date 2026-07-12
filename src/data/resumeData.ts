export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  challenges: string;
  role: string;
  githubUrl: string;
  liveUrl?: string;
  highlight: string;
  imageColor: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  score: string;
  scoreLabel: string;
  badge: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: number;
    description?: string;
  }[];
}

export interface CertificationItem {
  code: string;
  title: string;
  issuer: string;
  badgeColor: string;
  description: string;
}

export interface AchievementItem {
  title: string;
  metric: string;
  description: string;
  iconName: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  type: string;
  period: string;
  highlights: string[];
}

export const resumeData = {
  personal: {
    name: "Anamay Shukla",
    title: "Software Engineer & IT Undergraduate | AWS & AI Practitioner",
    email: "anamay.shukla06@gmail.com",
    phone: "+91-9756718891",
    location: "Ghaziabad / Auraiya, Uttar Pradesh, India",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    summary:
      "Computer Science & Information Technology undergraduate at KIET Group of Institutions with an 8.8 CGPA and a strong foundation in full-stack software development, problem-solving, and cloud architectures. Passionate about building impactful web applications, smart IoT platforms, and unified productivity suites using modern technologies like React, Next.js, Node.js, and AWS.",
    careerObjective:
      "Seeking dynamic software engineering opportunities to apply technical skills in web development, database management, and cloud architecture, contribute to impactful projects, and adhere to industry best practices in high-growth engineering teams.",
    quickFacts: [
      { label: "Academic CGPA", value: "8.8 / 10", detail: "KIET Group of Institutions (B.Tech IT)" },
      { label: "Problems Solved", value: "200+", detail: "LeetCode & Competitive Platforms Combined" },
      { label: "AWS Certifications", value: "3x Certified", detail: "Cloud Practitioner, AI Practitioner & CloudOps" },
      { label: "Tech Event Rank", value: "1st Rank", detail: "Departmental Level Tech Competition (Syncora)" },
    ],
  },

  education: [
    {
      institution: "KIET Group Of Institutions",
      location: "Ghaziabad, India",
      degree: "Bachelor of Technology in Information Technology",
      period: "2024 - 2028",
      score: "8.8 / 10.00",
      scoreLabel: "CGPA",
      badge: "Current Undergraduate",
    },
    {
      institution: "PBRP Academy",
      location: "Muradganj, Auraiya, India",
      degree: "12th Standard CBSE (Senior Secondary)",
      period: "2024",
      score: "92.2%",
      scoreLabel: "Percentage",
      badge: "Distinction",
    },
    {
      institution: "PBRP Academy",
      location: "Muradganj, Auraiya, India",
      degree: "10th Standard CBSE (Secondary)",
      period: "2022",
      score: "97.4%",
      scoreLabel: "Percentage",
      badge: "School Merit Rank",
    },
  ] as EducationItem[],

  skillCategories: [
    {
      title: "Programming Languages",
      iconName: "Code2",
      skills: [
        { name: "Java", level: 90, description: "Object-Oriented Programming, Data Structures & Algorithms" },
        { name: "C", level: 85, description: "System level programming & memory management" },
        { name: "SQL", level: 88, description: "Relational queries, joins, and database design" },
        { name: "JavaScript / TypeScript", level: 92, description: "Modern ES6+, async architecture & frontend logic" },
      ],
    },
    {
      title: "Frontend Development",
      iconName: "Layout",
      skills: [
        { name: "React (Vite)", level: 93, description: "Component architecture, hooks, and state management" },
        { name: "Next.js", level: 88, description: "App Router, server components & performance optimization" },
        { name: "Responsive UI & Layout Structuring", level: 95, description: "Multi-device responsive design & CSS Grid/Flexbox" },
        { name: "Tailwind CSS", level: 92, description: "Utility-first rapid styling and design systems" },
      ],
    },
    {
      title: "Backend Development",
      iconName: "Server",
      skills: [
        { name: "Node.js", level: 88, description: "Asynchronous runtime & server architecture" },
        { name: "Express.js", level: 87, description: "RESTful APIs, middleware & routing endpoints" },
        { name: "REST API Integration", level: 92, description: "Third-party services, webhooks & dynamic data scraping" },
      ],
    },
    {
      title: "Databases & Management",
      iconName: "Database",
      skills: [
        { name: "Supabase", level: 89, description: "Real-time backend, authentication & PostgreSQL storage" },
        { name: "SQL & RDBMS", level: 88, description: "Schema structuring, indexing & data integrity" },
        { name: "Data Structures & Database Management", level: 90, description: "Efficient data modeling & querying" },
      ],
    },
    {
      title: "AWS Cloud Computing",
      iconName: "Cloud",
      skills: [
        { name: "AWS Cloud Architecture (CLF-C02)", level: 88, description: "Cloud native services & architectural best practices" },
        { name: "AWS CloudOps (SOA-C03)", level: 85, description: "Operational management, monitoring & infrastructure" },
        { name: "Cloud Deployment", level: 86, description: "Hosting scalable frontend and backend platforms" },
      ],
    },
    {
      title: "AI & Machine Learning",
      iconName: "Cpu",
      skills: [
        { name: "AWS AI Practitioner (AIF-C01)", level: 86, description: "Foundational AI/ML cloud patterns & generative concepts" },
        { name: "Smart Automation Analytics", level: 88, description: "Telemetry analysis and automated threshold triggers" },
      ],
    },
    {
      title: "Tools & Platforms",
      iconName: "Wrench",
      skills: [
        { name: "Glide", level: 92, description: "Rapid no-code/low-code deployment for emergency systems" },
        { name: "LeetCode / Codeforces / CodeChef", level: 90, description: "Active competitive programming & algorithmic contest solver" },
        { name: "Google Calendar & Tasks API", level: 87, description: "Automated schedule & reminder synchronizations" },
        { name: "Git & Version Control", level: 90, description: "Collaborative development & source management" },
      ],
    },
    {
      title: "Other Technologies",
      iconName: "Radio",
      skills: [
        { name: "IoT Smart Automation", level: 90, description: "Real-time hardware control, power monitoring & environmental sensing" },
        { name: "Dashboard Design & Analytics", level: 93, description: "Interactive widget layouts & real-time telemetry visualization" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "aim",
      title: "AIM — All in One Productivity Tool",
      subtitle: "Academic Internship Monitor & Unified Developer Workspace",
      category: "Full-Stack Web App",
      description:
        "AIM (Academic Internship Monitor Dashboard) is a unified student productivity workspace designed to help developers track their academic performance, internships, daily schedules, and habits in a single interface. Built with a React (Vite) frontend, Node.js (Express) backend, and Supabase database.",
      technologies: [
        "React (Vite)",
        "Node.js",
        "Express.js",
        "Supabase",
        "REST APIs",
        "Web Scraping",
        "Tailwind CSS",
      ],
      features: [
        "Dynamic customizable widget layouts tailored for student & developer workflows",
        "Real-time scraped internship feed aggregating live opportunities",
        "Automatic Google Calendar & Google Tasks integration for seamless scheduling",
        "Integrated Coding Contest Schedules tracking LeetCode, Codeforces, and CodeChef",
        "Dedicated budget limit tracker & financial monitoring widget",
        "Interactive daily habit builders with streak tracking and progress analytics",
      ],
      challenges:
        "Orchestrating real-time synchronization between scraped external feeds, multiple contest platform APIs, and custom Supabase data while ensuring sub-second UI responsiveness.",
      role: "Full-Stack Creator & Lead Developer",
      githubUrl: "https://github.com",
      liveUrl: "https://aim-dashboard-demo.vercel.app",
      highlight: "Unified workspace consolidating 6+ tools into 1 seamless dashboard",
      imageColor: "from-cyan-500/20 via-blue-500/10 to-indigo-500/20",
    },
    {
      id: "syncora",
      title: "Syncora — IoT Intelligent Smart Home Platform",
      subtitle: "1st Rank Winning Smart Automation & Real-Time Analytics Platform",
      category: "IoT & Web Dashboard",
      description:
        "Developed SYNCORA, a smart home automation system with real-time device control, power consumption monitoring, and environmental sensing. Implemented a web-based dashboard to provide energy insights, device analytics, and an intuitive user experience.",
      technologies: [
        "IoT Sensors",
        "Real-Time Analytics",
        "Web Dashboard",
        "REST APIs",
        "Telemetry Processing",
        "Responsive UI",
      ],
      features: [
        "Real-time remote switching and interactive control of connected smart devices",
        "Live power consumption tracking with granular energy usage analytics",
        "Environmental sensing monitoring ambient temperature, humidity, and air quality",
        "Interactive web dashboard providing actionable energy efficiency recommendations",
        "Presented at institute-level competition and won 1st Rank in Departmental Tech Event",
      ],
      challenges:
        "Processing continuous hardware telemetry streams and updating the web interface in real-time without UI jitter or latency build-up.",
      role: "Lead IoT & Web Dashboard Architect",
      githubUrl: "https://github.com",
      liveUrl: "https://syncora-smart-home.vercel.app",
      highlight: "Secured 1st Rank in Departmental Tech Competition",
      imageColor: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
    },
    {
      id: "helpcall",
      title: "HelpCall — Local Emergency Helpline Application",
      subtitle: "Instant Emergency Support & Rapid Helpline Deployment App",
      category: "Mobile & Web Application",
      description:
        "Designed an emergency support app offering instant access to local helpline numbers with a clean, user-friendly interface, built using Glide for rapid deployment and mission-critical accessibility.",
      technologies: ["Glide", "Rapid App Deployment", "Responsive UI", "Emergency Routing"],
      features: [
        "One-tap instant dial access to verified local emergency and medical helplines",
        "Clean, high-contrast user interface engineered for high-stress situations",
        "Zero-configuration rapid deployment architecture for immediate regional rollout",
        "Categorized support lines including medical, fire, police, and community assistance",
      ],
      challenges:
        "Designing an extremely streamlined UX where users can find and trigger critical emergency calls within seconds under stressful conditions.",
      role: "Lead Designer & Developer",
      githubUrl: "https://github.com",
      liveUrl: "https://helpcall-emergency.glideapp.io",
      highlight: "High-reliability emergency interface built for rapid deployment",
      imageColor: "from-rose-500/20 via-orange-500/10 to-amber-500/20",
    },
    {
      id: "amazon-clone",
      title: "Amazon Clone — Frontend Web Application",
      subtitle: "Responsive E-Commerce Storefront Layout & Cart Architecture",
      category: "Frontend Web App",
      description:
        "Developed a responsive Amazon clone with a user-friendly interface, featuring product listings, navigation, and cart pages. Demonstrated proficiency in frontend development, responsive design, and layout structuring.",
      technologies: ["React", "HTML5 & CSS3", "Responsive Design", "JavaScript", "Layout Structuring"],
      features: [
        "Comprehensive product listings grid with dynamic categories and pricing layout",
        "Responsive multi-tier navigation bar with category drawer and search interface",
        "Interactive shopping cart page with real-time subtotal calculation",
        "Pixel-perfect layout structuring adapting seamlessly across desktop, tablet, and mobile",
      ],
      challenges:
        "Recreating complex enterprise e-commerce layout structures and responsive breakpoints while keeping DOM rendering performant.",
      role: "Frontend Developer",
      githubUrl: "https://github.com",
      liveUrl: "https://amazon-clone-frontend.vercel.app",
      highlight: "Demonstrated advanced responsive layout structuring",
      imageColor: "from-amber-500/20 via-yellow-500/10 to-orange-500/20",
    },
  ] as ProjectItem[],

  experiences: [
    {
      role: "Technical Presenter & Innovation Competitor — Syncora Platform",
      organization: "KIET Group Of Institutions",
      type: "Project Presentation & Competition",
      period: "2024 - Present",
      highlights: [
        "Presented Syncora at an institute-level competition, demonstrating smart automation and real-time insights.",
        "Focused on responsive UI design, API usage, and practical problem-solving.",
        "Gained hands-on experience in frontend development, API integration, dashboard design, and technical presentation.",
        "Secured 1st Rank in the departmental level technical event by presenting Syncora - Smart Homes.",
      ],
    },
    {
      role: "Japanese Language Ambassador",
      organization: "KIET Group Of Institutions",
      type: "Leadership & Cultural Ambassador",
      period: "2024 - Present",
      highlights: [
        "Serving as the official Japanese Language Ambassador at KIET Group Of Institutions.",
        "Actively preparing for JLPT N5 (Japanese Language Proficiency Test Level N5).",
        "Facilitating cross-cultural communication and encouraging peer participation in foreign language learning.",
      ],
    },
  ] as ExperienceItem[],

  certifications: [
    {
      code: "CLF-C02",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      badgeColor: "from-amber-500 to-orange-500",
      description:
        "Validated foundational knowledge of AWS cloud architecture, global infrastructure, security best practices, and core cloud services.",
    },
    {
      code: "AIF-C01",
      title: "AWS Certified AI Practitioner",
      issuer: "Amazon Web Services (AWS)",
      badgeColor: "from-blue-500 to-cyan-500",
      description:
        "Certified competency in artificial intelligence, machine learning principles, generative AI technologies, and AWS AI service implementations.",
    },
    {
      code: "SOA-C03",
      title: "AWS Certified CloudOps Associate",
      issuer: "Amazon Web Services (AWS)",
      badgeColor: "from-purple-500 to-indigo-500",
      description:
        "Demonstrated technical expertise in deploying, managing, and operating scalable, highly available, and fault-tolerant systems on AWS.",
    },
  ] as CertificationItem[],

  achievements: [
    {
      title: "1st Rank — Departmental Level Tech Event",
      metric: "Rank #1",
      description: "Secured 1st rank in departmental level tech-event by presenting Syncora - Smart Homes platform.",
      iconName: "Trophy",
    },
    {
      title: "200+ Programming Problems Solved",
      metric: "200+ Solved",
      description: "Solved 200+ Data Structure & Algorithm questions on LeetCode and other platforms combined.",
      iconName: "Code",
    },
    {
      title: "Triple AWS Cloud & AI Certified",
      metric: "3x AWS Certs",
      description: "Earned AWS Cloud Practitioner (CLF-C02), AWS AI Practitioner (AIF-C01), and AWS CloudOps Associate (SOA-C03).",
      iconName: "Award",
    },
    {
      title: "8.8 / 10 Academic CGPA",
      metric: "8.8 CGPA",
      description: "Consistently high academic standing in Bachelor of Technology in Information Technology at KIET Group of Institutions.",
      iconName: "GraduationCap",
    },
  ] as AchievementItem[],

  leadership: [
    {
      title: "Japanese Language Ambassador",
      organization: "KIET Group Of Institutions",
      status: "Preparing for JLPT N5",
      description:
        "Selected as the Japanese Language Ambassador representing KIET Group of Institutions. Promoting linguistic proficiency, cross-cultural technical exchange, and actively working toward JLPT N5 mastery.",
      iconName: "Globe",
    },
    {
      title: "Lead Technical Presenter & Innovation Winner",
      organization: "KIET Group Of Institutions — Syncora Project",
      status: "1st Rank Winner",
      description:
        "Led the technical architecture presentation and live demonstration of the Syncora IoT Smart Home platform before institute judges, showcasing real-time hardware telemetry and web dashboard analytics.",
      iconName: "Sparkles",
    },
  ],
};
