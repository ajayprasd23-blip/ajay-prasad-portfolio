

function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-gray-950 text-white">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          Get In Touch
        </h2>

        <p className="text-gray-400 text-center mb-12">
          Feel free to contact me for opportunities or collaboration.
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          <div>
            <h3 className="text-2xl font-semibold mb-6">
              Let's Connect
            </h3>

            <p className="text-gray-400 mb-4">
              I am looking for opportunities as a Python Web Developer.
            </p>

            <p className="mb-3">
              Email: ajayprasd23@gmail.com
            </p>

            <p className="mb-3">
              Location: Alappuzha, Kerala
            </p>

            <p className="mb-3">
              GitHub: ajayprasd23-blip
            </p>
          </div>

          <div>
            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="p-3 rounded bg-gray-800 border border-gray-700"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="p-3 rounded bg-gray-800 border border-gray-700"
              />

              <textarea
                placeholder="Your Message"
                rows="5"
                className="p-3 rounded bg-gray-800 border border-gray-700"
              />

              <button
                type="button"
                className="bg-blue-600 hover:bg-blue-700 p-3 rounded font-semibold"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
