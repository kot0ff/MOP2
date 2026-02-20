import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Features", "How It Works", "Pricing", "Testimonials", "Team"];

const TEAM_MEMBERS = [
  { name: "Niki Kotov", initials: "NK", role: "Co-Founder & CEO", color: "from-sky-500 to-cyan-400", desc: "Visionary leader driving product strategy and business growth." },
  { name: "Dimitar Krastev", initials: "DK", role: "Co-Founder & CTO", color: "from-violet-500 to-purple-400", desc: "Engineering architect behind MOP Webmail's secure infrastructure." },
  { name: "Zdravko Milatchkov", initials: "ZM", role: "Head of Security", color: "from-emerald-500 to-teal-400", desc: "Ensuring enterprise-grade encryption and compliance at every layer." },
  { name: "Kristian Spasov", initials: "KS", role: "Head of Product", color: "from-orange-500 to-amber-400", desc: "Crafting the intuitive experience that makes email actually enjoyable." },
];

const PAIN_POINTS = [
  {
    icon: "⚠️",
    title: "Your inbox owns you",
    desc: "Employees lose 2.5 hours daily just managing cluttered, disorganized email. That's 30% of the workday—gone.",
  },
  {
    icon: "🔓",
    title: "Big Tech reads your mail",
    desc: "Gmail, Yahoo, and Outlook scan every message to serve ads. Your confidential business comms are their product.",
  },
  {
    icon: "📉",
    title: "Outdated tools kill productivity",
    desc: "Legacy platforms weren't built for modern teams. No smart threading, no team workspaces, no real control.",
  },
  {
    icon: "💸",
    title: "Hidden costs spiral out of control",
    desc: "Per-seat pricing, storage upgrades, admin add-ons. Your 'free' email platform is anything but free.",
  },
];

const BENEFITS = [
  {
    label: "Intelligent Inbox",
    title: "AI-powered email that learns your business",
    desc: "Smart priority filtering, automated threading, and context-aware suggestions so your team spends time on what matters.",
    icon: "🧠",
  },
  {
    label: "Enterprise Security",
    title: "Zero-knowledge encryption, built in",
    desc: "End-to-end encryption on every message. No scanning. No ad targeting. Your data belongs to you—always.",
    icon: "🔐",
  },
  {
    label: "Team Collaboration",
    title: "Shared inboxes and team workspaces",
    desc: "Assign emails, collaborate on drafts, and manage team inboxes without forwarding chains or CC storms.",
    icon: "👥",
  },
  {
    label: "Unified Control",
    title: "Admin dashboard built for IT teams",
    desc: "Centralized user management, audit logs, compliance exports, and role-based access from a single panel.",
    icon: "⚙️",
  },
  {
    label: "Custom Domains",
    title: "Your brand, your domain, your rules",
    desc: "Deploy on your domain in minutes. White-label ready with custom branding for every user touchpoint.",
    icon: "🌐",
  },
  {
    label: "Predictable Pricing",
    title: "Flat pricing, no surprises",
    desc: "Unlimited storage, all features included. One price per team, no per-seat hidden fees that grow as you scale.",
    icon: "📊",
  },
];

const STEPS = [
  { num: "01", title: "Create your workspace", desc: "Set up your organization account and connect your custom domain in under 5 minutes." },
  { num: "02", title: "Migrate your data", desc: "Import existing emails from Gmail, Outlook, or any IMAP source—zero data loss guaranteed." },
  { num: "03", title: "Invite your team", desc: "Add users, set roles, configure shared inboxes, and go live across your organization." },
  { num: "04", title: "Reclaim your workday", desc: "Watch productivity lift as AI handles the noise and your team focuses on real work." },
];

