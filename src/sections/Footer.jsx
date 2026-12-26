

function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-8 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-xl font-bold text-white mb-3">
          Ajay Prasad
        </h2>

        <p className="mb-4">
          Python Web Developer | React Developer
        </p>

        <div className="flex justify-center gap-6 mb-6">
          <a
            href="https://github.com/ajayprasd23-blip"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400"
          >
            GitHub
          </a>
          <a
             href="https://www.linkedin.com/in/ajay-prasad-s/"
             target="_blank"
             rel="noreferrer"
             className="hover:text-blue-400"
           >
             LinkedIn
            </a>

          <a
            href="mailto:ajayprasd23@gmail.com"
            className="hover:text-blue-400"
          >
            Email
          </a>
        </div>

        <p className="text-sm">
          © {new Date().getFullYear()} Ajay Prasad.
          All rights reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer
