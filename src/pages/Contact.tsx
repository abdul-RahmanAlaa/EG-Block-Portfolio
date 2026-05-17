import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslation } from "react-i18next";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageHeader from "@/components/PageHeader";
import SectionIntro from "@/components/SectionIntro";
import phonesNumbers from "@/data/contacts";

const locationIds = ["hq", "badr", "giza"] as const;
type LocationId = (typeof locationIds)[number];
const locationTypes: Record<LocationId, "headOffice" | "factory"> = {
  hq: "headOffice",
  badr: "factory",
  giza: "factory",
};
const locationBadges: Record<LocationId, string> = {
  hq: "HQ",
  badr: "FAC",
  giza: "FAC",
};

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

  function onSubmit(data: ContactForm) {
    console.log("Contact form submitted:", data);
    setSubmitted(true);
    form.reset();
  }

  const formFields = [
    {
      name: "name" as const,
      label: t("contact.form.name"),
      placeholder: t("contact.form.namePlaceholder"),
      type: "text",
    },
    {
      name: "phone" as const,
      label: t("contact.form.phone"),
      placeholder: t("contact.form.phonePlaceholder"),
      type: "tel",
    },
    {
      name: "email" as const,
      label: t("contact.form.email"),
      placeholder: t("contact.form.emailPlaceholder"),
      type: "email",
    },
  ];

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <a
              href="mailto:info@egblock.com"
              className="flex items-center gap-3 text-white hover:text-primary/80 transition-colors"
              data-testid="quick-contact-email"
            >
              <Mail size={18} />
              <span className="font-bold">info@egblock.com</span>
            </a>
            <div className="hidden sm:block w-px h-6 bg-primary/60" />
            <a
              href="tel:01009787330"
              className="flex items-center gap-3 text-white hover:text-primary/80 transition-colors"
              data-testid="quick-contact-phone"
            >
              <Phone size={18} />
              <span className="font-bold" dir="ltr">
                010 0978 7330
              </span>
            </a>
            <div className="hidden sm:block w-px h-6 bg-primary/60" />
            <div className="flex items-center gap-3 text-white">
              <Clock size={18} />
              <span className="font-bold">{t("contact.quickBar.hours")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="bg-white py-16 lg:py-24" data-testid="contact-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* FORM */}
            <div id="quote-form" className="scroll-mt-24">
              <SectionIntro
                tag={t("contact.form.tag")}
                title={t("contact.form.title")}
                centered={false}
                className="mb-8"
              />
              {submitted ? (
                <div
                  className="bg-green-50 border border-green-200 p-8 text-center"
                  data-testid="success-message"
                >
                  <CheckCircle2
                    size={40}
                    className="text-green-500 mx-auto mb-4"
                  />
                  <h3 className="font-display font-bold text-xl text-gray-900 uppercase mb-2">
                    {t("contact.form.success.title")}
                  </h3>
                  <p className="text-gray-500 text-sm mb-6">
                    {t("contact.form.success.body")}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-primary text-white px-6 py-3 font-display font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors"
                    data-testid="send-another-btn"
                  >
                    {t("contact.form.success.another")}
                  </button>
                </div>
              ) : (
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-5"
                    data-testid="contact-form"
                  >
                    {formFields.map(({ name, label, placeholder, type }) => (
                      <FormField
                        key={name}
                        control={form.control}
                        name={name}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="block text-xs font-bold uppercase tracking-wider text-gray-600 rtl:text-right">
                              {label}
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder={placeholder}
                                type={type}
                                {...field}
                                className="border-gray-200 focus:border-primary rounded-none h-11"
                                data-testid={`input-${name}`}
                              />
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
                          <FormLabel className="block text-xs font-bold uppercase tracking-wider text-gray-600 rtl:text-right">
                            {t("contact.form.message")}
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder={t("contact.form.messagePlaceholder")}
                              rows={5}
                              {...field}
                              className="border-gray-200 focus:border-primary rounded-none resize-none"
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white py-4 font-display font-black uppercase tracking-wider text-base transition-colors"
                      data-testid="btn-submit"
                    >
                      <Send size={18} /> {t("contact.form.submit")}
                    </button>
                  </form>
                </Form>
              )}
            </div>

            {/* CONTACT INFO */}
            <div>
              <SectionIntro
                tag={t("contact.info.tag")}
                title={t("contact.info.title")}
                centered={false}
                className="mb-8"
              />

              <div
                className="bg-gray-50 border border-gray-100 p-6 mb-5"
                data-testid="phone-list"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 bg-primary flex items-center justify-center">
                    <Phone size={16} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 uppercase">
                    {t("contact.info.phones")}
                  </h3>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  {phonesNumbers.map((phone, i) => (
                    <a
                      key={i}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="text-gray-600 hover:text-primary font-semibold text-sm transition-colors"
                      data-testid={`phone-${i}`}
                      dir="ltr"
                    >
                      - {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div
                className="bg-gray-50 border border-gray-100 p-6 mb-5"
                data-testid="email-info"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 bg-primary flex items-center justify-center">
                    <Mail size={16} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 uppercase">
                    {t("contact.info.email")}
                  </h3>
                </div>
                <a
                  href="mailto:info@egblock.com"
                  className="text-gray-600 hover:text-primary font-semibold transition-colors"
                  data-testid="contact-email-link"
                >
                  info@egblock.com
                </a>
              </div>

              <div className="bg-primary p-6" data-testid="working-hours">
                <div className="flex items-center gap-3 mb-3">
                  <Clock size={18} className="text-white" />
                  <h3 className="font-display font-bold text-white uppercase">
                    {t("contact.info.hours")}
                  </h3>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-primary/20">
                      {t("contact.info.satToThu")}
                    </span>
                    <span className="text-white font-bold">
                      {t("contact.info.satHours")}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-primary/20">
                      {t("contact.info.friday")}
                    </span>
                    <span className="text-white font-bold">
                      {t("contact.info.fridayStatus")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section
        className="bg-gray-50 py-16 border-t border-gray-200"
        data-testid="locations-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro
            tag={t("contact.locations.tag")}
            title={t("contact.locations.title")}
          />
          <div className="grid sm:grid-cols-3 gap-4">
            {locationIds.map((locId) => {
              const locType = locationTypes[locId];
              const badge = locationBadges[locId];
              const isHQ = locType === "headOffice";
              return (
                <div
                  key={locId}
                  className="bg-white border border-gray-200 overflow-hidden group hover:border-primary/40 hover:shadow-lg transition-all duration-300"
                  data-testid={`location-card-${locId}`}
                >
                  <div
                    className={`px-5 py-4 ${isHQ ? "bg-primary" : "bg-gray-900"}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${isHQ ? "text-primary-foreground" : "text-gray-500"}`}
                      >
                        {t(`contact.locations.${locType}`)}
                      </span>
                      <span
                        className={`text-xs font-bold border px-1.5 py-0.5 ${isHQ ? "border-primary-foreground text-primary-foreground" : "border-gray-700 text-gray-500"}`}
                      >
                        {badge}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-white text-lg uppercase">
                      {t(`contact.locations.${locId}.name`)}
                    </h3>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start gap-3">
                      <MapPin
                        size={15}
                        className="text-primary mt-0.5 shrink-0"
                      />
                      <p className="text-sm text-gray-500 leading-relaxed whitespace-pre-line">
                        {t(`contact.locations.${locId}.address`)}
                      </p>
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