const TESTIMONIALS = [
  {
    quote: "We migrated 400 mailboxes in one weekend. The admin panel is leagues ahead of Google Workspace—our IT team actually enjoys managing it.",
    name: "Sandra Meyers",
    role: "CTO, Meridian Logistics",
    avatar: "SM",
    color: "from-blue-500 to-cyan-400",
  },
  {
    quote: "Security was our #1 concern. Knowing our client communications aren't being scanned or sold was a game-changer for our compliance team.",
    name: "James Park",
    role: "VP Operations, Vantage Capital",
    avatar: "JP",
    color: "from-emerald-500 to-teal-400",
  },
  {
    quote: "The shared inbox feature alone saved us from hiring another support rep. Collaboration on email is finally intuitive.",
    name: "Aisha Nkrumah",
    role: "Head of Customer Success, Forma Health",
    avatar: "AN",
    color: "from-violet-500 to-purple-400",
  },
  {
    quote: "Flat pricing meant we could onboard our entire 200-person team without a budget crisis. Exactly what growing companies need.",
    name: "Tom Eriksson",
    role: "COO, Nordvik Software",
    avatar: "TE",
    color: "from-orange-500 to-amber-400",
  },
];

const STATS = [
  { value: "12,000+", label: "Businesses using Nexus Mail" },
  { value: "99.99%", label: "Uptime SLA guaranteed" },
  { value: "2.5h", label: "Saved per employee daily" },
  { value: "SOC 2", label: "Type II Certified" },
];

