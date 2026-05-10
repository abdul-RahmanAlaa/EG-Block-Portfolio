import { Link } from "wouter";
import { Shield, CheckCircle2, FlaskConical, FileCheck, Award, Microscope, ArrowRight } from "lucide-react";

const certificates = [
  {
    id: "cert-1",
    icon: FileCheck,
    title: "Egyptian Standards Certification",
    code: "ES 1292-2015",
    description: "All EG Block products fully comply with Egyptian Standards specification 1292-2015 for concrete masonry units. This certification validates dimensions, compressive strength, water absorption, and fire resistance parameters.",
    tests: ["Compressive strength", "Water absorption", "Dimensional accuracy", "Fire resistance"],
    issuer: "Egyptian Organization for Standardization and Quality",
  },
  {
    id: "cert-2",
    icon: Microscope,
    title: "Laboratory Testing Protocol",
    code: "QC-LAB-001",
    description: "Every production batch undergoes rigorous laboratory testing at our accredited in-house facility. Tests are conducted by specialized engineers in accordance with international building materials research standards.",
    tests: ["Batch compressive testing", "Density verification", "Absorption rate measurement", "Visual inspection"],
    issuer: "EG Block Internal Quality Control",
  },
  {
    id: "cert-3",
    icon: FlaskConical,
    title: "Raw Materials Certification",
    code: "RM-CERT-2015",
    description: "Our raw material suppliers — Portland cement, dolomite aggregates, and sand — are certified by national research institutions to confirm chemical composition and mechanical suitability for construction-grade concrete products.",
    tests: ["Portland cement grade", "Dolomite purity", "Sand gradation", "Mix proportion validation"],
    issuer: "National Building Research Center",
  },
  {
    id: "cert-4",
    icon: Award,
    title: "Production Quality Assurance",
    code: "PQA-2018",
    description: "EG Block's Turkish manufacturing machinery and production lines are certified for precision and consistency. The Turkish equipment certification ensures each production run meets exact dimensional and strength specifications.",
    tests: ["Machine calibration records", "Output consistency audits", "Production line inspections", "Tolerance verification"],
    issuer: "Turkish Equipment Certification Authority",
  },
];

const testingParameters = [
  {
    parameter: "Compressive Strength",
    method: "Hydraulic press testing per ES 1292-2015",
    frequency: "Per production batch",
    min: "13.1 MPa (solid) / 4.14 MPa (hollow non-bearing)",
  },
  {
    parameter: "Water Absorption",
    method: "Immersion and drying cycle per standard",
    frequency: "Per production batch",
    min: "Max 5% average",
  },
  {
    parameter: "Dimensional Accuracy",
    method: "Calibrated measurement tools",
    frequency: "Continuous sampling",
    min: "Within ±2% tolerance",
  },
  {
    parameter: "Fire Resistance",
    method: "Furnace test per Egyptian fire standards",
    frequency: "Per product type",
    min: "1–3 hours per product spec",
  },
  {
    parameter: "Density",
    method: "Weight-to-volume ratio testing",
    frequency: "Per production batch",
    min: "2000–2200 kg/m³",
  },
];

