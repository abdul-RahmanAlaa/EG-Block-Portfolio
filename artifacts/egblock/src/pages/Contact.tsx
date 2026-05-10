import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

const locations = [
  {
    id: "nasr-city",
    type: "Head Office",
    name: "Nasr City HQ",
    address: "13 Abd Elhamid Lotfy St, Last Makram Ebeid\nIn front of Hours School\nNasr City, Cairo",
    badge: "HQ",
  },
  {
    id: "badr-city",
    type: "Factory",
    name: "Badr City Factory",
    address: "Industrial Area\n800 Acres Area — Plot 3 & Plot 4\nBadr City",
    badge: "FAC",
  },
  {
    id: "10-ramadan",
    type: "Factory",
    name: "10th of Ramadan",
    address: "Industrial Zone\n710 Acres — Plot 50 & Plot 51\n10th of Ramadan City",
    badge: "FAC",
  },
  {
    id: "6-october",
    type: "Factory",
    name: "6th of October",
    address: "Mariouteya Axis\nWhite Road\n6th of October City",
    badge: "FAC",
  },
];

const phones = [
  "010 0978 7330",
  "011 1647 7771",
  "011 8555 420",
  "012 2327 2829",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", message: "" },
  });

  function onSubmit(data: ContactForm) {
    console.log("Contact form submitted:", data);
    setSubmitted(true);
    form.reset();
  }

  return (
    <main className="pt-16 overflow-x-hidden">
      {/* HEADER */}
      <section className="bg-[#0d1420] py-20 lg:py-28 relative overflow-hidden" data-testid="contact-header">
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
            <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Get In Touch</span>
          </div>
          <h1 className="font-display font-black text-5xl lg:text-7xl text-white uppercase leading-tight mb-6" data-testid="contact-heading">
            Contact<br />
            <span className="text-orange-500">EG Block</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Ready to start your project? Our team is available to discuss specifications, pricing, delivery schedules, and bulk orders across all Egyptian governorates.
          </p>
        </div>
      </section>

      {/* QUICK CONTACT BAR */}
      <section className="bg-orange-500 py-5" data-testid="quick-contact-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <a href="mailto:info@egblock.com" className="flex items-center gap-3 text-white hover:text-orange-100 transition-colors" data-testid="quick-contact-email">
              <Mail size={18} />
              <span className="font-bold">info@egblock.com</span>
            </a>
            <div className="hidden sm:block w-px h-6 bg-orange-400" />
            <a href="tel:01009787330" className="flex items-center gap-3 text-white hover:text-orange-100 transition-colors" data-testid="quick-contact-phone">
              <Phone size={18} />
              <span className="font-bold">010 0978 7330</span>
            </a>
            <div className="hidden sm:block w-px h-6 bg-orange-400" />
            <div className="flex items-center gap-3 text-white">
              <Clock size={18} />
              <span className="font-bold">Sat – Thu, 8am – 6pm</span>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="bg-white py-16 lg:py-24" data-testid="contact-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* FORM */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-orange-500" />
                <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Send a Message</span>
              </div>
              <h2 className="font-display font-black text-3xl text-[#111827] uppercase mb-8">Get a Quote</h2>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 p-8 text-center" data-testid="success-message">
                  <CheckCircle2 size={40} className="text-green-500 mx-auto mb-4" />
                  <h3 className="font-display font-bold text-xl text-[#111827] uppercase mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm mb-6">Thank you for contacting EG Block. Our team will get back to you within 24 hours.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-orange-500 text-white px-6 py-3 font-display font-bold uppercase tracking-wider text-sm hover:bg-orange-600 transition-colors"
                    data-testid="send-another-btn"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" data-testid="contact-form">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold uppercase tracking-wider text-gray-600">Full Name *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your full name"
                              {...field}
                              className="border-gray-200 focus:border-orange-500 rounded-none h-11"
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold uppercase tracking-wider text-gray-600">Phone Number *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="010 XXXX XXXX"
                              type="tel"
                              {...field}
                              className="border-gray-200 focus:border-orange-500 rounded-none h-11"
                              data-testid="input-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold uppercase tracking-wider text-gray-600">Email Address</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="your@email.com (optional)"
                              type="email"
                              {...field}
                              className="border-gray-200 focus:border-orange-500 rounded-none h-11"
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold uppercase tracking-wider text-gray-600">Message *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe your project, required products, quantities, and any specific requirements..."
                              rows={5}
                              {...field}
                              className="border-gray-200 focus:border-orange-500 rounded-none resize-none"
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white py-4 font-display font-black uppercase tracking-wider text-base transition-colors group"
                      data-testid="btn-submit"
                    >
                      <Send size={18} />
                      Send Message
                    </button>
                  </form>
                </Form>
              )}
            </div>

            {/* CONTACT INFO */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-orange-500" />
                <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Contact Info</span>
              </div>
              <h2 className="font-display font-black text-3xl text-[#111827] uppercase mb-8">Reach Us Directly</h2>

              {/* Phones */}
              <div className="bg-gray-50 border border-gray-100 p-6 mb-5" data-testid="phone-list">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 bg-orange-500 flex items-center justify-center">
                    <Phone size={16} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-[#111827] uppercase">Phone Numbers</h3>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {phones.map((phone, i) => (
                    <a
                      key={i}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="text-gray-600 hover:text-orange-500 font-semibold text-sm transition-colors"
                      data-testid={`phone-${i}`}
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="bg-gray-50 border border-gray-100 p-6 mb-5" data-testid="email-info">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 bg-orange-500 flex items-center justify-center">
                    <Mail size={16} className="text-white" />
                  </div>
                  <h3 className="font-display font-bold text-[#111827] uppercase">Email</h3>
                </div>
                <a
                  href="mailto:info@egblock.com"
                  className="text-gray-600 hover:text-orange-500 font-semibold transition-colors"
                  data-testid="contact-email-link"
                >
                  info@egblock.com
                </a>
              </div>

              {/* Working Hours */}
              <div className="bg-orange-500 p-6 mb-5" data-testid="working-hours">
                <div className="flex items-center gap-3 mb-3">
                  <Clock size={18} className="text-white" />
                  <h3 className="font-display font-bold text-white uppercase">Working Hours</h3>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-orange-100">Saturday – Thursday</span>
                    <span className="text-white font-bold">8:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-orange-100">Friday</span>
                    <span className="text-white font-bold">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="bg-gray-50 py-16 border-t border-gray-200" data-testid="locations-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Locations</span>
              <div className="h-px w-8 bg-orange-500" />
            </div>
            <h2 className="font-display font-black text-4xl text-[#111827] uppercase">
              Our Offices & Factories
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="bg-white border border-gray-200 overflow-hidden group hover:border-orange-500/40 hover:shadow-lg transition-all duration-300"
                data-testid={`location-card-${loc.id}`}
              >
                <div className={`px-5 py-4 ${loc.type === "Head Office" ? "bg-orange-500" : "bg-[#111827]"}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-bold uppercase tracking-wider ${loc.type === "Head Office" ? "text-orange-100" : "text-gray-500"}`}>
                      {loc.type}
                    </span>
                    <span className={`text-xs font-bold border px-1.5 py-0.5 ${loc.type === "Head Office" ? "border-orange-300 text-orange-100" : "border-gray-700 text-gray-500"}`}>
                      {loc.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-white text-lg uppercase">{loc.name}</h3>
                </div>
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <MapPin size={15} className="text-orange-500 mt-0.5 shrink-0" />
                    <p className="text-sm text-gray-500 leading-relaxed whitespace-pre-line">{loc.address}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
