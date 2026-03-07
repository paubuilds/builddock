export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Wave between hero and stats */}
      <div className="relative -mt-1 pointer-events-none">
        <svg className="w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" style={{height: '80px', display: 'block'}}>
          <path fill="url(#w1)" opacity="0.15" d="M0,60L48,55C96,50,192,40,288,43.3C384,47,480,63,576,70C672,77,768,73,864,63.3C960,53,1056,37,1152,33.3C1248,30,1344,40,1392,45L1440,50L1440,120L0,120Z">
            <animate attributeName="d" dur="8s" repeatCount="indefinite" values="M0,60L48,55C96,50,192,40,288,43.3C384,47,480,63,576,70C672,77,768,73,864,63.3C960,53,1056,37,1152,33.3C1248,30,1344,40,1392,45L1440,50L1440,120L0,120Z;M0,50L48,45C96,40,192,30,288,33.3C384,37,480,53,576,63.3C672,73,768,77,864,70C960,63,1056,47,1152,43.3C1248,40,1344,50,1392,55L1440,60L1440,120L0,120Z;M0,60L48,55C96,50,192,40,288,43.3C384,47,480,63,576,70C672,77,768,73,864,63.3C960,53,1056,37,1152,33.3C1248,30,1344,40,1392,45L1440,50L1440,120L0,120Z" />
          </path>
          <path fill="url(#w1)" opacity="0.08" d="M0,80L60,75C120,70,240,60,360,55C480,50,600,50,720,56.7C840,63,960,77,1080,80C1200,83,1320,77,1380,73.3L1440,70L1440,120L0,120Z">
            <animate attributeName="d" dur="12s" repeatCount="indefinite" values="M0,80L60,75C120,70,240,60,360,55C480,50,600,50,720,56.7C840,63,960,77,1080,80C1200,83,1320,77,1380,73.3L1440,70L1440,120L0,120Z;M0,70L60,73.3C120,77,240,83,360,80C480,77,600,63,720,56.7C840,50,960,50,1080,55C1200,60,1320,70,1380,75L1440,80L1440,120L0,120Z;M0,80L60,75C120,70,240,60,360,55C480,50,600,50,720,56.7C840,63,960,77,1080,80C1200,83,1320,77,1380,73.3L1440,70L1440,120L0,120Z" />
          </path>
          <defs><linearGradient id="w1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#06b6d4" /><stop offset="50%" stopColor="#0ea5e9" /><stop offset="100%" stopColor="#3b82f6" /></linearGradient></defs>
        </svg>
      </div>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="font-semibold text-lg tracking-tight text-gray-900">BuildDock</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#products" className="text-sm text-gray-400 hover:text-gray-900 transition-colors">Products</a>
            <a href="#about" className="text-sm text-gray-400 hover:text-gray-900 transition-colors">About</a>
            <a href="https://paubuilds.com" target="_blank" className="text-sm text-gray-400 hover:text-gray-900 transition-colors">Founder</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 border border-cyan-100 text-xs text-cyan-600 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
              Shipping from Spain
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight animate-fade-in animate-fade-in-delay-1 text-gray-900">
            Where products<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-500 to-teal-500">
              ship.
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto animate-fade-in animate-fade-in-delay-2">
            A portfolio of software products — SaaS, apps, and tools — built and shipped by one person with AI.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4 animate-fade-in animate-fade-in-delay-3">
            <a href="#products" className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-lg hover:from-cyan-400 hover:to-blue-500 transition-all text-sm shadow-lg shadow-cyan-500/20">
              View Products →
            </a>
            <a href="https://x.com/paubuilds" target="_blank" className="px-6 py-3 bg-gray-50 border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm">
              Follow the journey
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-12 px-6 border-y border-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: "8+", l: "Products" },
            { n: "1", l: "Person" },
            { n: "50K+", l: "Lines of code" },
            { n: "∞", l: "Ambition" },
          ].map((s) => (
            <div key={s.l} className="bg-gradient-to-b from-cyan-50/50 to-white rounded-xl border border-cyan-100/50 p-5">
              <div className="text-3xl font-bold text-gray-900">{s.n}</div>
              <div className="text-sm text-cyan-600/60 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products — Coming Soon */}
      <section id="products" className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Products</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">Something is cooking. Products will be revealed soon.</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-100 text-sm text-cyan-600">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            Coming soon
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-20 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">One person.<br />Multiple products.<br />Zero excuses.</h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              BuildDock is the studio behind everything I ship. Every product starts with a real problem,
              gets built with AI-assisted development, and ships as fast as possible.
            </p>
            <p className="text-gray-400 leading-relaxed mb-4">
              I&apos;m Pau García — 20 years old, studying law in Barcelona, building software on the side.
              I believe the barrier to building has never been lower, and the only thing stopping most people is starting.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I document everything — the wins, the failures, the numbers. If you&apos;re building too, let&apos;s connect.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <a href="https://x.com/paubuilds" target="_blank" className="text-sm text-cyan-600 hover:text-cyan-700 transition-colors">𝕏 Twitter</a>
              <span className="text-gray-200">·</span>
              <a href="https://paubuilds.com" target="_blank" className="text-sm text-cyan-600 hover:text-cyan-700 transition-colors">Portfolio</a>
              <span className="text-gray-200">·</span>
              <a href="https://github.com/paubuilds" target="_blank" className="text-sm text-cyan-600 hover:text-cyan-700 transition-colors">GitHub</a>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-cyan-500/30">
              <span className="text-6xl font-bold text-white">
                BD
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Wave before footer */}
      <div className="relative pointer-events-none">
        <svg className="w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" style={{height: '80px', display: 'block'}}>
          <path fill="url(#w2)" opacity="0.12" d="M0,40L80,50C160,60,320,80,480,83.3C640,87,800,73,960,63.3C1120,53,1280,47,1360,43.3L1440,40L1440,120L0,120Z">
            <animate attributeName="d" dur="9s" repeatCount="indefinite" values="M0,40L80,50C160,60,320,80,480,83.3C640,87,800,73,960,63.3C1120,53,1280,47,1360,43.3L1440,40L1440,120L0,120Z;M0,40L80,43.3C160,47,320,53,480,63.3C640,73,800,87,960,83.3C1120,80,1280,60,1360,50L1440,40L1440,120L0,120Z;M0,40L80,50C160,60,320,80,480,83.3C640,87,800,73,960,63.3C1120,53,1280,47,1360,43.3L1440,40L1440,120L0,120Z" />
          </path>
          <path fill="url(#w2)" opacity="0.06" d="M0,60L60,55C120,50,240,40,360,43.3C480,47,600,63,720,66.7C840,70,960,60,1080,53.3C1200,47,1320,43,1380,41.7L1440,40L1440,120L0,120Z" />
          <defs><linearGradient id="w2" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#0ea5e9" /><stop offset="100%" stopColor="#14b8a6" /></linearGradient></defs>
        </svg>
      </div>

      {/* Footer */}
      <footer className="relative py-8 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-sm text-gray-300">© 2026 BuildDock</span>
          <span className="text-sm text-gray-300">Built with obsession from Spain 🇪🇸</span>
        </div>
      </footer>
    </main>
  );
}
