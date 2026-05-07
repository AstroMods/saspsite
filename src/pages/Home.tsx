import { CalendarDays, ChevronRight, ShieldCheck } from "lucide-react";
import badgeLogo from "../assets/badge-logo.png";
import shieldLogo from "../assets/shield-logo.png";
import ButtonLink from "../components/ButtonLink";
import InfoCard from "../components/InfoCard";
import SectionHeading from "../components/SectionHeading";
import { divisions, services, stats } from "../data/site";
import { usePageMeta } from "../utils/usePageMeta";

export default function Home() {
  usePageMeta(
    "Home",
    "Official website for the San Andreas State Police, including public safety services, recruitment, and division information."
  );

  return (
    <>
      <section className="relative isolate overflow-hidden bg-midnight text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,164,90,0.18),transparent_34%),linear-gradient(120deg,rgba(24,60,117,0.65),transparent_48%)]" />
        <div className="section-shell relative grid min-h-[calc(100vh-5rem)] items-center gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="max-w-3xl">
            <p className="eyebrow">Service. Integrity. Readiness.</p>
            <h1 className="mt-5 text-5xl font-black tracking-normal sm:text-6xl lg:text-7xl">
              San Andreas State Police
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Professional statewide law enforcement dedicated to safeguarding communities, protecting critical
              roadways, and delivering disciplined public safety services.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/recruitment">Join The Department</ButtonLink>
              <ButtonLink to="/services" variant="light">Public Services</ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-8 rounded-full bg-badge/20 blur-3xl" />
            <img
              src={badgeLogo}
              alt="San Andreas State Police badge"
              className="relative mx-auto aspect-square w-full max-w-sm object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-6">
        <div className="section-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="rounded-md bg-slate-50 p-5">
              <p className="text-3xl font-black text-command">{item.value}</p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-slate-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Operational Priorities"
            title="A modern agency built for visible, accountable public safety."
            description="SASP balances proactive patrol, specialized response, community partnership, and clear public access to essential services."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {divisions.slice(0, 3).map((division) => (
              <InfoCard key={division.title} title={division.title} text={division.description} icon={division.icon} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="relative">
            <div className="rounded-md bg-command p-8 shadow-badge">
              <img src={shieldLogo} alt="San Andreas State Police shield" className="mx-auto h-64 object-contain" />
            </div>
          </div>
          <div>
            <p className="eyebrow">Public Assistance</p>
            <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">
              Services designed for residents, visitors, and partner agencies.
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {services.slice(0, 4).map((service) => (
                <div key={service.title} className="flex gap-3">
                  <ChevronRight className="mt-1 h-5 w-5 flex-none text-badge" />
                  <div>
                    <h3 className="font-black text-ink">{service.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{service.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink to="/contact" variant="secondary">Contact SASP</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-command py-14 text-white">
        <div className="section-shell grid gap-6 md:grid-cols-3">
          <div className="flex gap-4">
            <ShieldCheck className="h-8 w-8 flex-none text-badge" />
            <div>
              <h2 className="text-lg font-black">Professional Standards</h2>
              <p className="mt-2 text-sm leading-6 text-slate-200">Training, accountability, and review are central to department operations.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <CalendarDays className="h-8 w-8 flex-none text-badge" />
            <div>
              <h2 className="text-lg font-black">Community Events</h2>
              <p className="mt-2 text-sm leading-6 text-slate-200">Outreach teams coordinate briefings, ride-alongs, and recruitment sessions.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <ShieldCheck className="h-8 w-8 flex-none text-badge" />
            <div>
              <h2 className="text-lg font-black">Emergency Ready</h2>
              <p className="mt-2 text-sm leading-6 text-slate-200">Field units and communications personnel support rapid statewide response.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
