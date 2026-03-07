export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Animated wave background — multiple layers */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Top wave — subtle */}
        <svg className="absolute top-0 w-full opacity-[0.06]" viewBox="0 0 1440 200" preserveAspectRatio="none" style={{height: '200px'}}>
          <path fill="url(#topwave)" d="M0,100L60,90C120,80,240,60,360,66.7C480,73,600,107,720,120C840,133,960,127,1080,113.3C1200,100,1320,80,1380,70L1440,60L1440,0L0,0Z">
            <animate attributeName="d" dur="15s" repeatCount="indefinite" values="M0,100L60,90C120,80,240,60,360,66.7C480,73,600,107,720,120C840,133,960,127,1080,113.3C1200,100,1320,80,1380,70L1440,60L1440,0L0,0Z;M0,60L60,70C120,80,240,100,360,113.3C480,127,600,133,720,120C840,107,960,73,1080,66.7C1200,60,1320,80,1380,90L1440,100L1440,0L0,0Z;M0,100L60,90C120,80,240,60,360,66.7C480,73,600,107,720,120C840,133,960,127,1080,113.3C1200,100,1320,80,1380,70L1440,60L1440,0L0,0Z" />
          </path>
          <defs><linearGradient id="topwave" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#06b6d4" /><stop offset="100%" stopColor="#3b82f6" /></linearGradient></defs>
        </svg>

        {/* Middle wave */}
        <svg className="absolute top-1/3 w-full opacity-[0.04]" viewBox="0 0 1440 100" preserveAspectRatio="none" style={{height: '150px'}}>
          <path fill="#0ea5e9" d="M0,50L80,45C160,40,320,30,480,35C640,40,800,60,960,65C1120,70,1280,60,1360,55L1440,50L1440,100L0,100Z">
            <animate attributeName="d" dur="10s" repeatCount="indefinite" values="M0,50L80,45C160,40,320,30,480,35C640,40,800,60,960,65C1120,70,1280,60,1360,55L1440,50L1440,100L0,100Z;M0,50L80,55C160,60,320,70,480,65C640,60,800,40,960,35C1120,30,1280,40,1360,45L1440,50L1440,100L0,100Z;M0,50L80,45C160,40,320,30,480,35C640,40,800,60,960,65C1120,70,1280,60,1360,55L1440,50L1440,100L0,100Z" />
          </path>
        </svg>

        {/* Bottom wave — stronger */}
        <svg className="absolute bottom-0 w-full opacity-[0.08]" viewBox="0 0 1440 320" preserveAspectRatio="none" style={{height: '250px'}}>
          <path fill="url(#btmwave)" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L0,320Z">
            <animate attributeName="d" dur="8s" repeatCount="indefinite" values="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L0,320Z;M0,192L48,208C96,224,192,256,288,261.3C384,267,480,245,576,224C672,203,768,181,864,181.3C960,181,1056,203,1152,213.3C1248,224,1344,224,1392,224L1440,224L1440,320L0,320Z;M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L0,320Z" />
          </path>
          <defs><linearGradient id="btmwave" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#0ea5e9" /><stop offset="50%" stopColor="#06b6d4" /><stop offset="100%" stopColor="#14b8a6" /></linearGradient></defs>
        </svg>

        {/* Second bottom wave */}
        <svg className="absolute bottom-0 w-full opacity-[0.05]" viewBox="0 0 1440 320" preserveAspectRatio="none" style={{height: '200px'}}>
          <path fill="#3b82f6" d="M0,256L48,245.3C96,235,192,213,288,208C384,203,480,213,576,229.3C672,245,768,267,864,272C960,277,1056,267,1152,245.3C1248,224,1344,192,1392,176L1440,160L1440,320L0,320Z">
            <animate attributeName="d" dur="11s" repeatCount="indefinite" values="M0,256L48,245.3C96,235,192,213,288,208C384,203,480,213,576,229.3C672,245,768,267,864,272C960,277,1056,267,1152,245.3C1248,224,1344,192,1392,176L1440,160L1440,320L0,320Z;M0,160L48,176C96,192,192,224,288,245.3C384,267,480,277,576,272C672,267,768,245,864,229.3C960,213,1056,203,1152,208C1248,213,1344,235,1392,245.3L1440,256L1440,320L0,320Z;M0,256L48,245.3C96,235,192,213,288,208C384,203,480,213,576,229.3C672,245,768,267,864,272C960,277,1056,267,1152,245.3C1248,224,1344,192,1392,176L1440,160L1440,320L0,320Z" />
          </path>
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
