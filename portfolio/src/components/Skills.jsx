const skillsData = [
  {
    category: 'Frontend',
    icon: (
      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
    color: 'from-blue-500/10 to-cyan-500/10 border-blue-500/20'
  },
  {
    category: 'Backend',
    icon: (
      <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    items: ['java', 'FastAPI', 'Node.js'],
    color: 'from-violet-500/10 to-purple-500/10 border-violet-500/20'
  },
  {
    category: 'Database',
    icon: (
      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4M4 7c0-2.21 3.58-4 8-4s8 1.79 8 4m0 5c0 2.21-3.58 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    items: ['PostgreSQL', 'SQL'],
    color: 'from-emerald-500/10 to-teal-500/10 border-emerald-500/20'
  },
  {
    category: 'AI / ML',
    icon: (
      <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    items: ['LangGraph', 'Groq LLM', 'NLP', 'Machine Learning'],
    color: 'from-amber-500/10 to-orange-500/10 border-amber-500/20'
  },
  {
    category: 'Tools',
    icon: (
      <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    items: ['GitHub', 'Git'],
    color: 'from-pink-500/10 to-rose-500/10 border-pink-500/20'
  }
]

function Skills() {
  return (
    <section id="skills" className="py-20 px-6 relative overflow-hidden bg-slate-950/20">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent inline-block mb-3">
            Skills & Expertise
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Structured view of my technical competencies and developer tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((group, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${group.color} bg-opacity-30 backdrop-blur-md border p-6 rounded-2xl hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 glow-card border-slate-800`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 bg-slate-900/90 rounded-lg border border-slate-800">
                  {group.icon}
                </div>
                <h3 className="text-lg font-bold text-white tracking-wide">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-950/60 text-slate-300 border border-slate-850 hover:border-slate-600 hover:text-white transition duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills