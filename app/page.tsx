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
        <div className="flex items-center gap-4 md:gap-6">
          <a href="#products" className="hidden md:inline text-sm text-black/40 hover:text-black transition font-medium">Products</a>
          <a href="#about" className="hidden md:inline text-sm text-black/40 hover:text-black transition font-medium">About</a>
          <a href="https://paubuilds.com" target="_blank" className="text-sm text-white font-semibold px-4 py-2 rounded-full transition hover:opacity-90 whitespace-nowrap" style={{background: 'linear-gradient(135deg, #2563eb, #3b82f6, #06b6d4, #22d3ee)'}}>
            Founder&nbsp;→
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
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a href="#products" className="text-white font-semibold px-7 py-3.5 rounded-full transition hover:opacity-90 whitespace-nowrap" style={{background: 'linear-gradient(135deg, #2563eb, #3b82f6, #06b6d4, #22d3ee)', boxShadow: '0 8px 30px rgba(37,99,235,0.35)'}}>
            View&nbsp;Products&nbsp;→
          </a>
          <a href="https://x.com/builddock" target="_blank" className="font-semibold px-7 py-3.5 rounded-full transition border border-black/10 bg-white/50 hover:bg-white/80 text-black/60 hover:text-black whitespace-nowrap">
            Follow&nbsp;the&nbsp;journey
          </a>
        </div>
      </section>

      {/* What we do */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="rounded-2xl p-6 bg-white/60 backdrop-blur-sm border border-black/5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{background: 'rgba(37,99,235,0.1)'}}>
              <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="font-bold text-black mb-1">Ship Fast</h3>
            <p className="text-sm text-black/40">From idea to live product in days, not months. AI-powered development, one person.</p>
          </div>
          <div className="rounded-2xl p-6 bg-white/60 backdrop-blur-sm border border-black/5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{background: 'rgba(6,182,212,0.1)'}}>
              <svg className="w-5 h-5 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            </div>
            <h3 className="font-bold text-black mb-1">Real Problems</h3>
            <p className="text-sm text-black/40">Every product solves a problem that real people have. No solutions looking for problems.</p>
          </div>
          <div className="rounded-2xl p-6 bg-white/60 backdrop-blur-sm border border-black/5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{background: 'rgba(16,185,129,0.1)'}}>
              <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="font-bold text-black mb-1">Revenue First</h3>
            <p className="text-sm text-black/40">If it doesn&apos;t make money, it&apos;s a hobby. Every product is built to generate real revenue.</p>
          </div>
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
                <a href="https://x.com/builddock" target="_blank" className="text-sm text-white/60 hover:text-white transition">𝕏 Twitter</a>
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
