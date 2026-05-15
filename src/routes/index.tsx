import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import heroOffice from "@/assets/hero-office.jpg";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Naam is verplicht").max(100),
  email: z.string().trim().email("Ongeldig e-mailadres").max(255),
  company: z.string().trim().min(1, "Bedrijfsnaam is verplicht").max(150),
  message: z.string().trim().min(5, "Bericht is te kort").max(2000),
});

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Practice Finance — Boekhouder & Administratiekantoor Amsterdam" },
      {
        name: "description",
        content:
          "Practice Finance verzorgt op interim zzp-basis uw volledige financiële administratie. Boekhouder in Amsterdam, KVK 56790414.",
      },
      { property: "og:title", content: "Practice Finance — Boekhouder Amsterdam" },
      {
        property: "og:description",
        content: "Financiële administratie op interim zzp-basis in Amsterdam.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AccountingService",
          name: "Practice Finance",
          telephone: "+31684158565",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Marskramerstraat 132",
            postalCode: "1033WG",
            addressLocality: "Amsterdam",
            addressCountry: "NL",
          },
          aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "1" },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="font-sans text-brand-navy bg-background min-h-screen">
      <nav className="border-b border-brand-navy/5 py-6 px-6 md:px-8 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold tracking-tight text-brand-navy">
          PRACTICE<span className="text-brand-teal">.</span>FINANCE
        </a>
        <div className="hidden md:flex gap-8 font-medium text-sm uppercase tracking-widest">
          <a href="#diensten" className="hover:text-brand-teal transition-colors">Diensten</a>
          <a href="#over" className="hover:text-brand-teal transition-colors">Over Ons</a>
          <a href="#contact" className="hover:text-brand-teal transition-colors">Contact</a>
        </div>
        <a
          href="tel:0684158565"
          className="bg-brand-navy text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-brand-teal transition-all"
        >
          Bellen
        </a>
      </nav>

      <header className="px-6 md:px-8 py-20 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block px-4 py-1 bg-brand-teal/10 text-brand-teal text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            Interim &amp; ZZP Financiële Oplossingen
          </span>
          <h1 className="text-5xl md:text-6xl font-serif mb-8 leading-[1.05]">
            Uw financiële administratie,{" "}
            <span className="italic text-brand-teal">vakkundig</span> verzorgd.
          </h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-lg">
            Professionele ondersteuning op interim basis voor ondernemers die rust en overzicht
            zoeken in hun boekhouding.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-brand-navy text-white px-8 py-4 rounded-lg font-bold hover:-translate-y-0.5 transition-all shadow-lg"
            >
              Direct Contact
            </a>
            <a
              href="#diensten"
              className="border border-brand-navy/10 px-8 py-4 rounded-lg font-bold hover:bg-brand-gray transition-all"
            >
              Bekijk Diensten
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            src={heroOffice}
            alt="Rustig, opgeruimd kantoor met laptop en administratie"
            width={1200}
            height={1504}
            className="w-full aspect-[4/5] object-cover rounded-2xl outline outline-1 -outline-offset-1 outline-black/5"
          />
          <div className="absolute -bottom-6 -left-6 bg-card p-6 md:p-8 rounded-xl shadow-2xl border border-brand-navy/5 max-w-[240px]">
            <div className="text-brand-teal text-4xl font-serif mb-2">5.0</div>
            <div className="flex gap-1 mb-2 text-yellow-400 text-lg" aria-label="5 sterren">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              Hoogst gewaardeerde boekhouder in Amsterdam.
            </p>
          </div>
        </div>
      </header>

      <section id="diensten" className="bg-brand-gray py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-teal">Diensten</span>
            <h2 className="text-4xl font-serif mt-3">Ontzorging van begin tot eind</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Financiële Administratie",
                desc: "Volledige ontzorging van uw dagelijkse boekhouding, facturatie en aangiftes.",
              },
              {
                title: "Interim Boekhouding",
                desc: "Tijdelijke expertise bij ziekte, verlof of piekmomenten in uw organisatie.",
              },
              {
                title: "ZZP Advies",
                desc: "Gespecialiseerd advies voor eenmanszaken om maximaal rendement uit uw cijfers te halen.",
              },
            ].map((s) => (
              <div key={s.title} className="space-y-4">
                <div className="w-12 h-12 bg-card rounded-lg shadow-sm grid place-items-center">
                  <div className="w-6 h-6 border-2 border-brand-teal rounded-sm" />
                </div>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="over" className="py-24 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-teal">
              Over Practice Finance
            </span>
            <h2 className="text-4xl font-serif mt-3 mb-8">Bedrijfsinformatie</h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              Practice Finance is een Amsterdams administratiekantoor dat op interim zzp-basis de
              financiële administratie verzorgt voor ondernemers en organisaties.
            </p>
            <div className="space-y-5">
              {[
                ["KVK-nummer", "56790414"],
                ["Vestigingsnummer", "000026307057"],
                ["Type", "Eenmanszaak (Hoofdvestiging)"],
                ["Handelsnaam", "Practice Finance"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-brand-navy/10 pb-3">
                  <span className="font-semibold">{k}</span>
                  <span className="text-muted-foreground text-right">{v}</span>
                </div>
              ))}
              <div className="pt-2">
                <p className="font-semibold mb-1">Adres</p>
                <p className="text-muted-foreground">Marskramerstraat 132, 1033WG Amsterdam</p>
              </div>
            </div>
          </div>

          <div id="openingstijden" className="bg-brand-navy text-white p-8 md:p-10 rounded-2xl self-start">
            <h2 className="text-2xl font-serif mb-8 text-brand-teal">Openingstijden</h2>
            <ul className="space-y-3">
              {[
                ["Maandag", "09:00 – 18:00", false],
                ["Dinsdag", "09:00 – 18:00", false],
                ["Woensdag", "09:00 – 18:00", true],
                ["Donderdag", "09:00 – 18:00", false],
                ["Vrijdag", "09:00 – 18:00", false],
                ["Zaterdag", "12:00 – 18:00", false],
                ["Zondag", "Gesloten", false],
              ].map(([day, hours, today]) => (
                <li
                  key={day as string}
                  className={`flex justify-between items-center ${
                    today ? "text-brand-teal font-bold" : hours === "Gesloten" ? "text-red-300" : "opacity-80"
                  }`}
                >
                  <span>{day as string}</span>
                  <span>{hours as string}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 pt-8 border-t border-white/10 grid gap-6">
              <div>
                <p className="text-xs mb-2 opacity-50 uppercase tracking-widest">Telefoon</p>
                <a href="tel:0684158565" className="text-2xl font-bold hover:text-brand-teal transition-colors">
                  06 84 15 85 65
                </a>
              </div>
              <a
                href="tel:0684158565"
                className="inline-flex justify-center bg-brand-teal text-brand-navy px-6 py-3 rounded-lg font-bold hover:bg-white transition-colors"
              >
                Direct bellen
              </a>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />

      <footer className="bg-card py-12 px-6 md:px-8 border-t border-brand-navy/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="font-bold text-lg">Practice Finance</div>
          <div className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Practice Finance. Alle rechten voorbehouden.
          </div>
          <div className="text-sm">
            Website door{" "}
            <a
              href="https://vanappiah.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:text-brand-teal underline decoration-brand-teal/40 underline-offset-4"
            >
              Van Appiah VA
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        if (issue.path[0]) fieldErrors[String(issue.path[0])] = issue.message;
      }
      setErrors(fieldErrors);
      toast.error("Controleer de ingevulde gegevens.");
      return;
    }
    setErrors({});
    setSubmitting(true);
    // Simulate processing; no backend wired yet.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success("Bedankt! Uw bericht is verzonden.", {
        description: "We nemen zo spoedig mogelijk contact met u op.",
      });
      setForm({ name: "", email: "", company: "", message: "" });
    }, 600);
  };

  return (
    <section id="contact" className="bg-brand-gray py-24 px-6 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-teal">Contact</span>
          <h2 className="text-4xl font-serif mt-3">Neem contact op</h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Laat uw gegevens achter en we reageren binnen één werkdag.
          </p>
        </div>

        {submitted ? (
          <div className="bg-card border border-brand-teal/30 rounded-2xl p-10 text-center shadow-sm">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-brand-teal/15 grid place-items-center text-brand-teal text-3xl">
              ✓
            </div>
            <h3 className="text-2xl font-serif mb-3">Bedankt voor uw bericht</h3>
            <p className="text-muted-foreground mb-6">
              Uw bericht is succesvol verzonden. We nemen zo spoedig mogelijk contact met u op.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="inline-flex items-center justify-center bg-brand-navy text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-teal transition-colors"
            >
              Nieuw bericht versturen
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl p-8 md:p-10 shadow-sm border border-brand-navy/5 grid gap-6"
            noValidate
          >
            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Naam" id="name" error={errors.name}>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  maxLength={100}
                  required
                  className="w-full rounded-lg border border-brand-navy/15 bg-background px-4 py-3 focus:outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 transition"
                />
              </Field>
              <Field label="E-mail" id="email" error={errors.email}>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  maxLength={255}
                  required
                  className="w-full rounded-lg border border-brand-navy/15 bg-background px-4 py-3 focus:outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 transition"
                />
              </Field>
            </div>
            <Field label="Bedrijfsnaam" id="company" error={errors.company}>
              <input
                id="company"
                type="text"
                value={form.company}
                onChange={handleChange("company")}
                maxLength={150}
                required
                className="w-full rounded-lg border border-brand-navy/15 bg-background px-4 py-3 focus:outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 transition"
              />
            </Field>
            <Field label="Bericht" id="message" error={errors.message}>
              <textarea
                id="message"
                value={form.message}
                onChange={handleChange("message")}
                maxLength={2000}
                rows={5}
                required
                className="w-full rounded-lg border border-brand-navy/15 bg-background px-4 py-3 focus:outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 transition resize-y"
              />
            </Field>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-muted-foreground">
                Door te verzenden gaat u akkoord met onze verwerking van uw gegevens voor contact.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="bg-brand-navy text-white px-8 py-4 rounded-lg font-bold hover:-translate-y-0.5 transition-all shadow-lg disabled:opacity-60 disabled:translate-y-0"
              >
                {submitting ? "Verzenden..." : "Verstuur bericht"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold mb-2">
        {label}
      </label>
      {children}
      {error ? <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p> : null}
    </div>
  );
}
