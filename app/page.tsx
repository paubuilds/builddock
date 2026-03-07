export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0b1d3a] via-[#0c2448] to-[#071228] relative overflow-hidden">

      {/* Underwater light rays */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-[10%] w-[200px] h-[120vh] bg-gradient-to-b from-cyan-400/[0.04] to-transparent rotate-[15deg] origin-top" style={{animation: 'shimmer 6s ease-in-out infinite'}} />
        <div className="absolute top-0 left-[30%] w-[150px] h-[100vh] bg-gradient-to-b from-sky-400/[0.03] to-transparent rotate-[8deg] origin-top" style={{animation: 'shimmer 8s ease-in-out infinite 1s'}} />
        <div className="absolute top-0 left-[55%] w-[180px] h-[110vh] bg-gradient-to-b from-blue-400/[0.04] to-transparent rotate-[-10deg] origin-top" style={{animation: 'shimmer 7s ease-in-out infinite 2s'}} />
        <div className="absolute top-0 left-[75%] w-[120px] h-[90vh] bg-gradient-to-b from-teal-400/[0.03] to-transparent rotate-[-5deg] origin-top" style={{animation: 'shimmer 9s ease-in-out infinite 0.5s'}} />
        <div className="absolute top-0 left-[90%] w-[160px] h-[105vh] bg-gradient-to-b from-cyan-300/[0.03] to-transparent rotate-[12deg] origin-top" style={{animation: 'shimmer 7.5s ease-in-out infinite 3s'}} />
      </div>

      {/* Bubbles */}
      <div className="bubble" style={{left: '5%', width: '8px', height: '8px', animationDuration: '12s', animationDelay: '0s'}} />
      <div className="bubble" style={{left: '15%', width: '5px', height: '5px', animationDuration: '15s', animationDelay: '2s'}} />
      <div className="bubble" style={{left: '25%', width: '12px', height: '12px', animationDuration: '18s', animationDelay: '1s'}} />
      <div className="bubble" style={{left: '35%', width: '6px', height: '6px', animationDuration: '14s', animationDelay: '4s'}} />
      <div className="bubble" style={{left: '45%', width: '10px', height: '10px', animationDuration: '16s', animationDelay: '3s'}} />
      <div className="bubble" style={{left: '55%', width: '4px', height: '4px', animationDuration: '20s', animationDelay: '5s'}} />
      <div className="bubble" style={{left: '65%', width: '14px', height: '14px', animationDuration: '22s', animationDelay: '0.5s'}} />
      <div className="bubble" style={{left: '72%', width: '7px', height: '7px', animationDuration: '13s', animationDelay: '6s'}} />
      <div className="bubble" style={{left: '82%', width: '9px', height: '9px', animationDuration: '17s', animationDelay: '2.5s'}} />
      <div className="bubble" style={{left: '92%', width: '6px', height: '6px', animationDuration: '19s', animationDelay: '7s'}} />
      <div className="bubble" style={{left: '10%', width: '3px', height: '3px', animationDuration: '25s', animationDelay: '8s'}} />
      <div className="bubble" style={{left: '50%', width: '11px', height: '11px', animationDuration: '21s', animationDelay: '1.5s'}} />
      <div className="bubble" style={{left: '80%', width: '5px', height: '5px', animationDuration: '16s', animationDelay: '9s'}} />
      <div className="bubble" style={{left: '40%', width: '8px', height: '8px', animationDuration: '23s', animationDelay: '4.5s'}} />
      <div className="bubble" style={{left: '60%', width: '15px', height: '15px', animationDuration: '24s', animationDelay: '0.2s'}} />

      {/* Seaweed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 pointer-events-none overflow-hidden" style={{height: '120px'}}>
        <svg className="absolute bottom-0 w-full opacity-20" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path fill="#065f46" d="M0,120 L0,80 Q30,40 60,80 Q90,120 120,80 Q150,40 180,80 Q210,120 240,80 Q270,40 300,70 L300,120Z" style={{animation: 'sway 4s ease-in-out infinite'}}>
          </path>
          <path fill="#047857" d="M200,120 L200,60 Q230,20 260,60 Q290,100 320,60 Q350,20 380,60 Q410,100 440,70 L440,120Z" style={{animation: 'sway 5s ease-in-out infinite 0.5s'}}>
          </path>
          <path fill="#065f46" d="M400,120 L400,70 Q430,30 460,70 Q490,110 520,70 Q550,30 580,70 L580,120Z" style={{animation: 'sway 3.5s ease-in-out infinite 1s'}}>
          </path>
          <path fill="#047857" d="M550,120 L550,50 Q580,10 610,50 Q640,90 670,50 Q700,10 730,50 Q760,90 790,60 L790,120Z" style={{animation: 'sway 4.5s ease-in-out infinite 0.3s'}}>
          </path>
          <path fill="#065f46" d="M750,120 L750,65 Q780,25 810,65 Q840,105 870,65 Q900,25 930,65 L930,120Z" style={{animation: 'sway 5.5s ease-in-out infinite 0.8s'}}>
          </path>
          <path fill="#047857" d="M900,120 L900,55 Q930,15 960,55 Q990,95 1020,55 Q1050,15 1080,55 Q1110,95 1140,60 L1140,120Z" style={{animation: 'sway 4s ease-in-out infinite 1.2s'}}>
          </path>
          <path fill="#065f46" d="M1100,120 L1100,70 Q1130,30 1160,70 Q1190,110 1220,70 Q1250,30 1280,70 Q1310,110 1340,75 L1340,120Z" style={{animation: 'sway 3.8s ease-in-out infinite 0.6s'}}>
          </path>
          <path fill="#047857" d="M1300,120 L1300,60 Q1330,20 1360,60 Q1390,100 1420,60 L1440,50 L1440,120Z" style={{animation: 'sway 4.2s ease-in-out infinite 1.5s'}}>
          </path>
        </svg>
        {/* Sandy bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#1a3a2a]/30 to-transparent" />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0b1d3a]/70 backdrop-blur-md border-b border-cyan-500/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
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
      <section className="relative pt-32 pb-20 px-6 z-10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-xs text-cyan-300 mb-8 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Shipping from the deep
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight animate-fade-in animate-fade-in-delay-1">
            Where products<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-teal-300">
              ship.
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-sky-200/30 max-w-2xl mx-auto animate-fade-in animate-fade-in-delay-2">
            A portfolio of software products — SaaS, apps, and tools — built and shipped by one person with AI.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4 animate-fade-in animate-fade-in-delay-3">
            <a href="#products" className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-medium rounded-lg hover:from-cyan-300 hover:to-blue-400 transition-all text-sm shadow-lg shadow-cyan-500/30">
              View Products →
            </a>
            <a href="https://x.com/paubuilds" target="_blank" className="px-6 py-3 bg-white/5 border border-cyan-400/20 text-cyan-100 font-medium rounded-lg hover:bg-cyan-500/10 transition-colors text-sm backdrop-blur-sm">
              Follow the journey
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-12 px-6 z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { n: "8+", l: "Products" },
            { n: "1", l: "Person" },
            { n: "50K+", l: "Lines of code" },
            { n: "∞", l: "Ambition" },
          ].map((s) => (
            <div key={s.l} className="bg-white/[0.03] backdrop-blur-sm rounded-xl border border-cyan-400/10 p-5 text-center">
              <div className="text-3xl font-bold text-white">{s.n}</div>
              <div className="text-sm text-cyan-300/40 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products — Coming Soon */}
      <section id="products" className="relative py-20 px-6 z-10">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Products</h2>
          <p className="text-sky-200/30 mb-8 max-w-xl mx-auto">Something is brewing in the deep. Products will surface soon.</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-sm text-cyan-300/70 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Coming soon
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-20 px-6 z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">One person.<br />Multiple products.<br />Zero excuses.</h2>
            <p className="text-sky-200/30 leading-relaxed mb-4">
              BuildDock is the studio behind everything I ship. Every product starts with a real problem,
              gets built with AI-assisted development, and ships as fast as possible.
            </p>
            <p className="text-sky-200/30 leading-relaxed mb-4">
              I&apos;m Pau García — 20 years old, studying law in Barcelona, building software on the side.
              I believe the barrier to building has never been lower, and the only thing stopping most people is starting.
            </p>
            <p className="text-sky-200/30 leading-relaxed">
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
            <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-teal-400/20 border border-cyan-400/15 flex items-center justify-center backdrop-blur-sm shadow-2xl shadow-cyan-500/10">
              <span className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-cyan-300 to-blue-400">
                BD
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-6 border-t border-cyan-500/10 z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-sm text-cyan-200/15">© 2026 BuildDock</span>
          <span className="text-sm text-cyan-200/15">Built from the deep 🌊</span>
        </div>
      </footer>
    </main>
  );
}
