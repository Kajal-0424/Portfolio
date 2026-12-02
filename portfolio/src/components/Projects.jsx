const createProjectImage = (title, accent, accentTwo, theme = 'generic') => {
  const normalizedTitle = title.toLowerCase()
  let artwork = ''

  if (normalizedTitle.includes('study')) {
    artwork = `
      <rect x="132" y="140" width="226" height="208" rx="24" fill="rgba(15,23,42,0.84)" />
      <rect x="164" y="170" width="162" height="120" rx="16" fill="#f8fafc" />
      <rect x="182" y="190" width="126" height="10" rx="5" fill="#94a3b8" />
      <rect x="182" y="214" width="94" height="10" rx="5" fill="#cbd5e1" />
      <rect x="182" y="238" width="106" height="10" rx="5" fill="#64748b" />
      <path d="M468 184h122" stroke="#f8fafc" stroke-width="16" stroke-linecap="round" />
      <path d="M468 220h88" stroke="#e2e8f0" stroke-width="12" stroke-linecap="round" />
      <path d="M522 172v112" stroke="#f8fafc" stroke-width="12" stroke-linecap="round" />
      <path d="M468 278c26-60 78-96 132-96" stroke="rgba(255,255,255,0.72)" stroke-width="14" fill="none" stroke-linecap="round" />
    `
  } else if (normalizedTitle.includes('todo') || normalizedTitle.includes('to-do')) {
    artwork = `
      <rect x="132" y="148" width="232" height="180" rx="24" fill="rgba(15,23,42,0.86)" />
      <rect x="164" y="176" width="166" height="20" rx="10" fill="#f8fafc" />
      <rect x="164" y="208" width="132" height="12" rx="6" fill="#cbd5e1" />
      <rect x="164" y="232" width="148" height="12" rx="6" fill="#94a3b8" />
      <circle cx="546" cy="220" r="92" fill="rgba(255,255,255,0.2)" />
      <path d="M512 220l26 26 58-70" stroke="#f8fafc" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    `
  } else if (normalizedTitle.includes('emotion') || normalizedTitle.includes('guard') || normalizedTitle.includes('soul')) {
    artwork = `
      <circle cx="248" cy="232" r="92" fill="rgba(255,255,255,0.18)" />
      <path d="M248 154c32 0 58 24 58 58 0 32-26 58-58 58-32 0-58-26-58-58 0-32 26-58 58-58z" stroke="#f8fafc" stroke-width="16" fill="none" />
      <path d="M220 220h56" stroke="#f8fafc" stroke-width="14" stroke-linecap="round" />
      <path d="M226 250c10 14 32 14 42 0" stroke="#e2e8f0" stroke-width="10" stroke-linecap="round" />
      <path d="M500 182l78 78-78 78" stroke="#f8fafc" stroke-width="16" stroke-linecap="round" />
      <path d="M546 182h48v156h-48" stroke="#e2e8f0" stroke-width="14" stroke-linecap="round" />
    `
  } else if (normalizedTitle.includes('gallery') || normalizedTitle.includes('image')) {
    artwork = `
      <rect x="134" y="148" width="214" height="154" rx="24" fill="rgba(15,23,42,0.84)" />
      <rect x="160" y="176" width="162" height="98" rx="16" fill="#f8fafc" />
      <rect x="178" y="196" width="54" height="54" rx="10" fill="#38bdf8" />
      <rect x="242" y="196" width="72" height="14" rx="7" fill="#94a3b8" />
      <rect x="242" y="220" width="94" height="10" rx="5" fill="#cbd5e1" />
      <rect x="242" y="240" width="84" height="10" rx="5" fill="#64748b" />
      <circle cx="568" cy="220" r="92" fill="rgba(255,255,255,0.2)" />
      <path d="M522 220l28 28 58-72" stroke="#f8fafc" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    `
  } else if (normalizedTitle.includes('pharma') || normalizedTitle.includes('complaint') || normalizedTitle.includes('pharmaceutical')) {
    artwork = `
      <rect x="132" y="140" width="226" height="208" rx="24" fill="rgba(15,23,42,0.84)" />
      <path d="M215 200h60v60h-60z" fill="rgba(255,255,255,0.08)" />
      <path d="M235 210h20v40h-20zM225 220h40v20h-40z" fill="#38bdf8" />
      <circle cx="245" cy="230" r="45" stroke="#38bdf8" stroke-width="6" fill="none" stroke-dasharray="8 4" />
      <path d="M468 184h122" stroke="#f8fafc" stroke-width="16" stroke-linecap="round" />
      <path d="M468 224h88" stroke="#38bdf8" stroke-width="12" stroke-linecap="round" />
      <path d="M468 264h102" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round" />
      <path d="M570 280l10-10 10 10-10 10z" fill="#fbbf24" />
      <path d="M540 304l6-6 6 6-6 6z" fill="#fbbf24" />
    `
  } else {
    artwork = `
      <rect x="154" y="154" width="186" height="136" rx="24" fill="rgba(15,23,42,0.82)" />
      <rect x="188" y="188" width="118" height="78" rx="16" fill="#f8fafc" />
      <circle cx="548" cy="224" r="92" fill="rgba(255,255,255,0.2)" />
      <path d="M504 224h88" stroke="#f8fafc" stroke-width="14" stroke-linecap="round" />
      <path d="M548 180v88" stroke="#e2e8f0" stroke-width="12" stroke-linecap="round" />
    `
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${accent}" />
          <stop offset="100%" stop-color="${accentTwo}" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)" rx="32" />
      <circle cx="644" cy="150" r="132" fill="rgba(255,255,255,0.16)" />
      ${artwork}
      <text x="400" y="430" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="36" font-weight="700" fill="#f8fafc">${title}</text>
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

const projects = [
  {
    title: 'AI-Powered Pharmaceutical Complaint Management System',
    description:
      'AI-powered full-stack platform for pharmaceutical quality teams to analyze customer complaints, automate workflows, and improve compliance processes.',
    github: 'https://github.com/Kajal-0424/AIVOA-AI-Customer-Complaint-System',
    demo: 'https://aivoa-complain-ai.vercel.app/',
    image: createProjectImage('AI Pharma Complaint System', '#0284c7', '#3b82f6', 'medical'),
    category: 'Full-Stack + AI Project',
    techStack: ['React.js', 'Redux', 'FastAPI', 'LangGraph', 'Groq LLM', 'PostgreSQL', 'REST API'],
    features: [
      'AI complaint analysis and classification',
      'Automated risk assessment',
      'AI Copilot for root cause analysis',
      'CAPA recommendation generation',
      'Complaint tracking dashboard',
      'AI workflow automation'
    ],
  },
  {
    title: 'Soul Care AI',
    description:
      'An AI-powered depression risk assessment system that analyzes user text entries and speech transcripts using NLP and machine learning techniques to identify emotional health risk levels.',
    github: 'https://github.com/Kajal-0424/EmotionGuard-AI',
    demo: 'https://soul-care-one.vercel.app/',
    image: createProjectImage('Soul Care AI', '#0f766e', '#6366f1', 'ai'),
    category: 'AI / Machine Learning Project',
    techStack: ['Python', 'Django', 'Machine Learning', 'NLP',],
    features: ['Text-based emotion analysis', 'Depression risk prediction', 'NLP based sentiment analysis', 'Risk classification (Low, Medium, High)'],
  },
  {
    title: 'AI-Powered Image Gallery',
    description:
      'A modern AI-enhanced image gallery application with smart search, automatic image understanding, and intelligent user interaction features.',
    github: 'https://github.com/Kajal-0424/AI-Image-Gallery',
    image: createProjectImage('AI Gallery', '#ea580c', '#f59e0b', 'generic'),
    category: 'Frontend + AI Project',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    features: ['AI image description generation', 'AI caption generator', 'Smart natural language image search',  'Responsive UI'],
  },
  {
    title: 'Study Bridge',
    description:
      'An online learning platform connecting students and tutors.',
    github: 'https://github.com/Kajal-0424/StudyBridge',
    image: createProjectImage('Study Bridge', '#2563eb', '#38bdf8', 'study'),
    category: 'Education Platform',
    techStack: ['React', 'Tailwind CSS', ],
    features: ['Student-tutor matching', 'Interactive learning experience'],
  },
  {
    title: 'To-Do App',
    description:
      'Manage daily tasks with CRUD operations.',
    github: 'https://github.com/Kajal-0424/To-Do-List',
    image: createProjectImage('To-Do App', '#7c3aed', '#ec4899', 'productivity'),
    category: 'Productivity App',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    features: ['Task creation', 'Editing and deletion', 'Local storage support'],
  },
]

function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-slate-950/40 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent inline-block mb-3">
            Featured Projects
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Showcasing engineered applications with a focus on web design, systems integration, and intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-slate-900/40
                backdrop-blur-sm
                border
                border-slate-800
                p-5
                rounded-2xl
                transition-all
                duration-300
                hover:scale-[1.03]
                hover:-translate-y-1
                glow-card
                flex
                flex-col
                justify-between
                h-full
              "
            >
              <div>
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-44 w-full object-cover rounded-xl mb-4 border border-slate-850 shadow-md"
                />

                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-blue-400">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold mb-2.5 text-white tracking-wide leading-snug">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-950/80 text-slate-300 border border-slate-850"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="text-xs text-slate-300 space-y-2 mb-6">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="text-blue-400 font-bold mt-0.5">•</span>
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-850/80 mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex-1
                    border
                    border-slate-700
                    bg-slate-900/40
                    hover:bg-slate-900
                    text-slate-300
                    hover:text-white
                    font-semibold
                    text-xs
                    px-3
                    py-2.5
                    rounded-xl
                    text-center
                    transition-all
                    duration-200
                  "
                >
                  View GitHub
                </a>

                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex-1
                      bg-gradient-to-r
                      from-blue-500
                      to-indigo-600
                      hover:from-blue-600
                      hover:to-indigo-700
                      text-white
                      font-semibold
                      text-xs
                      px-3
                      py-2.5
                      rounded-xl
                      text-center
                      shadow-md
                      shadow-blue-500/10
                      hover:shadow-blue-500/20
                      transition-all
                      duration-200
                    "
                  >
                    Live Demo
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects