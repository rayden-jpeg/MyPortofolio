function Hero({ profile }) {
  return (
    <section id="home" className="pt-24 pb-16 bg-linear-to-br from-blue-50 to-indigo-100 min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
              Hi, I'm {profile.name}
            </h1>
            <h2 className="text-2xl md:text-3xl text-blue-600 font-semibold mb-6">
              {profile.title}
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-xl">
              {profile.tagline}
            </p>
            
            {/* Buttons */}
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300"
              >
                View GitHub
              </a>
              <button
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Contact Me
              </button>
            </div>
          </div>
          
          {/* Avatar */}
          <div className="flex-1 flex justify-center">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-2xl border-8 border-white"
            />
          </div>
          
        </div>
      </div>
    </section>
  );
}

export default Hero;