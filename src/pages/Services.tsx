import InfoCard from "../components/InfoCard";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import { services } from "../data/site";
import { usePageMeta } from "../utils/usePageMeta";

export default function Services() {
  usePageMeta("Services", "Public services from the San Andreas State Police including records, traffic safety, and assistance.");

  return (
    <>
      <PageHeader
        eyebrow="Public Services"
        title="Clear access to common public safety resources."
        description="Use these service areas to connect with the right SASP unit for records, traffic safety, assistance, public feedback, and station information."
      />
      <section className="py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Resources"
            title="Find the service path that fits your request."
            description="For emergencies, call 911 immediately. For non-emergency requests, use the appropriate service channel below."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <InfoCard key={service.title} title={service.title} text={service.text} icon={service.icon} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
