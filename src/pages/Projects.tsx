import { Link } from "wouter";
import { Building2, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { projects, contractors } from "@/data/projects";
import PageHeader from "@/components/PageHeader";
import SectionIntro from "@/components/SectionIntro";
import StatsBar from "@/components/StatsBar";

export default function Projects() {
  const { t } = useTranslation();

  const projectStats = [
    { value: "30+", label: t("projects.stats.projects") },
    { value: "16",  label: t("projects.stats.contractors") },
    { value: "4",   label: t("projects.stats.governorates") },
    { value: "10+", label: t("projects.stats.partnership") },
  ];

  const sectorColors: Record<string, string> = {
    residential:    "bg-blue-50 text-blue-600 border-blue-100",
    commercial:     "bg-purple-50 text-purple-600 border-purple-100",
    hospitality:    "bg-amber-50 text-amber-600 border-amber-100",
    infrastructure: "bg-green-50 text-green-600 border-green-100",
    "mixed-use":    "bg-primary/5 text-primary border-primary/10",
  };

  const grouped = contractors
    .map((contractor) => ({ contractor, projects: projects.filter((p) => p.contractor === contractor) }))
    .filter((g) => g.projects.length > 0);
  const contractorName = (contractor: string) =>
    t(`projectData.contractors.${contractor}`, { defaultValue: contractor });
  const projectName = (id: string, fallback: string) =>
    t(`projectData.projects.${id}.name`, { defaultValue: fallback });
  const projectLocation = (id: string) =>
    t(`projectData.projects.${id}.location`, { defaultValue: "" });

  return (
    <main className="pt-16 overflow-x-hidden">
      <PageHeader
        tag={t("projects.header.tag")}
        title={<>{t("projects.header.title1")}<br /><span className="text-primary">{t("projects.header.title2")}</span></>}
        subtitle={t("projects.header.subtitle")}
        testId="projects-header"
        headingTestId="projects-heading"
      />

      <StatsBar stats={projectStats} testId="projects-stats" />

      {/* BY CONTRACTOR */}
      <section className="bg-white py-16 lg:py-24" data-testid="projects-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro tag={t("projects.byContractor.tag")} title={t("projects.byContractor.title")} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {grouped.map(({ contractor, projects: cps }) => (
              <div key={contractor} className="border border-gray-200 overflow-hidden group hover:border-primary/40 hover:shadow-lg transition-all duration-300" data-testid={`contractor-card-${contractor.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="bg-gray-900 px-5 py-4 flex items-center gap-3  ">
                  <div className="w-9 h-9 bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Building2 size={16} className="text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white text-base uppercase leading-tight">{contractorName(contractor)}</h3>
                    <p className="text-gray-500 text-xs">
                      {t(cps.length === 1 ? "projects.byContractor.projectCount_one" : "projects.byContractor.projectCount_other", { count: cps.length })}
                    </p>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  {cps.map((project) => (
                    <div key={project.id} className="flex items-center justify-between gap-3 py-2 border-b border-gray-50 last:border-0  " data-testid={`project-item-${project.id}`}>
                      <div className="flex items-center gap-2 min-w-0  ">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                        <div className="min-w-0">
                          <span className="block text-sm font-semibold text-gray-700 truncate">{projectName(project.id, project.projectName)}</span>
                          {projectLocation(project.id) && (
                            <span className="block text-xs text-gray-400 truncate">{projectLocation(project.id)}</span>
                          )}
                        </div>
                      </div>
                      <span className={`shrink-0 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 border ${sectorColors[project.sector]}`}>
                        {t(`projects.sectors.${project.sector}`)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL TABLE */}
      <section className="bg-gray-50 py-16 border-t border-gray-200" data-testid="all-projects-table">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro tag={t("projects.fullList.tag")} title={t("projects.fullList.title")} centered={false} className="mb-8" />
          <div className="bg-white border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-3 bg-gray-900 px-5 py-3 rtl:flex  ">
              {[t("projects.fullList.contractor"), t("projects.fullList.project"), t("projects.fullList.sector")].map((h) => (
                <div key={h} className="text-xs font-bold uppercase text-gray-400 tracking-wider">{h}</div>
              ))}
            </div>
            <div className="divide-y divide-gray-100">
              {projects.map((project, idx) => (
                <div key={project.id} className={`grid grid-cols-3 px-5 py-3.5 items-center ${idx % 2 === 1 ? "bg-gray-50/50" : ""}`} data-testid={`project-row-${project.id}`}>
                  <div className="text-sm font-semibold text-gray-700">{contractorName(project.contractor)}</div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">{projectName(project.id, project.projectName)}</div>
                    {projectLocation(project.id) && (
                      <div className="text-xs text-gray-400 mt-0.5">{projectLocation(project.id)}</div>
                    )}
                  </div>
                  <div>
                    <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 border ${sectorColors[project.sector]}`}>
                      {t(`projects.sectors.${project.sector}`)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-16" data-testid="projects-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-black text-4xl text-white uppercase mb-4">{t("projects.cta.title")}</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">{t("projects.cta.subtitle")}</p>
          <Link href="/contact">
            <button className="flex items-center gap-3 mx-auto bg-primary hover:bg-primary/90 text-white px-10 py-4 font-display font-black uppercase tracking-wider text-base transition-colors  " data-testid="projects-contact-btn">
              {t("projects.cta.btn")} <ArrowRight size={18} className="rtl:rotate-180" />
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
