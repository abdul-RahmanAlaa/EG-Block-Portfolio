import { Link } from "wouter";
import { Shield, Truck, Award, Factory, Target, Eye, CheckCircle2, ArrowRight, Globe, Users, Clock, Wrench } from "lucide-react";
import { useTranslation } from "react-i18next";
import PageHeader from "@/components/PageHeader";
import SectionIntro from "@/components/SectionIntro";
import StatsBar from "@/components/StatsBar";

export default function About() {
  const { t } = useTranslation();

  const aboutStats = [
    { value: "10+", label: t("about.stats.years"),       icon: Clock },
    { value: "3",   label: t("about.stats.companies"),   icon: Factory },
    { value: "4",   label: t("about.stats.categories"),  icon: Wrench },
    { value: "30+", label: t("about.stats.contractors"), icon: Users },
  ];

  const milestones = [
    { year: "2014", event: t("about.milestones.2014") },
    { year: "2016", event: t("about.milestones.2016") },
    { year: "2018", event: t("about.milestones.2018") },
    { year: "2020", event: t("about.milestones.2020") },
    { year: "2023", event: t("about.milestones.2023") },
  ];

  const coreValues: string[] = t("about.values", { returnObjects: true }) as string[];

  const whyChooseUs = [
    { icon: Factory, key: "turkishMachinery" },
    { icon: Shield,  key: "certifiedStandards" },
    { icon: Truck,   key: "nationwideFleet" },
    { icon: Award,   key: "provenTrack" },
    { icon: Globe,   key: "internationalStandards" },
    { icon: Users,   key: "expertTeam" },
  ];

  return (
    <main className="pt-16 overflow-x-hidden">
      <PageHeader
        tag={t("about.header.tag")}
        title={<>{t("about.header.line1")}<br /><span className="text-orange-500">{t("about.header.line2")}</span></>}
        subtitle={t("about.header.subtitle")}
        testId="about-header"
        headingTestId="about-heading"
      />

      <StatsBar stats={aboutStats} testId="about-stats" />

      {/* COMPANY INTRO */}
      <section className="bg-white py-20 lg:py-28" data-testid="company-intro">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionIntro
                tag={t("about.story.tag")}
                title={<>{t("about.story.title1")}<br /><span className="text-orange-500">{t("about.story.title2")}</span></>}
                centered={false}
                className="mb-6"
              />
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>{t("about.story.body1")}</p>
                <p>{t("about.story.body2")}</p>
                <p>{t("about.story.body3")}</p>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <div className="flex items-center gap-3 mb-8 rtl:flex-row-reverse rtl:justify-end">
                <div className="h-px w-8 bg-orange-500" />
                <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">{t("about.journey.tag")}</span>
              </div>
              <div className="relative">
                <div className="absolute start-6 top-0 bottom-0 w-px bg-gray-200" />
                <div className="space-y-8">
                  {milestones.map((m, idx) => (
                    <div key={m.year} className="flex gap-6 relative rtl:flex-row-reverse" data-testid={`milestone-${idx}`}>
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
          <SectionIntro tag={t("about.direction.tag")} title={t("about.direction.title")} />
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-gray-900 p-10 lg:p-12 relative overflow-hidden group" data-testid="vision-card">
              <div className="absolute top-0 end-0 w-40 h-40 bg-orange-500/5 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
                  <Eye size={22} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display font-black text-3xl text-white uppercase mb-4">{t("about.vision.title")}</h3>
                <p className="text-gray-400 leading-relaxed text-base">{t("about.vision.text")}</p>
              </div>
            </div>
            <div className="bg-orange-500 p-10 lg:p-12 relative overflow-hidden group" data-testid="mission-card">
              <div className="absolute top-0 end-0 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/10 border border-white/20 flex items-center justify-center mb-6 group-hover:bg-white transition-colors duration-300">
                  <Target size={22} className="text-white group-hover:text-orange-500 transition-colors duration-300" />
                </div>
                <h3 className="font-display font-black text-3xl text-white uppercase mb-4">{t("about.mission.title")}</h3>
                <p className="text-orange-100 leading-relaxed text-base">{t("about.mission.text")}</p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {coreValues.map((value, i) => (
              <div key={i} className="flex items-start gap-3 bg-white border border-gray-100 p-4" data-testid={`value-item-${i}`}>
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
          <SectionIntro tag={t("about.advantages.tag")} title={t("about.advantages.title")} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map(({ icon: Icon, key }) => (
              <div key={key} className="border border-gray-200 p-8 group hover:border-orange-500/40 hover:shadow-lg transition-all duration-300" data-testid={`why-item-${key}`}>
                <div className="w-12 h-12 bg-orange-500/10 flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
                  <Icon size={22} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display font-bold text-xl text-gray-900 uppercase mb-3">{t(`about.why.${key}.title`)}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t(`about.why.${key}.desc`)}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/contact">
              <button className="flex items-center gap-3 mx-auto bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 font-display font-black uppercase tracking-wider text-base transition-colors rtl:flex-row-reverse" data-testid="about-cta-btn">
                {t("about.ctaBtn")} <ArrowRight size={18} className="rtl:rotate-180" />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
