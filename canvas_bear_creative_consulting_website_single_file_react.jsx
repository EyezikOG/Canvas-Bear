import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Bear, Rocket, MonitorSmartphone, PenTool, Sparkles, Amazon, 
  Mail, Phone, MapPin, ChevronRight, Stars, Menu, X
} from "lucide-react";

// Simple scroll helper
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// Brand palette
const brand = {
  bg: "bg-neutral-50",
  fg: "text-neutral-800",
  accent: "bg-amber-500",
  accentText: "text-amber-600",
  card: "bg-white",
  ring: "ring-amber-500/30",
};

// Reusable section wrapper
const Section = ({ id, kicker, title, subtitle, children }) => (
  <section id={id} className="py-20 scroll-mt-24" aria-label={title}>
    <div className="max-w-6xl mx-auto px-4">
      <div className="mb-10">
        {kicker && (
          <span className="uppercase tracking-widest text-xs font-semibold text-neutral-500">{kicker}</span>
        )}
        <h2 className="text-3xl md:text-4xl font-bold mt-2 text-neutral-900">{title}</h2>
        {subtitle && (
          <p className="text-neutral-600 mt-3 max-w-3xl">{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  </section>
);

export default function CanvasBearSite() {
  const [open, setOpen] = useState(false);

  const services = useMemo(() => ([
    {
      icon: Amazon,
      title: "Amazon Brand Help & Optimization",
      desc: "Listing overhauls, SEO-rich copy, A+ content, Storefronts, and ad strategy that moves the needle.",
      bullets: ["Keyword & competitor audits", "A/B creative testing", "PPC tune-ups"],
    },
    {
      icon: Rocket,
      title: "Amazon New Product Setups",
      desc: "From concept to cart: compliant listings, variations, imagery, and launch plans built for velocity.",
      bullets: ["Brand Registry guidance", "Category & compliance", "Launch playbooks"],
    },
    {
      icon: MonitorSmartphone,
      title: "Web Creation",
      desc: "Fast, modern websites that tell your story and convert—built with best-in-class UX.",
      bullets: ["Landing pages & sites", "Speed & SEO setup", "No-code or custom"],
    },
    {
      icon: PenTool,
      title: "Logo Creation",
      desc: "Distinctive, versatile marks with full usage kits for print and digital.",
      bullets: ["Concepts & iterations", "Brand guidelines", "File exports & kits"],
    },
    {
      icon: Sparkles,
      title: "Full Creative Suite",
      desc: "End‑to‑end creative support across copy, design, photo, and motion for cohesive brand moments.",
      bullets: ["Retainers & sprints", "Art direction", "Content systems"],
    },
  ]), []);

  return (
    <div className={`${brand.bg} ${brand.fg} min-h-screen`}>      
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/80 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl ${brand.accent} text-white shadow`}> 
              <Bear className="w-5 h-5" />
            </div>
            <span className="font-bold tracking-tight">Canvas Bear</span>
            <Badge variant="secondary" className="ml-2">Creative Consulting</Badge>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <button onClick={() => scrollToId("services")} className="hover:underline">Services</button>
            <button onClick={() => scrollToId("work")} className="hover:underline">Work</button>
            <button onClick={() => scrollToId("process")} className="hover:underline">Process</button>
            <button onClick={() => scrollToId("about")} className="hover:underline">About</button>
            <button onClick={() => scrollToId("contact")} className="hover:underline">Contact</button>
            <Button onClick={() => scrollToId("contact")} className="rounded-2xl shadow-sm">Start a Project</Button>
          </nav>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-neutral-200">
            <div className="px-4 py-3 grid gap-3">
              {[
                ["services","Services"],
                ["work","Work"],
                ["process","Process"],
                ["about","About"],
                ["contact","Contact"],
              ].map(([id,label]) => (
                <button key={id} onClick={() => { scrollToId(id); setOpen(false); }} className="text-left py-2">
                  {label}
                </button>
              ))}
              <Button onClick={() => { scrollToId("contact"); setOpen(false); }} className="rounded-2xl">Start a Project</Button>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(1000px_300px_at_50%_-100px,rgba(251,191,36,0.25),transparent)]"/>
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="text-4xl md:text-6xl font-extrabold tracking-tight text-neutral-900">
              Launch bolder brands.
              <span className={`block mt-2 ${brand.accentText}`}>Grow on Amazon. Win on the web.</span>
            </motion.h1>
            <p className="mt-6 text-lg text-neutral-700 max-w-xl">
              Canvas Bear is a creative consulting studio helping products stand out—from Amazon listing optimization and new product setups to web and logo creation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => scrollToId("contact")} className="rounded-2xl">
                Get a Free Audit
                <ChevronRight className="ml-1 w-4 h-4"/>
              </Button>
              <Button variant="secondary" onClick={() => scrollToId("services")} className="rounded-2xl">Explore Services</Button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-neutral-600">
              <div className="flex items-center gap-2"><Stars className="w-4 h-4"/> Conversion‑first creative</div>
              <div className="flex items-center gap-2"><Rocket className="w-4 h-4"/> Launch & scale support</div>
            </div>
          </div>
          <Card className={`rounded-2xl shadow-xl ${brand.card}`}>
            <CardContent className="p-0">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop"
                alt="Creative workspace with laptop and sketches"
                className="w-full h-80 object-cover rounded-t-2xl"
                loading="lazy"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm">
                  <Badge className="rounded-full">Amazon + Web</Badge>
                  <Badge variant="secondary" className="rounded-full">Design</Badge>
                </div>
                <h3 className="text-xl font-semibold mt-3">Your brand, beautifully clear</h3>
                <p className="text-neutral-600 mt-2">We pair sharp strategy with standout creative to improve discoverability and conversions across channels.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SERVICES */}
      <Section
        id="services"
        kicker="What we do"
        title="Services tailored to growth"
        subtitle="Pick and choose ala carte or bundle into a focused sprint."
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{opacity:0, y:16}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: i*0.05}}>
              <Card className={`rounded-2xl shadow ${brand.card} hover:shadow-lg transition-shadow`}> 
                <CardHeader>
                  <div className={`w-12 h-12 ${brand.accent} rounded-2xl flex items-center justify-center text-white shadow mb-3`}>
                    <s.icon className="w-6 h-6"/>
                  </div>
                  <CardTitle className="text-xl">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-neutral-600">
                  <p>{s.desc}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {s.bullets.map(b => (
                      <li key={b} className="flex items-start gap-2">
                        <span className={`mt-2 w-1.5 h-1.5 rounded-full ${brand.accent}`}/>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* WORK */}
      <Section id="work" kicker="Selected work" title="Proof in the pixels" subtitle="A few recent projects and Amazon upgrades.">
        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map((n) => (
            <Card key={n} className="rounded-2xl overflow-hidden">
              <CardContent className="p-0">
                <img
                  src={`https://images.unsplash.com/photo-${n%2?"1515378791036-0648a3ef77b2":"1520975916090-3105956dac38"}?q=80&w=1200&auto=format&fit=crop`}
                  alt="Project thumbnail"
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <div className="text-sm text-neutral-500">Brand & Visuals</div>
                  <div className="font-semibold">Project Title {n}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-6 text-sm text-neutral-600">Want a deeper dive? Ask for our private case studies deck.</div>
      </Section>

      {/* PROCESS */}
      <Section id="process" kicker="How we work" title="A simple, effective process">
        <div className="grid md:grid-cols-3 gap-6">
          {[{
            step: "Discover",
            copy: "We audit your brand, listings, and site to spot high‑leverage opportunities.",
          },{
            step: "Design",
            copy: "We craft assets—copy, imagery, logos, pages—aligned to strategy.",
          },{
            step: "Deploy",
            copy: "We launch, test, and optimize for measurable lift.",
          }].map((p, i) => (
            <Card key={p.step} className="rounded-2xl">
              <CardHeader>
                <Badge className="rounded-full">{String(i+1).padStart(2,'0')}</Badge>
                <CardTitle className="mt-2">{p.step}</CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-600">{p.copy}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* ABOUT */}
      <Section id="about" kicker="Who we are" title="Meet Canvas Bear" subtitle="A nimble studio blending strategy, design, and marketplace know‑how.">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-neutral-700">
              We help founders and brand teams transform good products into great experiences. Our specialty sits at the intersection of brand clarity, conversion‑minded creative, and the mechanics of Amazon and modern web.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {["Amazon SEO & PPC", "A+ Content & Stores", "Brand Identity Systems", "Landing Page Design", "Photography Direction", "Ongoing Creative Retainers"].map(b => (
                <li key={b} className="flex items-center gap-2"><span className={`w-1.5 h-1.5 rounded-full ${brand.accent}`}/>{b}</li>
              ))}
            </ul>
          </div>
          <Card className="rounded-2xl overflow-hidden">
            <CardContent className="p-0">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop"
                alt="Team collaborating"
                className="w-full h-72 object-cover"
                loading="lazy"
              />
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" kicker="Let’s talk" title="Start your project" subtitle="Tell us a bit about your goals. We’ll reply with next steps and an optional free mini‑audit.">
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <form className="grid md:grid-cols-2 gap-4" onSubmit={(e)=>{e.preventDefault(); alert('Thanks! We\'ll be in touch shortly.')}}>
              <div>
                <label className="text-sm text-neutral-600">Name</label>
                <Input required placeholder="Jane Founder" className={`mt-1 focus-visible:ring-2 ${brand.ring}`}/>
              </div>
              <div>
                <label className="text-sm text-neutral-600">Email</label>
                <Input required type="email" placeholder="jane@company.com" className={`mt-1 focus-visible:ring-2 ${brand.ring}`}/>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-neutral-600">Company / Brand</label>
                <Input placeholder="Canvas Bear" className={`mt-1 focus-visible:ring-2 ${brand.ring}`}/>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-neutral-600">What do you need help with?</label>
                <Textarea required placeholder="Amazon listing refresh, new product launch, and a landing page…" className={`mt-1 h-32 focus-visible:ring-2 ${brand.ring}`}/>
              </div>
              <div className="md:col-span-2 flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-neutral-600">
                  <span className="flex items-center gap-2"><Mail className="w-4 h-4"/> hello@canvasbear.co</span>
                  <span className="flex items-center gap-2"><Phone className="w-4 h-4"/> (555) 555‑0199</span>
                  <span className="flex items-center gap-2"><MapPin className="w-4 h-4"/> Remote • Worldwide</span>
                </div>
                <Button type="submit" className="rounded-2xl">Send Inquiry</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </Section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <Card className={`rounded-2xl overflow-hidden relative ${brand.card}`}>
            <CardContent className="p-8 md:p-10">
              <div className="grid md:grid-cols-2 gap-6 items-center">
                <div>
                  <h3 className="text-2xl font-bold">Ready to make your brand unmistakable?</h3>
                  <p className="text-neutral-600 mt-2">Book a zero‑pressure chat. We’ll map quick wins and a clear plan.</p>
                </div>
                <div className="md:text-right">
                  <Button onClick={() => scrollToId("contact")} className="rounded-2xl">Book a Call</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-4 items-center">
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <div className={`p-2 rounded-xl ${brand.accent} text-white`}>
              <Bear className="w-4 h-4"/>
            </div>
            <span>© {new Date().getFullYear()} Canvas Bear. All rights reserved.</span>
          </div>
          <div className="md:text-right text-sm text-neutral-600">
            Amazon is a trademark of Amazon.com, Inc. or its affiliates. Canvas Bear is independent and not endorsed by Amazon.
          </div>
        </div>
      </footer>
    </div>
  );
}
