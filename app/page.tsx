import ApplicationForm from "./components/ApplicationForm";

export default function Home() {
  return (
    <main>
      {/* ─── NAV ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-[#0D0D0D]/90 backdrop-blur-sm border-b border-[#F0EDE8]/5">
        <span className="font-bebas text-2xl tracking-widest text-[#F0EDE8]">
          NEW BUILD USA
        </span>
        <a
          href="#apply"
          className="bg-[#8B2D14] text-[#F0EDE8] font-bebas text-sm tracking-widest px-6 py-2.5 hover:bg-[#A8351A] transition-colors"
        >
          Apply to Partner
        </a>
      </nav>

      {/* ─── HERO ─── */}
      <section className="grain-overlay blueprint-bg min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 md:px-12 relative">
        <div className="max-w-5xl mx-auto w-full">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-[#8B2D14]" />
            <span className="font-inter text-xs uppercase tracking-[0.25em] text-[#D4C9B5]">
              A National Team Leader Network
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-bebas text-6xl sm:text-8xl md:text-[120px] leading-none text-[#F0EDE8] mb-6">
            Built on New
            <br />
            <span className="text-[#8B2D14]">Construction.</span>
            <br />
            Built to Scale.
          </h1>

          {/* Subheadline */}
          <p className="font-inter text-lg md:text-xl text-[#F0EDE8]/70 max-w-2xl mb-10 leading-relaxed">
            We&apos;re partnering with team leaders across the country who are
            ready to dominate their market with new builds, grow their teams,
            and buy back their time through systems.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#apply"
              className="inline-block bg-[#8B2D14] text-[#F0EDE8] font-bebas text-xl tracking-widest px-10 py-4 hover:bg-[#A8351A] transition-colors text-center"
            >
              Apply to Partner With Us
            </a>
            <a
              href="#how-it-works"
              className="inline-block border border-[#F0EDE8]/30 text-[#F0EDE8] font-bebas text-xl tracking-widest px-10 py-4 hover:border-[#8B2D14] hover:text-[#D4C9B5] transition-colors text-center"
            >
              See How It Works
            </a>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8B2D14]/40 to-transparent" />
      </section>

      {/* ─── THREE PILLARS ─── */}
      <section
        id="how-it-works"
        className="py-24 px-6 md:px-12 border-b border-[#F0EDE8]/5"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#8B2D14]" />
              <span className="font-inter text-xs uppercase tracking-[0.25em] text-[#D4C9B5]">
                The Framework
              </span>
            </div>
            <h2 className="font-bebas text-5xl md:text-7xl text-[#F0EDE8]">
              What We&apos;re Building Together
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#F0EDE8]/10">
            <div className="p-10 border-b md:border-b-0 md:border-r border-[#F0EDE8]/10 group hover:bg-[#8B2D14]/10 transition-colors relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#8B2D14]" />
              <div className="text-[#8B2D14] font-bebas text-6xl mb-6 opacity-30 group-hover:opacity-60 transition-opacity">
                01
              </div>
              <h3 className="font-bebas text-3xl text-[#F0EDE8] mb-4 tracking-wide">
                Content That Converts
              </h3>
              <p className="font-inter text-[#F0EDE8]/60 leading-relaxed">
                New construction home tour content for social media that builds
                your brand, attracts buyers organically, and supplements your
                lead flow with targeted ads.
              </p>
            </div>

            <div className="p-10 border-b md:border-b-0 md:border-r border-[#F0EDE8]/10 group hover:bg-[#D4C9B5]/5 transition-colors relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#D4C9B5]" />
              <div className="text-[#D4C9B5] font-bebas text-6xl mb-6 opacity-30 group-hover:opacity-60 transition-opacity">
                02
              </div>
              <h3 className="font-bebas text-3xl text-[#F0EDE8] mb-4 tracking-wide">
                New Build Expertise
              </h3>
              <p className="font-inter text-[#F0EDE8]/60 leading-relaxed">
                Become the go-to new construction expert in your market.
                Builders, incentives, timelines, and contracts. Own your niche
                completely.
              </p>
            </div>

            <div className="p-10 group hover:bg-[#8B2D14]/10 transition-colors relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#8B2D14]" />
              <div className="text-[#8B2D14] font-bebas text-6xl mb-6 opacity-30 group-hover:opacity-60 transition-opacity">
                03
              </div>
              <h3 className="font-bebas text-3xl text-[#F0EDE8] mb-4 tracking-wide">
                Systems That Scale
              </h3>
              <p className="font-inter text-[#F0EDE8]/60 leading-relaxed">
                Leverage proven team systems so your business grows without you
                being the bottleneck. Build a machine, not just a team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHO THIS IS FOR ─── */}
      <section className="py-24 px-6 md:px-12 border-b border-[#F0EDE8]/5 bg-[#8B2D14]/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#D4C9B5]" />
              <span className="font-inter text-xs uppercase tracking-[0.25em] text-[#D4C9B5]">
                Ideal Partner Profile
              </span>
            </div>
            <h2 className="font-bebas text-5xl md:text-7xl text-[#F0EDE8] mb-6">
              Who This Is For
            </h2>
            <p className="font-inter text-[#F0EDE8]/60 leading-relaxed">
              We&apos;re not looking for everyone. We&apos;re looking for the
              right ones. Operators who are serious about building something
              that lasts.
            </p>
          </div>

          <div className="space-y-0 border border-[#8B2D14]/30">
            {[
              {
                num: "01",
                text: "Already leading or actively building a real estate team",
              },
              {
                num: "02",
                text: "Want a niche that separates you from every other agent in your market",
              },
              {
                num: "03",
                text: "Coachable, system-oriented, and committed to the process",
              },
              {
                num: "04",
                text: "Want national collaboration without losing your local identity",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="flex items-start gap-6 px-8 py-6 border-b border-[#8B2D14]/20 last:border-b-0 hover:bg-[#8B2D14]/10 transition-colors group"
              >
                <span className="font-bebas text-[#8B2D14] text-sm opacity-60 group-hover:opacity-100 transition-opacity pt-0.5 shrink-0">
                  {item.num}
                </span>
                <p className="font-inter text-[#F0EDE8]/80 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHAT YOU GET ─── */}
      <section className="py-24 px-6 md:px-12 border-b border-[#F0EDE8]/5 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#8B2D14]" />
              <span className="font-inter text-xs uppercase tracking-[0.25em] text-[#D4C9B5]">
                Partner Benefits
              </span>
              <div className="w-8 h-px bg-[#8B2D14]" />
            </div>
            <h2 className="font-bebas text-5xl md:text-7xl text-[#F0EDE8]">
              What You Get
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#F0EDE8]/10">
            {[
              {
                title: "Playbooks & SOPs",
                desc: "Access to new construction playbooks and standard operating procedures built for scale.",
                accent: "red",
              },
              {
                title: "Content Strategy",
                desc: "Social media frameworks and content systems proven to attract new build buyers and grow your pipeline.",
                accent: "cream",
              },
              {
                title: "Team Automation",
                desc: "Systems and automation infrastructure so your team runs without you in every deal.",
                accent: "red",
              },
              {
                title: "National Network",
                desc: "A curated network of non-competing team leader partners across the country sharing intel.",
                accent: "cream",
              },
              {
                title: "Founding Team Access",
                desc: "Direct support, strategy sessions, and accountability from the New Build USA founding team.",
                accent: "red",
              },
              {
                title: "Market Exclusivity",
                desc: "Partner programs are market-specific. We don't flood a city. We go deep with the right leader.",
                accent: "cream",
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`bg-[#111111] p-10 transition-colors group ${
                  item.accent === "red"
                    ? "hover:bg-[#8B2D14]/10"
                    : "hover:bg-[#161616]"
                }`}
              >
                <div
                  className={`w-8 h-px mb-6 group-hover:w-12 transition-all duration-300 ${
                    item.accent === "red" ? "bg-[#8B2D14]" : "bg-[#D4C9B5]"
                  }`}
                />
                <h3 className="font-bebas text-2xl text-[#F0EDE8] mb-3 tracking-wide">
                  {item.title}
                </h3>
                <p className="font-inter text-sm text-[#F0EDE8]/50 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── APPLICATION ─── */}
      <section id="apply" className="py-24 px-6 md:px-12 grain-overlay">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#8B2D14]" />
              <span className="font-inter text-xs uppercase tracking-[0.25em] text-[#D4C9B5]">
                Partner Application
              </span>
            </div>
            <h2 className="font-bebas text-5xl md:text-7xl text-[#F0EDE8] mb-4">
              Ready to Build
              <br />
              <span className="text-[#8B2D14]">Something Bigger?</span>
            </h2>
            <p className="font-inter text-[#F0EDE8]/60 leading-relaxed text-lg">
              We&apos;re selective about who we partner with. If you&apos;re
              serious about becoming the new construction leader in your market,
              apply below.
            </p>
          </div>

          <ApplicationForm />
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-[#8B2D14]/30 bg-[#8B2D14]/5 px-6 md:px-12 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="font-bebas text-2xl tracking-widest text-[#F0EDE8] block mb-1">
              NEW BUILD USA
            </span>
            <span className="font-bebas text-[#D4C9B5] tracking-[0.2em] text-sm">
              Raise The Standard.
            </span>
          </div>
          <p className="font-inter text-xs text-[#F0EDE8]/30 max-w-xs text-left md:text-right leading-relaxed">
            Marketed by Jeffry Giordano | DRE 01984700
            <br />
            Realty Of America | (909) 233-7212
          </p>
        </div>
      </footer>
    </main>
  );
}
