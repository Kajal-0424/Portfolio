function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden pt-16"
    >
      {/* Premium Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl animate-pulse-glow z-0" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 rounded-full bg-violet-600/10 blur-3xl animate-pulse-glow z-0" style={{ animationDelay: '-5s' }} />

      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto">
        <div className="relative mb-6 group">
          {/* Glowing border ring around avatar */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 opacity-75 blur-md group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
          <img
            src="my pic.jpeg"
            alt="Kajal"
            className="relative w-40 h-40 md:w-44 md:h-44 rounded-full object-cover border-4 border-slate-950 shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
          Hi, I'm <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">Kajal Singh</span>
        </h1>

        <h2 className="text-xl md:text-2xl font-semibold text-slate-200 mb-4 tracking-wide max-w-2xl">
          Computer Science and Engineering Student
          <div className="h-1 w-20 bg-blue-500 mx-auto my-3 rounded-full opacity-80" />
          <span className="text-blue-400 font-bold"> MERN Stack Developer </span>
        </h2>

        <p className="max-w-2xl text-slate-400 text-base md:text-lg mb-8 leading-relaxed">
          I build modern, responsive web applications and AI-powered intelligence systems that automate workflows and solve real-world problems.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-6 sm:px-0">
          <a
            href="#projects"
            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium px-8 py-3.5 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-0.5 text-center"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-slate-700 bg-slate-900/50 hover:bg-slate-900 hover:border-slate-500 text-slate-200 font-medium px-8 py-3.5 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 text-center"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero