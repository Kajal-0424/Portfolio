const projects = [
  {
    title: 'Study Bridge',
    description:
      'An online learning platform connecting students and tutors.',
    github: 'https://github.com/Kajal-0424/StudyBridge',
  },

  {
    title: 'To-Do App',
    description:
      'Manage daily tasks with CRUD operations.',
    github: 'https://github.com/Kajal-0424/To-Do-List',
  },
]

function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-slate-800"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-slate-900
                p-5
                rounded-2xl
                shadow-lg
                hover:scale-105
                hover:-translate-y-2
                transition-all
                duration-300
                max-w-md
                mx-auto
                w-full
              "
            >

              <h3 className="text-xl font-bold mb-3 text-white">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-5 leading-7">
                {project.description}
              </p>

              <div className="flex justify-center gap-4 mt-4">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    border
                    border-blue-400
                    px-4
                    py-2
                    rounded-lg
                    hover:bg-blue-500
                    transition-all
                    duration-300
                  "
                >
                  GitHub
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Projects