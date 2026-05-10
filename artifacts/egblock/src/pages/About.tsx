import { Link } from "wouter";
import { Shield, Truck, Award, Factory, Target, Eye, CheckCircle2, ArrowRight, Wrench, Clock, Globe, Users } from "lucide-react";

const milestones = [
  { year: "2014", event: "Three leading construction companies merge to form EG Block" },
  { year: "2016", event: "Investment in state-of-the-art Turkish production machinery" },
  { year: "2018", event: "Expansion to three factory locations across Egypt" },
  { year: "2020", event: "Partnership with Egypt's top 30+ real-estate contractors" },
  { year: "2023", event: "ISO-compliant processes, Egyptian Standards (1292-2015) certified" },
];

const whyChooseUs = [
  {
    icon: Factory,
    title: "Turkish Machinery",
    description: "We invested in the finest Turkish construction equipment and building material production lines, granting us the capacity to manufacture all kinds of cement products at scale with precision.",
  },
  {
    icon: Shield,
    title: "Egyptian Standards Certified",
    description: "Every product is tested and certified to conform to Egyptian Standards (1292-2015) and is accredited by specialized research institutions in the field of building materials.",
  },
  {
    icon: Truck,
    title: "Nationwide Fleet",
    description: "EG Block owns a large transportation fleet of carriers that enables us to supply all Egyptian governorates with required materials in the agreed time — no exceptions.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description: "Privileged to have worked with Egypt's top real-estate and construction companies including Hassan Allam Sons, Arab Contractors, Palm Hills, Sodic, and many more.",
  },
  {
    icon: Globe,
    title: "International Standards",
    description: "Products conform to both Egyptian and international specifications, accredited by specialized research centers and institutions in building materials manufacturing.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our experienced team of engineers and production specialists ensures every batch meets the highest quality benchmarks before leaving our factories.",
  },
];

const stats = [
  { value: "10+", label: "Years of Excellence", icon: Clock },
  { value: "3", label: "Merged Companies", icon: Factory },
  { value: "4", label: "Product Categories", icon: Wrench },
  { value: "30+", label: "Major Contractors", icon: Users },
];

export default function About() {
  return (
    <main className="pt-16 overflow-x-hidden">
      {/* PAGE HEADER */}
      <section className="bg-[#0d1420] py-20 lg:py-28 relative overflow-hidden" data-testid="about-header">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-orange-500" />
            <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">About EG Block</span>
          </div>
          <h1 className="font-display font-black text-5xl lg:text-7xl text-white uppercase leading-tight mb-6" data-testid="about-heading">
            Built to Last,<br />
            <span className="text-orange-500">Made in Egypt</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            The result of a strategic merger of three market leaders — delivering precision-manufactured construction materials with unwavering quality since 2014.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-orange-500" data-testid="about-stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-orange-400">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center py-2" data-testid={`about-stat-${label.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="flex justify-center mb-1">
                  <Icon size={18} className="text-orange-100" />
                </div>
                <div className="font-display font-black text-4xl lg:text-5xl text-white">{value}</div>
                <div className="text-orange-100 text-sm font-semibold uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="bg-white py-20 lg:py-28" data-testid="company-intro">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-orange-500" />
                <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Our Story</span>
              </div>
              <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111827] uppercase leading-tight mb-6">
                Three Strengths,<br />One <span className="text-orange-500">Company</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  EG Block was born from a strategic merger of three large, established companies that had been operating in the Egyptian construction materials market for over a decade. By combining our strengths, we created a company with unmatched production capacity, market reach, and technical expertise.
                </p>
                <p>
                  We own and operate a set of the finest Turkish construction equipment and building material machinery and production lines. This grants us the capacity to manufacture all kinds of cement products of high quality, conforming to the specifications and standards of Egyptian and international standards.
                </p>
                <p>
                  EG Block also excels by owning a large transportation fleet of carriers that enables us to supply all governorates across Egypt with required materials in the agreed time — ensuring every project stays on schedule.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-8 bg-orange-500" />
                <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Our Journey</span>
              </div>
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200" />
                <div className="space-y-8">
                  {milestones.map((m, idx) => (
                    <div key={m.year} className="flex gap-6 relative" data-testid={`milestone-${idx}`}>
                      <div className="w-12 h-12 bg-orange-500 flex items-center justify-center shrink-0 relative z-10">
                        <span className="text-white font-display font-black text-xs">{m.year.slice(2)}</span>
                      </div>
                      <div className="pt-1">
                        <div className="font-display font-bold text-orange-500 text-sm uppercase tracking-wider mb-1">{m.year}</div>
                        <p className="text-gray-600 text-sm leading-relaxed">{m.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-gray-50 py-20 lg:py-28" data-testid="vision-mission">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Direction</span>
              <div className="h-px w-8 bg-orange-500" />
            </div>
            <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111827] uppercase leading-tight">
              Vision & Mission
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-[#111827] p-10 lg:p-12 relative overflow-hidden group" data-testid="vision-card">
              <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/5 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
                  <Eye size={22} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display font-black text-3xl text-white uppercase mb-4">Our Vision</h3>
                <p className="text-gray-400 leading-relaxed text-base">
                  To be Egypt's most trusted and innovative construction materials company — delivering value through cutting-edge technology, unwavering quality, and a commitment to staying ahead of our customers' expectations at every turn.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-orange-500 p-10 lg:p-12 relative overflow-hidden group" data-testid="mission-card">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/10 border border-white/20 flex items-center justify-center mb-6 group-hover:bg-white transition-colors duration-300">
                  <Target size={22} className="text-white group-hover:text-orange-500 transition-colors duration-300" />
                </div>
                <h3 className="font-display font-black text-3xl text-white uppercase mb-4">Our Mission</h3>
                <p className="text-orange-100 leading-relaxed text-base">
                  To enhance the business growth of our customers by applying the latest and most advanced construction material manufacturing techniques — producing certified, high-quality products that consistently exceed project specifications and timeline requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Values bullets */}
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Quality conformance to Egyptian Standards (1292-2015)",
              "Reliable nationwide delivery through our own fleet",
              "Continuous investment in advanced production technology",
              "Transparent partnerships with contractors and developers",
              "Consistent product specifications across all production batches",
              "Environmental responsibility in our manufacturing process",
            ].map((value) => (
              <div key={value} className="flex items-start gap-3 bg-white border border-gray-100 p-4" data-testid={`value-item-${value.slice(0, 20).toLowerCase().replace(/\s+/g, '-')}`}>
                <CheckCircle2 size={18} className="text-orange-500 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-600 leading-relaxed">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white py-20 lg:py-28" data-testid="why-choose-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Advantages</span>
              <div className="h-px w-8 bg-orange-500" />
            </div>
            <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111827] uppercase leading-tight">
              Why Choose EG Block
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="border border-gray-200 p-8 group hover:border-orange-500/40 hover:shadow-lg transition-all duration-300"
                data-testid={`why-item-${title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="w-12 h-12 bg-orange-500/10 flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
                  <Icon size={22} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#111827] uppercase mb-3">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link href="/contact">
              <button className="flex items-center gap-3 mx-auto bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 font-display font-black uppercase tracking-wider text-base transition-colors" data-testid="about-cta-btn">
                Start Your Project <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