export default function Certificates() {
  return (
    <main className="pt-16 overflow-x-hidden">
      {/* HEADER */}
      <section className="bg-[#0d1420] py-20 lg:py-28 relative overflow-hidden" data-testid="certificates-header">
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
            <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Quality Assurance</span>
          </div>
          <h1 className="font-display font-black text-5xl lg:text-7xl text-white uppercase leading-tight mb-6" data-testid="certificates-heading">
            Certified<br />
            <span className="text-orange-500">Quality</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Every EG Block product is tested, certified, and verified to conform to Egyptian and international construction standards. Our commitment to quality is not a promise — it is documented proof.
          </p>
        </div>
      </section>

      {/* BADGES */}
      <section className="bg-orange-500 py-8" data-testid="quality-badges">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-12">
            {[
              { label: "Egyptian Standards", code: "ES 1292-2015" },
              { label: "Quality Tested", code: "Per Batch" },
              { label: "Certified Materials", code: "Portland Cement" },
              { label: "Production Certified", code: "Turkish Machinery" },
            ].map(badge => (
              <div key={badge.label} className="flex items-center gap-3 text-white" data-testid={`quality-badge-${badge.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <Shield size={20} className="text-orange-100" />
                <div>
                  <div className="font-display font-bold text-sm uppercase tracking-wider">{badge.label}</div>
                  <div className="text-orange-200 text-xs">{badge.code}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATE CARDS */}
      <section className="bg-white py-16 lg:py-24" data-testid="certificate-cards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Our Certifications</span>
              <div className="h-px w-8 bg-orange-500" />
            </div>
            <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111827] uppercase leading-tight">
              Verified Compliance
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {certificates.map(cert => {
              const Icon = cert.icon;
              return (
                <div
                  key={cert.id}
                  className="border border-gray-200 overflow-hidden group hover:border-orange-500/40 hover:shadow-lg transition-all duration-300"
                  data-testid={`cert-card-${cert.id}`}
                >
                  <div className="bg-[#111827] px-6 py-5 flex items-start gap-4">
                    <div className="w-11 h-11 bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 group-hover:bg-orange-500 transition-colors duration-300">
                      <Icon size={20} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <div className="text-orange-500 text-xs font-bold uppercase tracking-wider mb-1">{cert.code}</div>
                      <h3 className="font-display font-bold text-white text-xl uppercase leading-tight">{cert.title}</h3>
                      <div className="text-gray-500 text-xs mt-1">{cert.issuer}</div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-500 text-sm leading-relaxed mb-5">{cert.description}</p>
                    <div>
                      <div className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-3">Tests Covered</div>
                      <div className="grid grid-cols-2 gap-2">
                        {cert.tests.map(test => (
                          <div key={test} className="flex items-center gap-2" data-testid={`cert-test-${test.toLowerCase().replace(/\s+/g, '-')}`}>
                            <CheckCircle2 size={14} className="text-orange-500 shrink-0" />
                            <span className="text-sm text-gray-600">{test}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTING TABLE */}
      <section className="bg-gray-50 py-16 border-t border-gray-200" data-testid="testing-table">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Testing Parameters</span>
            </div>
            <h2 className="font-display font-black text-3xl text-[#111827] uppercase">Quality Control Matrix</h2>
          </div>

          <div className="bg-white border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-4 bg-[#111827] px-5 py-3 gap-4">
              {["Parameter", "Test Method", "Frequency", "Minimum Requirement"].map(h => (
                <div key={h} className="text-xs font-bold uppercase text-gray-400 tracking-wider">{h}</div>
              ))}
            </div>
            <div className="divide-y divide-gray-100">
              {testingParameters.map((row, idx) => (
                <div key={row.parameter} className={`grid grid-cols-4 px-5 py-4 gap-4 items-start ${idx % 2 === 1 ? "bg-gray-50/50" : ""}`} data-testid={`test-row-${row.parameter.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="font-bold text-[#111827] text-sm">{row.parameter}</div>
                  <div className="text-sm text-gray-500">{row.method}</div>
                  <div className="text-sm text-gray-500">{row.frequency}</div>
                  <div className="text-sm font-semibold text-orange-600">{row.min}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ASSURANCE STATEMENT */}
      <section className="bg-[#111827] py-16" data-testid="assurance-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-orange-500" />
                <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Our Promise</span>
              </div>
              <h2 className="font-display font-black text-4xl text-white uppercase leading-tight mb-6">
                Quality is Not<br />an Option —<br />
                <span className="text-orange-500">It's the Standard</span>
              </h2>
              <p className="text-gray-400 leading-relaxed">
                At EG Block, every product that leaves our factory has been tested, measured, and verified. We don't just claim compliance — we document it. Our accreditation by specialized research institutions means your project is backed by independently verified quality.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Shield, label: "100%", desc: "Batch testing coverage" },
                { icon: CheckCircle2, label: "ES", desc: "1292-2015 certified" },
                { icon: FlaskConical, label: "Lab", desc: "In-house testing facility" },
                { icon: Award, label: "28 Days", desc: "Cure before field use" },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="bg-white/5 border border-white/10 p-6 text-center" data-testid={`promise-item-${label.toLowerCase()}`}>
                  <Icon size={24} className="text-orange-500 mx-auto mb-3" />
                  <div className="font-display font-black text-3xl text-white mb-1">{label}</div>
                  <div className="text-gray-400 text-sm">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-12" data-testid="certificates-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-black text-3xl text-white uppercase">Need Certification Documents?</h3>
            <p className="text-orange-100 mt-1">Contact us to request official test reports for any product.</p>
          </div>
          <Link href="/contact">
            <button className="shrink-0 bg-white text-orange-500 hover:bg-gray-100 px-8 py-4 font-display font-black uppercase tracking-wider text-base transition-colors flex items-center gap-2" data-testid="request-docs-btn">
              Request Documents <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
