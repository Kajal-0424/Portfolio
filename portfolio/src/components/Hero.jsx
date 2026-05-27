function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-4"
    >
<img
  src="my pic.jpeg"
  alt="Kajal"
  className="w-42 h-50 rounded-full object-cover border-4 border-blue-400 mb-6 shadow-lg"
/>
      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm <span className="text-blue-400">Kajal Singh</span>
      </h1>

      <h2 className="text-2xl text-gray-300 mb-6">
        Computer Science and Engineering Student
      </h2>

      <p className="max-w-2xl text-gray-400 mb-8">
        I build modern and responsive web applications 
      </p>

      <div className="flex gap-4">

        <a
          href="#projects"
          className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="border border-blue-400 px-6 py-3 rounded-lg hover:bg-blue-500"
        >
          Contact Me
        
        </a>

      </div>

    </section>
  )
}

export default Hero