export default function Home() {
  return (
    <main className="min-h-screen bg-[#ecfdf5] relative overflow-hidden">

      {/* Green glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-200px] right-[-100px] w-[700px] h-[500px] rounded-full bg-emerald-400/15 blur-[120px]" />
        <div className="absolute bottom-[-100px] left-[-50px] w-[500px] h-[400px] rounded-full bg-emerald-500/10 blur-[100px]" />
        <div className="absolute top-[200px] left-[40%] w-[400px] h-[400px] rounded-full bg-cyan-400/10 blur-[100px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="BuildDock" className="w-9 h-9 object-contain" />
          <span className="font-bold text-lg text-black">BuildDock</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#products" className="text-sm text-black/40 hover:text-black transition font-medium">Products</a>
          <a href="#about" className="text-sm text-black/40 hover:text-black transition font-medium">About</a>
          <a href="https://paubuilds.com" target="_blank" className="text-sm text-white font-semibold px-4 py-2 rounded-full transition hover:opacity-90" style={{background: 'linear-gradient(135deg, #2563eb, #3b82f6, #06b6d4, #22d3ee)'}}>
            Founder →
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 text-white" style={{background: 'linear-gradient(135deg, #2563eb, #3b82f6, #06b6d4, #22d3ee)'}}>
          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          Shipping from the garage
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-black">
          Where products<br />
          <span className="bg-clip-text text-transparent" style={{backgroundImage: 'linear-gradient(135deg, #2563eb, #3b82f6, #06b6d4, #22d3ee)'}}>ship.</span>
        </h1>
        <p className="text-lg text-black/40 max-w-xl mx-auto mb-10">
          A portfolio of software products — SaaS, apps, and tools — built and shipped by one person with AI.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a href="#products" className="text-white font-semibold px-7 py-3.5 rounded-full transition hover:opacity-90" style={{background: 'linear-gradient(135deg, #2563eb, #3b82f6, #06b6d4, #22d3ee)', boxShadow: '0 8px 30px rgba(37,99,235,0.35)'}}>
            View Products →
          </a>
          <a href="https://twitter.com/paublds" target="_blank" className="font-semibold px-7 py-3.5 rounded-full transition border border-black/10 bg-white/50 hover:bg-white/80 text-black/60 hover:text-black">
            Follow the journey
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { n: "8+", l: "Products" },
            { n: "1", l: "Person" },
            { n: "50K+", l: "Lines of code" },
            { n: "∞", l: "Ambition" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl p-6 text-center text-white" style={{background: 'linear-gradient(135deg, #2563eb, #3b82f6, #06b6d4, #22d3ee)', boxShadow: '0 10px 30px rgba(37,99,235,0.2)'}}>
              <p className="text-3xl font-extrabold mb-1">{s.n}</p>
              <p className="text-sm text-white/60">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products — Coming Soon */}
      <section id="products" className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4 text-black">Products</h2>
          <p className="text-black/40 mb-6">Something is cooking. Products will be revealed soon.</p>
          <div className="inline-flex items-center gap-2 text-white px-4 py-2 rounded-full text-sm font-semibold" style={{background: 'linear-gradient(135deg, #2563eb, #3b82f6, #06b6d4, #22d3ee)'}}>
            <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse" />
            Coming soon
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="rounded-3xl p-8 md:p-12 text-white" style={{background: 'linear-gradient(135deg, #2563eb, #3b82f6, #06b6d4, #22d3ee)', boxShadow: '0 10px 30px rgba(37,99,235,0.2)'}}>
          <h2 className="text-3xl font-bold mb-6">One person. Multiple products. Zero excuses.</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4 text-white/70">
              <p>
                BuildDock is a one-person software company. No team. No investors. No office.
                Just one founder, a laptop, and a lot of caffeine.
              </p>
              <p>
                I&apos;m Pau García — 20 years old, studying law in Barcelona. While most people my age
                are figuring out what to do, I&apos;m already shipping products and learning what works by doing it.
              </p>
              <p>
                Every product at BuildDock starts the same way: a real problem that real people have.
                I build fast, ship fast, and iterate based on what users actually need — not what looks good
                on a pitch deck.
              </p>
              <p>
                I use AI as my development team. What used to take a team of 5 engineers months,
                I can ship in weeks. That&apos;s the unfair advantage of building in 2026.
              </p>
              <p>
                The mission is simple: build a portfolio of software products that solve real problems
                and generate revenue. No venture capital needed. No permission required.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">How I build</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {['React Native', 'Next.js', 'TypeScript', 'Python', 'Supabase', 'Stripe', 'AI/LLMs', 'Expo', 'Tailwind', 'Node.js', 'Vercel'].map(t => (
                  <span key={t} className="bg-white/15 text-white/80 px-3 py-1.5 rounded-full text-sm font-medium">{t}</span>
                ))}
              </div>
              <h3 className="font-bold mb-3">The philosophy</h3>
              <ul className="space-y-2 text-white/70 text-sm">
                <li>→ Ship first, polish later</li>
                <li>→ Revenue over vanity metrics</li>
                <li>→ One person can outship a team</li>
                <li>→ Build in public, learn in public</li>
                <li>→ If it doesn&apos;t make money, it&apos;s a hobby</li>
              </ul>
              <div className="flex items-center gap-4 mt-8">
                <a href="https://x.com/paublds" target="_blank" className="text-sm text-white/60 hover:text-white transition">𝕏 Twitter</a>
                <span className="text-white/20">·</span>
                <a href="https://paubuilds.com" target="_blank" className="text-sm text-white/60 hover:text-white transition">Meet the founder</a>
                <span className="text-white/20">·</span>
                <a href="https://github.com/paubuilds" target="_blank" className="text-sm text-white/60 hover:text-white transition">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-black/5 py-8 text-center text-sm text-black/30">
        <p>© 2026 BuildDock. Building from Spain 🇪🇸</p>
      </footer>
    </main>
  );
}
