import { Link } from "wouter";
import { Shield, CheckCircle2, FlaskConical, FileCheck, Award, Microscope, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { LucideIcon } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SectionIntro from "@/components/SectionIntro";

const certMeta: { id: string; icon: LucideIcon }[] = [
  { id: "cert-1", icon: FileCheck },
  { id: "cert-2", icon: Microscope },
  { id: "cert-3", icon: FlaskConical },
  { id: "cert-4", icon: Award },
];

const qualityBadges = [
  { labelKey: "badges.egyptianStandards", codeKey: "badges.perBatch", code: "ES 1292-2015" },
  { labelKey: "badges.qualityTested",     codeKey: "badges.perBatch" },
  { labelKey: "badges.certifiedMaterials", codeKey: "badges.portlandCement" },
  { labelKey: "badges.productionCertified", codeKey: "badges.turkishMachinery" },
];

export default function Certificates() {
  const { t } = useTranslation();

  const promiseItems = [
    { icon: Shield,       label: "100%",     desc: t("certificates.promise.batchCoverage") },
    { icon: CheckCircle2, label: "ES",       desc: t("certificates.promise.certifiedLabel") },
    { icon: FlaskConical, label: t("certificates.cards.tag").slice(0, 3), desc: t("certificates.promise.labFacility") },
    { icon: Award,        label: "28",       desc: t("certificates.promise.cureTime") },
  ];

  const testingMatrix: { parameter: string; method: string; frequency: string; min: string }[] =
    t("certificates.testingMatrix", { returnObjects: true }) as typeof testingMatrix;

  return (
    <main className="pt-16 overflow-x-hidden">
      <PageHeader
        tag={t("certificates.header.tag")}
        title={<>{t("certificates.header.title1")}<br /><span className="text-orange-500">{t("certificates.header.title2")}</span></>}
        subtitle={t("certificates.header.subtitle")}
        testId="certificates-header"
        headingTestId="certificates-heading"
      />

      {/* BADGES */}
      <section className="bg-orange-500 py-8" data-testid="quality-badges">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-12">
            {qualityBadges.map(({ labelKey, codeKey, code }) => (
              <div key={labelKey} className="flex items-center gap-3 text-white" data-testid="quality-badge">
                <Shield size={20} className="text-orange-100" />
                <div>
                  <div className="font-display font-bold text-sm uppercase tracking-wider">{t(`certificates.${labelKey}`)}</div>
                  <div className="text-orange-200 text-xs">{code || t(`certificates.${codeKey}`)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATE CARDS */}
      <section className="bg-white py-16 lg:py-24" data-testid="certificate-cards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro tag={t("certificates.cards.tag")} title={t("certificates.cards.title")} />
          <div className="grid sm:grid-cols-2 gap-6">
            {certMeta.map(({ id, icon: Icon }) => {
              const tests: string[] = t(`certificates.certData.${id}.tests`, { returnObjects: true }) as string[];
              return (
                <div key={id} className="border border-gray-200 overflow-hidden group hover:border-orange-500/40 hover:shadow-lg transition-all duration-300" data-testid={`cert-card-${id}`}>
                  <div className="bg-gray-900 px-6 py-5 flex items-start gap-4 rtl:flex-row-reverse">
                    <div className="w-11 h-11 bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 group-hover:bg-orange-500 transition-colors duration-300">
                      <Icon size={20} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <div className="text-orange-500 text-xs font-bold uppercase tracking-wider mb-1">{t(`certificates.certData.${id}.code`)}</div>
                      <h3 className="font-display font-bold text-white text-xl uppercase leading-tight">{t(`certificates.certData.${id}.title`)}</h3>
                      <div className="text-gray-500 text-xs mt-1">{t(`certificates.certData.${id}.issuer`)}</div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-500 text-sm leading-relaxed mb-5">{t(`certificates.certData.${id}.description`)}</p>
                    <div className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-3">{t("certificates.cards.testsCovered")}</div>
                    <div className="grid grid-cols-2 gap-2">
                      {tests.map((test) => (
                        <div key={test} className="flex items-center gap-2 rtl:flex-row-reverse" data-testid="cert-test">
                          <CheckCircle2 size={14} className="text-orange-500 shrink-0" />
                          <span className="text-sm text-gray-600">{test}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTING MATRIX */}
      <section className="bg-gray-50 py-16 border-t border-gray-200" data-testid="testing-table">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro tag={t("certificates.matrix.tag")} title={t("certificates.matrix.title")} centered={false} className="mb-10" />
          <div className="bg-white border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-4 bg-gray-900 px-5 py-3 gap-4">
              {[t("certificates.matrix.parameter"), t("certificates.matrix.method"), t("certificates.matrix.frequency"), t("certificates.matrix.requirement")].map((h) => (
                <div key={h} className="text-xs font-bold uppercase text-gray-400 tracking-wider">{h}</div>
              ))}
            </div>
            <div className="divide-y divide-gray-100">
              {testingMatrix.map((row, idx) => (
                <div key={idx} className={`grid grid-cols-4 px-5 py-4 gap-4 items-start ${idx % 2 === 1 ? "bg-gray-50/50" : ""}`} data-testid="test-row">
                  <div className="font-bold text-gray-900 text-sm">{row.parameter}</div>
                  <div className="text-sm text-gray-500">{row.method}</div>
                  <div className="text-sm text-gray-500">{row.frequency}</div>
                  <div className="text-sm font-semibold text-orange-600">{row.min}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROMISE */}
      <section className="bg-gray-900 py-16" data-testid="assurance-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SectionIntro
              tag={t("certificates.promise.tag")}
              title={<>{t("certificates.promise.title1")}<br /><span className="text-orange-500">{t("certificates.promise.title2")}</span></>}
              description={t("certificates.promise.description")}
              centered={false}
              dark
              className="mb-0"
            />
            <div className="grid grid-cols-2 gap-4">
              {promiseItems.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="bg-white/5 border border-white/10 p-6 text-center" data-testid="promise-item">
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
            <h3 className="font-display font-black text-3xl text-white uppercase">{t("certificates.cta.title")}</h3>
            <p className="text-orange-100 mt-1">{t("certificates.cta.subtitle")}</p>
          </div>
          <Link href="/contact">
            <button className="shrink-0 bg-white text-orange-500 hover:bg-gray-100 px-8 py-4 font-display font-black uppercase tracking-wider text-base transition-colors flex items-center gap-2 rtl:flex-row-reverse" data-testid="request-docs-btn">
              {t("certificates.cta.btn")} <ArrowRight size={16} className="rtl:rotate-180" />
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
