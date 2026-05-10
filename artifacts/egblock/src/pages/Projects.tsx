import { Link } from "wouter";
import { Building2, ArrowRight, MapPin } from "lucide-react";
import { projects, contractors } from "@/data/projects";

const sectorColors: Record<string, string> = {
  residential: "bg-blue-50 text-blue-600 border-blue-100",
  commercial: "bg-purple-50 text-purple-600 border-purple-100",
  hospitality: "bg-amber-50 text-amber-600 border-amber-100",
  infrastructure: "bg-green-50 text-green-600 border-green-100",
  "mixed-use": "bg-orange-50 text-orange-600 border-orange-100",
};

export default function Projects() {
  const grouped = contractors.map(contractor => ({
    contractor,
    projects: projects.filter(p => p.contractor === contractor),
  })).filter(g => g.projects.length > 0);

  return (
    <main className="pt-16 overflow-x-hidden">
      {/* HEADER */}
      <section className="bg-[#0d1420] py-20 lg:py-28 relative overflow-hidden" data-testid="projects-header">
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
            <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Delivered Projects</span>
          </div>
          <h1 className="font-display font-black text-5xl lg:text-7xl text-white uppercase leading-tight mb-6" data-testid="projects-heading">
            Our Work<br />
            <span className="text-orange-500">Across Egypt</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            EG Block has proudly supplied construction materials to Egypt's most prestigious real-estate, commercial, and infrastructure projects, working alongside the nation's top contractors.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-orange-500" data-testid="projects-stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-orange-400">
            {[
              { value: "30+", label: "Delivered Projects" },
              { value: "16", label: "Contractors Served" },
              { value: "4", label: "Egyptian Governorates" },
              { value: "10+", label: "Years of Partnership" },
            ].map(stat => (
              <div key={stat.label} className="text-center py-2" data-testid={`projects-stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="font-display font-black text-4xl lg:text-5xl text-white">{stat.value}</div>
                <div className="text-orange-100 text-sm font-semibold uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS BY CONTRACTOR */}
      <section className="bg-white py-16 lg:py-24" data-testid="projects-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">By Contractor</span>
              <div className="h-px w-8 bg-orange-500" />
            </div>
            <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111827] uppercase">
              Partner Companies
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {grouped.map(({ contractor, projects: contractorProjects }) => (
              <div
                key={contractor}
                className="border border-gray-200 overflow-hidden group hover:border-orange-500/40 hover:shadow-lg transition-all duration-300"
                data-testid={`contractor-card-${contractor.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {/* Contractor header */}
                <div className="bg-[#111827] px-5 py-4 flex items-center gap-3">
                  <div className="w-9 h-9 bg-orange-500/10 border border-orange-500/20 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300">
                    <Building2 size={16} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white text-base uppercase leading-tight">{contractor}</h3>
                    <p className="text-gray-500 text-xs">
                      {contractorProjects.length} project{contractorProjects.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>

                {/* Projects list */}
                <div className="p-4 space-y-2">
                  {contractorProjects.map(project => (
                    <div key={project.id} className="flex items-center justify-between gap-3 py-2 border-b border-gray-50 last:border-0" data-testid={`project-item-${project.id}`}>
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0" />
                        <span className="text-sm font-semibold text-gray-700 truncate">{project.projectName}</span>
                      </div>
                      <span className={`shrink-0 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 border ${sectorColors[project.sector]}`}>
                        {project.sector.replace(/-/g, ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALL PROJECTS TABLE */}
      <section className="bg-gray-50 py-16 border-t border-gray-200" data-testid="all-projects-table">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Full List</span>
            </div>
            <h2 className="font-display font-black text-3xl text-[#111827] uppercase">All Delivered Projects</h2>
          </div>

          <div className="bg-white border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-3 bg-[#111827] px-5 py-3">
              <div className="text-xs font-bold uppercase text-gray-400 tracking-wider">Contractor</div>
              <div className="text-xs font-bold uppercase text-gray-400 tracking-wider">Project</div>
              <div className="text-xs font-bold uppercase text-gray-400 tracking-wider">Sector</div>
            </div>
            <div className="divide-y divide-gray-100">
              {projects.map((project, idx) => (
                <div
                  key={project.id}
                  className={`grid grid-cols-3 px-5 py-3.5 items-center ${idx % 2 === 1 ? "bg-gray-50/50" : ""}`}
                  data-testid={`project-row-${project.id}`}
                >
                  <div className="text-sm font-semibold text-gray-700">{project.contractor}</div>
                  <div className="text-sm font-bold text-[#111827]">{project.projectName}</div>
                  <div>
                    <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 border ${sectorColors[project.sector]}`}>
                      {project.sector.replace(/-/g, ' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#111827] py-16" data-testid="projects-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-black text-4xl text-white uppercase mb-4">
            Let's Build Your Next Project Together
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">
            Join Egypt's leading contractors in trusting EG Block for your construction materials needs.
          </p>
          <Link href="/contact">
            <button className="flex items-center gap-3 mx-auto bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 font-display font-black uppercase tracking-wider text-base transition-colors" data-testid="projects-contact-btn">
              Contact Us Today <ArrowRight size={18} />
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
