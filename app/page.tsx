export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a1628]">
      {/* Animated wave background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute bottom-0 w-full opacity-10" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="url(#wave1)" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
            <animate attributeName="d" dur="10s" repeatCount="indefinite" values="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L0,320Z;M0,192L48,208C96,224,192,256,288,261.3C384,267,480,245,576,224C672,203,768,181,864,181.3C960,181,1056,203,1152,213.3C1248,224,1344,224,1392,224L1440,224L1440,320L0,320Z;M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L0,320Z" />
          </path>
          <defs>
            <linearGradient id="wave1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute bottom-0 w-full opacity-5" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="url(#wave2)" d="M0,256L48,245.3C96,235,192,213,288,208C384,203,480,213,576,229.3C672,245,768,267,864,272C960,277,1056,267,1152,245.3C1248,224,1344,192,1392,176L1440,160L1440,320L0,320Z">
            <animate attributeName="d" dur="8s" repeatCount="indefinite" values="M0,256L48,245.3C96,235,192,213,288,208C384,203,480,213,576,229.3C672,245,768,267,864,272C960,277,1056,267,1152,245.3C1248,224,1344,192,1392,176L1440,160L1440,320L0,320Z;M0,160L48,176C96,192,192,224,288,245.3C384,267,480,277,576,272C672,267,768,245,864,229.3C960,213,1056,203,1152,208C1248,213,1344,235,1392,245.3L1440,256L1440,320L0,320Z;M0,256L48,245.3C96,235,192,213,288,208C384,203,480,213,576,229.3C672,245,768,267,864,272C960,277,1056,267,1152,245.3C1248,224,1344,192,1392,176L1440,160L1440,320L0,320Z" />
          </path>
          <defs>
            <linearGradient id="wave2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a1628]/80 backdrop-blur-md border-b border-cyan-500/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="font-semibold text-lg tracking-tight text-white">BuildDock</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#products" className="text-sm text-cyan-200/40 hover:text-cyan-200 transition-colors">Products</a>
            <a href="#about" className="text-sm text-cyan-200/40 hover:text-cyan-200 transition-colors">About</a>
            <a href="https://paubuilds.com" target="_blank" className="text-sm text-cyan-200/40 hover:text-cyan-200 transition-colors">Founder</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-300/80 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Shipping from Spain
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight animate-fade-in animate-fade-in-delay-1 text-white">
            Where products<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400">
              ship.
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-cyan-100/30 max-w-2xl mx-auto animate-fade-in animate-fade-in-delay-2">
            A portfolio of software products — SaaS, apps, and tools — built and shipped by one person with AI.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4 animate-fade-in animate-fade-in-delay-3">
            <a href="#products" className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-lg hover:from-cyan-400 hover:to-blue-500 transition-all text-sm shadow-lg shadow-cyan-500/25">
              View Products →
            </a>
            <a href="https://x.com/paubuilds" target="_blank" className="px-6 py-3 bg-white/5 border border-cyan-500/20 text-cyan-100 font-medium rounded-lg hover:bg-cyan-500/10 transition-colors text-sm">
              Follow the journey
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-12 px-6 border-y border-cyan-500/10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: "8+", l: "Products" },
            { n: "1", l: "Person" },
            { n: "50K+", l: "Lines of code" },
            { n: "∞", l: "Ambition" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-3xl font-bold text-white">{s.n}</div>
              <div className="text-sm text-cyan-200/30 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products — Coming Soon */}
      <section id="products" className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Products</h2>
          <p className="text-cyan-200/30 mb-8 max-w-xl mx-auto">Something is cooking. Products will be revealed soon.</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-300/60">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Coming soon
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-20 px-6 border-t border-cyan-500/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">One person.<br />Multiple products.<br />Zero excuses.</h2>
            <p className="text-cyan-100/30 leading-relaxed mb-4">
              BuildDock is the studio behind everything I ship. Every product starts with a real problem,
              gets built with AI-assisted development, and ships as fast as possible.
            </p>
            <p className="text-cyan-100/30 leading-relaxed mb-4">
              I&apos;m Pau García — 20 years old, studying law in Barcelona, building software on the side.
              I believe the barrier to building has never been lower, and the only thing stopping most people is starting.
            </p>
            <p className="text-cyan-100/30 leading-relaxed">
              I document everything — the wins, the failures, the numbers. If you&apos;re building too, let&apos;s connect.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <a href="https://x.com/paubuilds" target="_blank" className="text-sm text-cyan-400/60 hover:text-cyan-300 transition-colors">𝕏 Twitter</a>
              <span className="text-cyan-500/20">·</span>
              <a href="https://paubuilds.com" target="_blank" className="text-sm text-cyan-400/60 hover:text-cyan-300 transition-colors">Portfolio</a>
              <span className="text-cyan-500/20">·</span>
              <a href="https://github.com/paubuilds" target="_blank" className="text-sm text-cyan-400/60 hover:text-cyan-300 transition-colors">GitHub</a>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-teal-500/20 border border-cyan-500/10 flex items-center justify-center shadow-2xl shadow-cyan-500/10">
              <span className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-blue-500">
                BD
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-6 border-t border-cyan-500/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-sm text-cyan-200/15">© 2026 BuildDock</span>
          <span className="text-sm text-cyan-200/15">Built with obsession from Spain 🇪🇸</span>
        </div>
      </footer>
    </main>
  );
}
