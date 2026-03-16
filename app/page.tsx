import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      
      {/* Swiss Grid Overlay (subtle design reference) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.015]">
        <div className="h-full w-full" style={{
          backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }} />
      </div>

      {/* Nav - Minimal Swiss */}
      <nav className="relative border-b border-black/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-black flex items-center justify-center transform transition-transform hover:scale-105">
              <span className="text-white font-black text-lg">B</span>
            </div>
            <span className="font-black text-xl tracking-tight text-black uppercase">BuildDock</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#work" className="text-sm font-medium text-black/40 hover:text-black transition uppercase tracking-wider">Work</a>
            <a href="#about" className="text-sm font-medium text-black/40 hover:text-black transition uppercase tracking-wider">About</a>
            <a href="https://paubuilds.com" target="_blank" 
               className="text-sm font-bold text-white bg-black px-6 py-2.5 hover:bg-black/80 transition uppercase tracking-wider">
              Founder
            </a>
          </div>
        </div>
      </nav>

      {/* Hero - Japanese Asymmetry */}
      <section className="relative max-w-7xl mx-auto px-8 pt-32 pb-24">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-8 space-y-8">
            <Badge variant="outline" className="border-black px-4 py-2 hover:bg-black hover:text-white transition-colors">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-600 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest">Building in Public</span>
              </div>
            </Badge>
            
            <h1 className="text-7xl md:text-8xl font-black tracking-tighter leading-none text-black">
              Software<br />
              Studio
            </h1>
            
            <Separator className="w-24 h-1 bg-red-600" />
            
            <p className="text-xl text-black/60 max-w-xl leading-relaxed">
              A portfolio of software products — built and shipped by one person. 
              SaaS applications, mobile apps, and web tools solving real problems.
            </p>
            
            <div className="flex items-center gap-4">
              <a href="#work" 
                 className="bg-black text-white px-8 py-4 font-bold hover:bg-black/80 transition uppercase tracking-wider text-sm inline-flex items-center gap-2">
                View Products
                <span className="text-white/60">→</span>
              </a>
              <a href="https://x.com/builddock" target="_blank"
                 className="border-2 border-black text-black px-8 py-4 font-bold hover:bg-black hover:text-white transition uppercase tracking-wider text-sm">
                Follow Journey
              </a>
            </div>
          </div>
          
          <div className="md:col-span-4 flex items-end justify-end">
            <div className="space-y-6">
              {[
                { value: "10+", label: "Products Shipped", accent: true },
                { value: "1", label: "Person Team", accent: false },
                { value: "2026", label: "Founded", accent: true }
              ].map((stat, i) => (
                <div key={i} className={`border-l-4 ${stat.accent ? 'border-red-600' : 'border-black'} pl-6 transform transition-transform hover:translate-x-1`}>
                  <div className="text-5xl font-black text-black">{stat.value}</div>
                  <div className="text-sm text-black/40 uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principles - Swiss Grid with Cards */}
      <section className="relative bg-stone-50 py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-16">
            <h2 className="text-sm font-black uppercase tracking-widest text-black/40 mb-4">Operating Principles</h2>
            <Separator className="w-16 h-1 bg-black" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-px bg-black">
            {[
              {
                title: "Ship Fast",
                description: "From idea to live product in days, not months. One person with AI can outship teams.",
                icon: "□"
              },
              {
                title: "Real Problems",
                description: "Every product solves a problem that real people have. No solutions looking for problems.",
                icon: "■",
                accent: true
              },
              {
                title: "Revenue First",
                description: "If it doesn&apos;t make money, it's a hobby. Every product is built to generate real revenue.",
                icon: "□"
              }
            ].map((principle, i) => (
              <Card key={i} className="bg-white border-0 rounded-none shadow-none hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className={`w-12 h-12 ${principle.accent ? 'bg-red-600' : 'bg-black'} flex items-center justify-center mb-4`}>
                    <span className="text-white text-2xl font-black">{principle.icon}</span>
                  </div>
                  <CardTitle className="text-2xl font-black uppercase tracking-tight">{principle.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-black/60 leading-relaxed">
                    {principle.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Work - Products Grid */}
      <section id="work" className="relative py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">Selected Work</h2>
            <Separator className="w-24 h-1 bg-red-600" />
          </div>
          
          <Card className="text-center py-24 border-2 border-black/10 rounded-none shadow-none">
            <CardContent className="pt-6">
              <div className="w-20 h-20 mx-auto mb-8 bg-black/5 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-black/20" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Coming Soon</h3>
              <p className="text-black/40 max-w-md mx-auto mb-8">
                Products will be revealed when they&apos;re ready. No vaporware, no empty promises.
              </p>
              <Badge variant="outline" className="border-red-600 text-red-600">
                <div className="flex items-center gap-2 px-2 py-1">
                  <div className="w-2 h-2 bg-red-600 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest">In Development</span>
                </div>
              </Badge>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About - Split Layout */}
      <section id="about" className="relative bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <div className="mb-8">
                <Separator className="w-16 h-1 bg-red-600 mb-4" />
                <h2 className="text-4xl font-black uppercase tracking-tight">
                  One Person.<br />
                  Multiple Products.<br />
                  Zero Excuses.
                </h2>
              </div>
              
              <div className="space-y-6 text-white/60 leading-relaxed">
                <p>
                  BuildDock is a one-person software company. No team. No investors. No office.
                  Just one founder, a laptop, and execution focus.
                </p>
                <p>
                  I&apos;m Pau García — 20 years old, studying law in Barcelona. While most people my age
                  are figuring out what to do, I&apos;m already shipping products and learning by doing.
                </p>
                <p>
                  I use AI as my development team. What used to take 5 engineers months,
                  I can ship in weeks. That&apos;s the advantage of building in 2026.
                </p>
                <p>
                  The mission is simple: build software products that solve real problems
                  and generate revenue. No permission required.
                </p>
              </div>
            </div>
            
            <div className="space-y-12">
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-white/40 mb-6">Tech Stack</h3>
                <div className="grid grid-cols-3 gap-3">
                  {['React Native', 'Next.js', 'TypeScript', 'Python', 'Supabase', 'Stripe', 
                    'AI/LLMs', 'Expo', 'Tailwind', 'Node.js', 'Vercel', 'PostgreSQL'].map(tech => (
                    <Badge key={tech} variant="outline" className="border-white/20 text-white/80 hover:bg-white hover:text-black transition-colors justify-center py-2">
                      <span className="text-xs font-bold uppercase tracking-wider">{tech}</span>
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-white/40 mb-6">Philosophy</h3>
                <div className="space-y-3 text-sm">
                  {[
                    'Ship first, polish later',
                    'Revenue over vanity metrics', 
                    'One person can outship a team',
                    'Build in public, learn in public',
                    'If it doesn\'t make money, it\'s a hobby',
                    'Speed is a competitive advantage'
                  ].map((principle, i) => (
                    <div key={i} className="flex items-start gap-3 group">
                      <div className="w-1 h-1 bg-red-600 mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
                      <span className="text-white/80 group-hover:text-white transition-colors">{principle}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-white/40 mb-6">Connect</h3>
                <div className="flex items-center gap-6">
                  {[
                    { label: 'Twitter/X', url: 'https://x.com/builddock' },
                    { label: 'Founder', url: 'https://paubuilds.com' },
                    { label: 'GitHub', url: 'https://github.com/paubuilds' }
                  ].map((link, i) => (
                    <span key={i} className="flex items-center gap-4">
                      {i > 0 && <span className="text-white/20">·</span>}
                      <a href={link.url} target="_blank"
                         className="text-sm font-bold border-b border-white/40 hover:border-white transition uppercase tracking-wider hover:text-red-400">
                        {link.label}
                      </a>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Minimal */}
      <footer className="relative border-t border-black/10 py-8">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <p className="text-xs text-black/40 uppercase tracking-wider">© 2026 BuildDock</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-black/40">Building from Spain</span>
            <span className="text-base">🇪🇸</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
