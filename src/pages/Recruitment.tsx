import { CheckCircle2 } from "lucide-react";
import ButtonLink from "../components/ButtonLink";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import { recruitmentSteps } from "../data/site";
import { usePageMeta } from "../utils/usePageMeta";

const benefits = [
  "Structured academy and field training",
  "Specialized division pathways",
  "Leadership development programs",
  "Statewide assignments and advancement"
];

export default function Recruitment() {
  usePageMeta("Recruitment", "Join the San Andreas State Police and learn about the application process.");

  return (
    <>
      <PageHeader
        eyebrow="Recruitment"
        title="Build a career defined by discipline, service, and leadership."
        description="SASP seeks applicants who can communicate clearly, act with integrity, and perform under pressure while serving a diverse public."
      />
      <section className="py-16 sm:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Application Process"
              title="A transparent path from applicant to sworn officer."
              description="Candidates are evaluated through a complete process designed to identify professionalism, judgment, fitness, and readiness for public trust."
            />
            <div className="mt-8 grid gap-4">
              {recruitmentSteps.map((step, index) => (
                <div key={step} className="card flex gap-4 p-5">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-md bg-command text-sm font-black text-white">
                    {index + 1}
                  </div>
                  <p className="self-center font-bold text-ink">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="card p-8">
            <h2 className="text-2xl font-black text-ink">Why Serve With SASP</h2>
            <div className="mt-6 grid gap-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-badge" />
                  <p className="font-semibold text-slate-700">{benefit}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-md bg-slate-100 p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-command">Recruitment Office</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Questions about eligibility, academy standards, or lateral entry may be directed to the recruitment team.
              </p>
            </div>
            <div className="mt-8">
              <ButtonLink to="/contact" variant="secondary">Start A Conversation</ButtonLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
