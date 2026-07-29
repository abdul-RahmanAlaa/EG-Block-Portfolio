import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Linkedin, Facebook, Instagram } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslation } from "react-i18next";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageHeader from "@/components/PageHeader";
import SectionIntro from "@/components/SectionIntro";
import { contactEmail, contactFormFields, contactLocations, phonesNumbers, quickContactPhone } from "@/data/contacts";

export default function Contact() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  const contactSchema = z.object({
    name: z.string().min(2),
    phone: z.string().min(8),
    email: z.string().email().or(z.literal("")),
    message: z.string().min(10),
  });
  type ContactForm = z.infer<typeof contactSchema>;

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", message: "" },
  });

  const socialLinks = [
    { href: "https://www.linkedin.com/company/egblock/", label: "LinkedIn", Icon: Linkedin, hoverClass: "hover:bg-[#0A66C2] hover:text-white" },
    { href: "https://www.instagram.com/egblock/", label: "Instagram", Icon: Instagram, hoverClass: "hover:bg-gradient-to-br hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#515BD4] hover:text-white" },
    { href: "https://www.facebook.com/egblock/", label: "Facebook", Icon: Facebook, hoverClass: "hover:bg-[#1877F2] hover:text-white " },
  ];

  function onSubmit(data: ContactForm) {
    console.log("Contact form submitted:", data);
    setSubmitted(true);
    form.reset();
  }

  return (
    <main className="pt-16 overflow-x-hidden">
      <PageHeader
        tag={t("contact.header.tag")}
        title={
          <>
            {t("contact.header.title1")}
            <br />
            <span className="text-primary">{t("contact.header.title2")}</span>
          </>
        }
        subtitle={t("contact.header.subtitle")}
        testId="contact-header"
        headingTestId="contact-heading"
      />

      {/* QUICK CONTACT BAR */}
      <section className="bg-primary py-5" data-testid="quick-contact-bar">
        {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <a
              href={`mailto:${contactEmail}`}
              className="flex items-center gap-3 text-white hover:text-primary/80 transition-colors"
              data-testid="quick-contact-email"
            >
              <Mail size={18} />
              <span className="font-bold">{contactEmail}</span>
            </a>
            <div className="hidden sm:block w-px h-6 bg-primary/60" />
            <a
              href={`tel:${quickContactPhone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 text-white hover:text-primary/80 transition-colors"
              data-testid="quick-contact-phone"
            >
              <Phone size={18} />
              <span className="font-bold" dir="ltr">
                {quickContactPhone}
              </span>
            </a>
            <div className="hidden sm:block w-px h-6 bg-primary/60" />
            <div className="flex items-center gap-3 text-white">
              <Clock size={18} />
              <span className="font-bold">{t("contact.quickBar.hours")}</span>
            </div>
          </div>
        </div> */}
      </section>

      {/* FORM + INFO */}
      <section className="bg-white py-16 lg:py-24" data-testid="contact-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* FORM */}
            <div id="quote-form" className="scroll-mt-24">
              <SectionIntro tag={t("contact.form.tag")} title={t("contact.form.title")} centered={false} className="mb-8" />
              {submitted ? (
                <div className="bg-green-50 border border-green-200 p-8 text-center" data-testid="success-message">
                  <CheckCircle2 size={40} className="text-green-500 mx-auto mb-4" />
                  <h3 className="font-heading font-semibold text-xl text-gray-900 uppercase mb-2">{t("contact.form.success.title")}</h3>
                  <p className="text-gray-500 text-sm mb-6">{t("contact.form.success.body")}</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-primary text-white px-6 py-3 font-body font-bold uppercase tracking-wider text-sm leading-none hover:bg-primary/90 transition-colors"
                    data-testid="send-another-btn">
                    {t("contact.form.success.another")}
                  </button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" data-testid="contact-form">
                    {contactFormFields.map(({ name, labelKey, placeholderKey, type }) => (
                      <FormField
                        key={name}
                        control={form.control}
                        name={name}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="block text-xs font-bold uppercase tracking-wider text-gray-600 rtl:text-right">{t(labelKey)}</FormLabel>
                            <FormControl>
                              <Input placeholder={t(placeholderKey)} type={type} {...field} className="border-gray-200 focus:border-primary rounded-none h-11" data-testid={`input-${name}`} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    ))}
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="block text-xs font-bold uppercase tracking-wider text-gray-600 rtl:text-right">{t("contact.form.message")}</FormLabel>
                          <FormControl>
                            <Textarea placeholder={t("contact.form.messagePlaceholder")} rows={5} {...field} className="border-gray-200 focus:border-primary rounded-none resize-none" data-testid="input-message" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white py-4 font-body font-bold uppercase tracking-wider text-base leading-none transition-colors"
                      data-testid="btn-submit">
                      <Send size={18} /> {t("contact.form.submit")}
                    </button>
                  </form>
                </Form>
              )}
            </div>

            {/* CONTACT INFO */}
            <div id="social-media">
              <SectionIntro tag={t("contact.info.tag")} centered={false} className="mb-8" />

              <div  className="space-y-4">
                <div className="rounded-2xl border border-gray-200 bg-linear-to-br from-gray-50 to-white p-12 shadow-sm">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      <Send size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-gray-900 uppercase tracking-wide">{t("contact.info.socialTitle")}</h3>
                      <p className="text-sm text-gray-500">{t("contact.info.socialDescription")}</p>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-1 ">
                    {socialLinks.map(({ href, label, Icon, hoverClass }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex items-center justify-center rounded-xl border border-gray-200 bg-white p-5 text-gray-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:shadow-md ${hoverClass}`}
                      >
                        <Icon className="h-auto w-10 transition-transform duration-300 group-hover:scale-110" />
                        <span className="sr-only">{label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm" data-testid="email-info">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <Mail size={18} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-gray-900 uppercase">{t("contact.info.email")}</h3>
                      <p className="p-2 text-sm text-gray-500">{t("contact.info.emailDescription")}</p>
                    </div>
                  </div>
                  <a href={`mailto:${contactEmail}`} className=" text-gray-700 hover:text-primary font-semibold transition-colors" data-testid="contact-email-link">
                    {contactEmail}
                  </a>
                </div>

                {/* <div className="rounded-2xl bg-primary p-6 text-white shadow-sm" data-testid="phone-list"> */}
                  {/* <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                      <Phone size={18} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-white uppercase tracking-wide">{t("contact.info.phones")}</h3>
                      <p className="text-sm text-white/80 mt-1">{t("contact.info.phoneDescription")}</p>
                    </div>
                  </div> */}

                  {/* <div className="space-y-2 mb-5">
                    {phonesNumbers.map((number) => (
                      <a key={number} href={`tel:${number.replace(/\s/g, "")}`} className="block text-sm font-semibold text-white/95 hover:text-white transition-colors" dir="ltr">
                        {number}
                      </a>
                    ))}
                  </div> */}

                  {/* <div className="border-t border-white/20 pt-4 flex items-start gap-2 text-sm text-white/90">
                    <Clock size={16} className="mt-0.5 shrink-0" />
                    <span>
                      {t("contact.info.hours")}: {t("contact.info.satToThu")} · {t("contact.info.satHours")}<br />
                      {t("contact.info.friday")}: {t("contact.info.fridayStatus")}
                    </span>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        {/* </div> */}
      </section>

      {/* LOCATIONS */}
      <section className="bg-gray-50 py-16 border-t border-gray-200" data-testid="locations-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro tag={t("contact.locations.tag")} title={t("contact.locations.title")} />
          <div className="grid sm:grid-cols-3 gap-4">
            {contactLocations.map(({ id: locId, type: locType, badge }) => {
              const isHQ = locType === "headOffice";
              return (
                <div key={locId} className="bg-white border border-gray-200 overflow-hidden group hover:border-primary/40 hover:shadow-lg transition-all duration-300" data-testid={`location-card-${locId}`}>
                  <div className={`px-5 py-4 ${isHQ ? "bg-primary" : "bg-gray-900"}`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-bold uppercase tracking-wider ${isHQ ? "text-primary-foreground" : "text-gray-500"}`}>{t(`contact.locations.${locType}`)}</span>
                      <span className={`text-xs font-bold border px-1.5 py-0.5 ${isHQ ? "border-primary-foreground text-primary-foreground" : "border-gray-700 text-gray-500"}`}>{badge}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-white text-lg uppercase">{t(`contact.locations.${locId}.name`)}</h3>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start gap-3">
                      <MapPin size={15} className="text-primary mt-0.5 shrink-0" />
                      <p className="text-sm text-gray-500 leading-[1.8] whitespace-pre-line font-body">{t(`contact.locations.${locId}.address`)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