function useScrollAnimation() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        body { font-family: 'DM Sans', sans-serif; }
        .serif { font-family: 'DM Serif Display', serif; }
        .glass {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(20px);
        }
        .glass-bright {
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.12);
          backdrop-filter: blur(24px);
        }
        .accent { color: #38bdf8; }
        .accent-bg { background: #38bdf8; }
        .grid-bg {
          background-image:
            linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px);
          background-size: 64px 64px;
        }
        .glow { box-shadow: 0 0 40px rgba(56,189,248,0.2); }
        .glow-sm { box-shadow: 0 0 20px rgba(56,189,248,0.15); }
        .btn-primary {
          background: linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%);
          color: #080c14;
          font-weight: 600;
          border-radius: 6px;
          transition: all 0.2s ease;
        }
        .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 30px rgba(56,189,248,0.4); }
        .btn-ghost {
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 6px;
          transition: all 0.2s ease;
        }
        .btn-ghost:hover { border-color: rgba(56,189,248,0.5); color: #38bdf8; }
        .noise::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          opacity: 0.3;
          pointer-events: none;
        }
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
          background-size: 200% 100%;
          animation: shimmer 3s infinite;
        }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        .float { animation: float 6s ease-in-out infinite; }
        @keyframes pulse-ring { 0% { transform: scale(0.95); opacity:1; } 100% { transform: scale(1.4); opacity:0; } }
        .pulse-ring::before {
          content: '';
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          border: 2px solid #38bdf8;
          animation: pulse-ring 2s infinite;
        }
        .scroll-smooth { scroll-behavior: smooth; }
        .number-label { font-variant-numeric: tabular-nums; }
        .card-hover { transition: transform 0.3s ease, border-color 0.3s ease; }
        .card-hover:hover { transform: translateY(-4px); border-color: rgba(56,189,248,0.3) !important; }
      `}</style>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass border-b border-white/5" : ""}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg accent-bg flex items-center justify-center font-bold text-[#080c14] text-sm">M</div>
            <span className="font-semibold text-lg tracking-tight">MOP Webmail</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s/g,"-")}`} className="text-sm text-white/60 hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button className="btn-ghost px-4 py-2 text-sm text-white/80">Sign in</button>
            <button className="btn-primary px-5 py-2 text-sm">Start free trial</button>
          </div>
          <button className="md:hidden text-white/70 hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>}
            </svg>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden glass border-t border-white/5 px-6 py-4 space-y-3">
            {NAV_LINKS.map(l => <a key={l} href={`#${l.toLowerCase().replace(/\s/g,"-")}`} className="block text-sm text-white/70 py-1" onClick={() => setMenuOpen(false)}>{l}</a>)}
            <button className="btn-primary w-full py-2.5 text-sm mt-2">Start free trial</button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="features" className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden pt-24 pb-16">
        {/* decorative orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-sky-400 mb-8"
            style={{ opacity: 1, animation: "none" }}
          >
            <span className="relative w-2 h-2 pulse-ring">
              <span className="absolute inset-0 rounded-full bg-sky-400" />
            </span>
            Now with AI-powered inbox intelligence
          </div>

          <h1 className="serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-6 max-w-5xl mx-auto">
            Email built for<br />
            <span className="accent italic">serious business</span>
          </h1>
          <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            The enterprise email platform that respects your privacy, scales with your team, and gives Big Tech nothing. MOP Webmail is the last inbox you'll ever need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="btn-primary px-8 py-4 text-base w-full sm:w-auto">Start your free 30-day trial →</button>
            <button className="btn-ghost px-8 py-4 text-base text-white/70 w-full sm:w-auto">See a live demo</button>
          </div>

          {/* Dashboard preview */}
          <div className="relative max-w-5xl mx-auto float">
            <div className="glass rounded-2xl overflow-hidden glow">
              <div className="bg-white/5 px-4 py-3 flex items-center gap-2 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
                <div className="flex-1 text-center">
                  <span className="text-xs text-white/30 bg-white/5 px-4 py-1 rounded">mail.yourcompany.com</span>
                </div>
              </div>
              <div className="flex h-72 md:h-96">
                {/* Sidebar */}
                <div className="w-48 border-r border-white/5 p-4 hidden md:block">
                  <div className="space-y-1 mb-6">
                    {["Inbox", "Starred", "Sent", "Drafts", "Archive"].map((item, i) => (
                      <div key={item} className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm ${i === 0 ? "bg-sky-500/20 text-sky-400" : "text-white/40 hover:text-white/70"}`}>
                        <span>{item}</span>
                        {i === 0 && <span className="text-xs bg-sky-400 text-[#080c14] rounded-full px-1.5 font-bold">14</span>}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-white/20 uppercase tracking-widest mb-2 px-3">Teams</div>
                  {["Sales", "Support", "Engineering"].map(t => (
                    <div key={t} className="flex items-center gap-2 px-3 py-2 text-xs text-white/30">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
                      {t}
                    </div>
                  ))}
                </div>
                {/* Email list */}
                <div className="flex-1 divide-y divide-white/5 overflow-hidden">
                  {[
                    { from: "Sandra Meyers", subj: "Q4 board deck — final review", time: "9:14 AM", unread: true },
                    { from: "James Park", subj: "Re: Security audit completion", time: "8:47 AM", unread: true },
                    { from: "Aisha Nkrumah", subj: "Customer onboarding feedback", time: "Yesterday", unread: false },
                    { from: "Tom Eriksson", subj: "Budget approval for Q1 campaign", time: "Yesterday", unread: false },
                    { from: "DevOps Team", subj: "Deployment complete — v2.14.1", time: "Mon", unread: false },
                  ].map((email, i) => (
                    <div key={i} className={`flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-white/3 transition-colors ${i === 0 ? "bg-white/5" : ""}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-gradient-to-br ${["from-blue-500 to-cyan-400","from-emerald-500 to-teal-400","from-violet-500 to-purple-400","from-orange-500 to-amber-400","from-rose-500 to-pink-400"][i]}`}>
                        {email.from.split(" ").map(w => w[0]).join("").slice(0,2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className={`text-sm ${email.unread ? "font-semibold text-white" : "text-white/60"}`}>{email.from}</span>
                          <span className="text-xs text-white/30">{email.time}</span>
                        </div>
                        <p className={`text-xs truncate ${email.unread ? "text-white/70" : "text-white/30"}`}>{email.subj}</p>
                      </div>
                      {email.unread && <div className="w-2 h-2 rounded-full bg-sky-400 flex-shrink-0" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 glass-bright px-3 py-2 rounded-xl text-xs font-medium glow-sm hidden md:block">
              🔐 End-to-end encrypted
            </div>
            <div className="absolute -bottom-4 -left-4 glass-bright px-3 py-2 rounded-xl text-xs font-medium hidden md:block">
              ⚡ 99.99% uptime SLA
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((s, i) => (
              <FadeIn key={s.label} delay={i * 100}>
                <div className="number-label text-3xl md:text-4xl font-bold accent mb-1">{s.value}</div>
                <div className="text-sm text-white/40">{s.label}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="text-sm uppercase tracking-widest text-sky-400/70 mb-4">The problem</div>
              <h2 className="serif text-4xl md:text-5xl mb-4">Your current email<br /><span className="accent italic">costs more than you think</span></h2>
              <p className="text-white/40 max-w-xl mx-auto">Mid-to-large businesses bleed productivity, security, and budget every day on platforms that were never designed for them.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PAIN_POINTS.map((p, i) => (
              <FadeIn key={p.title} delay={i * 100}>
                <div className="glass rounded-2xl p-8 card-hover">
                  <div className="text-3xl mb-4">{p.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{p.title}</h3>
                  <p className="text-white/50 leading-relaxed">{p.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="features" className="py-24 grid-bg relative">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="text-sm uppercase tracking-widest text-sky-400/70 mb-4">The solution</div>
              <h2 className="serif text-4xl md:text-5xl mb-4">Everything your team needs.<br /><span className="accent italic">Nothing Big Tech wants.</span></h2>
              <p className="text-white/40 max-w-xl mx-auto">MOP Webmail was built from the ground up for organizations that demand privacy, performance, and full control.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => (
              <FadeIn key={b.title} delay={i * 80}>
                <div className="glass rounded-2xl p-8 h-full card-hover relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-sky-400/5 rounded-full blur-xl" />
                  <div className="text-sm text-sky-400 font-medium mb-3 uppercase tracking-wider">{b.label}</div>
                  <div className="text-2xl mb-3">{b.icon}</div>
                  <h3 className="text-lg font-semibold mb-3">{b.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="text-sm uppercase tracking-widest text-sky-400/70 mb-4">Process</div>
              <h2 className="serif text-4xl md:text-5xl">Up and running<br /><span className="accent italic">in one afternoon</span></h2>
            </div>
          </FadeIn>
          <div className="relative">
            {/* connector line */}
            <div className="absolute top-12 left-12 right-12 h-px bg-gradient-to-r from-transparent via-sky-400/20 to-transparent hidden lg:block" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {STEPS.map((step, i) => (
                <FadeIn key={step.num} delay={i * 120}>
                  <div className="relative">
                    <div className="w-24 h-24 glass rounded-2xl flex items-center justify-center mb-6 glow-sm mx-auto lg:mx-0">
                      <span className="serif text-3xl accent">{step.num}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-950/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="text-sm uppercase tracking-widest text-sky-400/70 mb-4">Testimonials</div>
              <h2 className="serif text-4xl md:text-5xl">Trusted by teams who<br /><span className="accent italic">can't afford downtime</span></h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <FadeIn key={t.name} delay={i * 100}>
                <div className="glass rounded-2xl p-8 card-hover h-full flex flex-col">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, s) => <span key={s} className="text-sky-400 text-sm">★</span>)}
                  </div>
                  <blockquote className="text-white/70 leading-relaxed flex-1 mb-6">"{t.quote}"</blockquote>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-xs font-bold text-[#080c14]`}>{t.avatar}</div>
                    <div>
                      <div className="text-sm font-semibold">{t.name}</div>
                      <div className="text-xs text-white/40">{t.role}</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / CREDIBILITY */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="text-sm uppercase tracking-widest text-sky-400/70 mb-4">About MOP Webmail</div>
              <h2 className="serif text-4xl md:text-5xl mb-6">Built by people who<br /><span className="accent italic">live in their inbox</span></h2>
              <p className="text-white/50 leading-relaxed mb-6">
                MOP Webmail was founded by enterprise IT veterans who spent years watching businesses lose control of their communications to platforms that treated their data as inventory. We built the platform we always wished existed.
              </p>
              <p className="text-white/50 leading-relaxed mb-8">
                Today, MOP Webmail powers email for over 12,000 organizations across finance, healthcare, legal, and tech. We are SOC 2 Type II certified, GDPR compliant, and HIPAA ready—because your clients expect nothing less.
              </p>
              <div className="flex flex-wrap gap-3">
                {["SOC 2 Type II", "GDPR Compliant", "HIPAA Ready", "ISO 27001"].map(badge => (
                  <span key={badge} className="glass px-4 py-2 rounded-full text-sm text-sky-400 border border-sky-400/20">{badge}</span>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "2019", label: "Founded", icon: "🏢" },
                  { value: "150+", label: "Team members", icon: "👥" },
                  { value: "99.99%", label: "Uptime history", icon: "📈" },
                  { value: "24/7", label: "Enterprise support", icon: "💬" },
                ].map((item, i) => (
                  <div key={item.label} className="glass rounded-xl p-6 text-center card-hover">
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className="text-2xl font-bold accent mb-1">{item.value}</div>
                    <div className="text-sm text-white/40">{item.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="text-sm uppercase tracking-widest text-sky-400/70 mb-4">The people behind the platform</div>
              <h2 className="serif text-4xl md:text-5xl mb-4">
                Meet the <span className="accent italic">team</span>
              </h2>
              <p className="text-white/40 max-w-xl mx-auto">
                A focused team of builders, security experts, and product thinkers united by one mission: making enterprise email finally work for you.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, i) => (
              <FadeIn key={member.name} delay={i * 100}>
                <div className="glass rounded-2xl p-8 text-center card-hover h-full flex flex-col items-center">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-2xl font-bold text-[#080c14] mb-5 shadow-lg`}>
                    {member.initials}
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                  <div className="text-sm text-sky-400 mb-4 font-medium">{member.role}</div>
                  <p className="text-white/40 text-sm leading-relaxed">{member.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/20 via-transparent to-blue-900/20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <div className="glass rounded-3xl p-12 md:p-20">
              <div className="text-sm uppercase tracking-widest text-sky-400/70 mb-6">Get started today</div>
              <h2 className="serif text-4xl md:text-6xl mb-6">
                Your team deserves<br /><span className="accent italic">better email</span>
              </h2>
              <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                Join 12,000+ businesses that switched to MOP Webmail. 30-day free trial, no credit card required, migration support included.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="btn-primary px-10 py-4 text-base w-full sm:w-auto text-lg">
                  Start free trial — no card needed
                </button>
                <button className="btn-ghost px-8 py-4 text-base text-white/70 w-full sm:w-auto">
                  Talk to sales
                </button>
              </div>
              <p className="text-xs text-white/25 mt-6">Setup in minutes · Free migration assistance · Cancel anytime</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg accent-bg flex items-center justify-center font-bold text-[#080c14] text-sm">M</div>
                <span className="font-semibold text-lg">MOP Webmail</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                The enterprise email platform built for privacy, performance, and teams that mean business.
              </p>
            </div>
            {[
              { heading: "Product", links: ["Features", "Pricing", "Security", "Changelog", "Roadmap"] },
              { heading: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
              { heading: "Legal", links: ["Privacy Policy", "Terms of Service", "GDPR", "Security Policy"] },
            ].map(col => (
              <div key={col.heading}>
                <div className="text-xs uppercase tracking-widest text-white/30 mb-4">{col.heading}</div>
                <ul className="space-y-3">
                  {col.links.map(l => (
                    <li key={l}><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/25">© 2025 MOP Webmail, Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {["Twitter", "LinkedIn", "GitHub"].map(s => (
                <a key={s} href="#" className="text-sm text-white/30 hover:text-white/70 transition-colors">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
