const products = [
  {
    name: "Inversaly",
    desc: "Duolingo for investing. Learn stocks, ETFs, and crypto through gamified lessons.",
    tag: "App",
    status: "Building",
    color: "#6366F1",
    url: "#",
  },
  {
    name: "Ringix",
    desc: "AI phone agent for businesses. Never miss a call again.",
    tag: "SaaS",
    status: "Live",
    color: "#10B981",
    url: "https://ringix.online",
  },
  {
    name: "Konsoly",
    desc: "The operating system for property managers. Multi-vertical B2B platform.",
    tag: "SaaS",
    status: "Building",
    color: "#00D9A3",
    url: "#",
  },
  {
    name: "Routvo",
    desc: "BlaBlaCar for freight. Connect drivers with people who need stuff moved.",
    tag: "Marketplace",
    status: "Building",
    color: "#F59E0B",
    url: "#",
  },
  {
    name: "InvoiceFast",
    desc: "Invoicing for Spanish freelancers. Create a legal invoice in 30 seconds.",
    tag: "SaaS",
    status: "Building",
    color: "#3B82F6",
    url: "#",
  },
  {
    name: "SupaBrain",
    desc: "AI that finds companies wasting money on jobs AI can do, then pitches them.",
    tag: "AI Tool",
    status: "Building",
    color: "#8B5CF6",
    url: "#",
  },
  {
    name: "AgentIQ",
    desc: "Learn to build AI agents, then deploy them for real. Gamified.",
    tag: "App",
    status: "Building",
    color: "#A855F7",
    url: "#",
  },
  {
    name: "EngineIQ",
    desc: "Reusable engine for gamified learning apps. Build Duolingo-style apps fast.",
    tag: "Framework",
    status: "Open Source",
    color: "#EC4899",
    url: "#",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="font-semibold text-lg tracking-tight">BuildDock</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#products" className="text-sm text-white/50 hover:text-white transition-colors">Products</a>
            <a href="#about" className="text-sm text-white/50 hover:text-white transition-colors">About</a>
            <a href="https://paubuilds.com" target="_blank" className="text-sm text-white/50 hover:text-white transition-colors">Founder</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/60 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Shipping from Spain
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight animate-fade-in animate-fade-in-delay-1">
            Where products<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              ship.
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/40 max-w-2xl mx-auto animate-fade-in animate-fade-in-delay-2">
            A portfolio of software products — SaaS, apps, and tools — built and shipped by one person with AI.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4 animate-fade-in animate-fade-in-delay-3">
            <a href="#products" className="px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-white/90 transition-colors text-sm">
              View Products →
            </a>
            <a href="https://x.com/paubuilds" target="_blank" className="px-6 py-3 bg-white/5 border border-white/10 text-white font-medium rounded-lg hover:bg-white/10 transition-colors text-sm">
              Follow the journey
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-6 border-y border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: "8+", l: "Products" },
            { n: "1", l: "Person" },
            { n: "50K+", l: "Lines of code" },
            { n: "∞", l: "Ambition" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-3xl font-bold">{s.n}</div>
              <div className="text-sm text-white/40 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Products</h2>
          <p className="text-white/40 mb-12 max-w-xl">Every product solves a real problem. Built with AI, shipped fast, iterated based on real feedback.</p>

          <div className="grid md:grid-cols-2 gap-4">
            {products.map((p) => (
              <a
                key={p.name}
                href={p.url}
                className="group p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: p.color + "20", color: p.color }}
                    >
                      {p.name[0]}
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-white transition-colors">{p.name}</h3>
                      <span className="text-xs text-white/30">{p.tag}</span>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    p.status === "Live"
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : p.status === "Open Source"
                      ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                      : "bg-white/5 text-white/40 border border-white/10"
                  }`}>
                    {p.status}
                  </span>
                </div>
                <p className="text-sm text-white/40 leading-relaxed">{p.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">One person.<br />Multiple products.<br />Zero excuses.</h2>
            <p className="text-white/40 leading-relaxed mb-4">
              BuildDock is the studio behind everything I ship. Every product starts with a real problem,
              gets built with AI-assisted development, and ships as fast as possible.
            </p>
            <p className="text-white/40 leading-relaxed mb-4">
              I&apos;m Pau García — 20 years old, studying law in Barcelona, building software on the side.
              I believe the barrier to building has never been lower, and the only thing stopping most people is starting.
            </p>
            <p className="text-white/40 leading-relaxed">
              I document everything — the wins, the failures, the numbers. If you&apos;re building too, let&apos;s connect.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <a href="https://x.com/paubuilds" target="_blank" className="text-sm text-white/50 hover:text-white transition-colors">𝕏 Twitter</a>
              <span className="text-white/10">·</span>
              <a href="https://paubuilds.com" target="_blank" className="text-sm text-white/50 hover:text-white transition-colors">Portfolio</a>
              <span className="text-white/10">·</span>
              <a href="https://github.com/itsheroxx" target="_blank" className="text-sm text-white/50 hover:text-white transition-colors">GitHub</a>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 border border-white/5 flex items-center justify-center">
              <span className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                BD
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-sm text-white/20">© 2026 BuildDock</span>
          <span className="text-sm text-white/20">Built with obsession from Spain 🇪🇸</span>
        </div>
      </footer>
    </main>
  );
}
