const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
   'java',
  'GitHub',
]

function Skills() {
  return (
    <section id="skills" className="py-20 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-blue-400 mb-10">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-800 p-6 rounded-xl text-center hover:scale-105 transition"
            >
              {skill}
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Skills