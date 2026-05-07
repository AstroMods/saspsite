import InfoCard from "../components/InfoCard";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import { divisions } from "../data/site";
import { usePageMeta } from "../utils/usePageMeta";

export default function Divisions() {
  usePageMeta("Divisions", "Explore San Andreas State Police operational divisions and specialized bureaus.");

  return (
    <>
      <PageHeader
        eyebrow="Divisions"
        title="Specialized bureaus working from one statewide mission."
        description="Each SASP division supports a focused public safety responsibility while sharing common standards for readiness, communication, and accountability."
      />
      <section className="py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Operations"
            title="Field-ready teams for patrol, response, investigation, and community service."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((division) => (
              <InfoCard key={division.title} title={division.title} text={division.description} icon={division.icon} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
