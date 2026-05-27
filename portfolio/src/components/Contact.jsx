function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6"
    >

      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-blue-400 mb-8">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-6">
          Feel free to contact me for internships and collaborations.
        </p>

        <div className="flex flex-col gap-4 text-lg">

          <a
            href="mailto:2303031050231@paruluniversity.ac.in"
            className="hover:text-blue-400"
          >
            Email
          </a>

          <a
            href="https://github.com/Kajal-0424"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/kajal-singh-433260290/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400"
          >
            LinkedIn
          </a>

        </div>

      </div>

    </section>
  )
}

export default Contact