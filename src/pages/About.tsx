import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import badgeLogo from "../assets/badge-logo.png";
import { usePageMeta } from "../utils/usePageMeta";

const values = ["Integrity", "Service", "Courage", "Accountability", "Respect", "Preparedness"];

export default function About() {
  usePageMeta("About", "Learn about the mission, values, and public safety role of the San Andreas State Police.");

  return (
    <>
      <PageHeader
        eyebrow="About SASP"
        title="A statewide agency with a clear public safety mission."
        description="The San Andreas State Police supports local communities, regional partners, and statewide emergency operations through disciplined law-enforcement service."
      />
      <section className="py-16 sm:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="card bg-command p-8 text-white">
            <img src={badgeLogo} alt="" className="mx-auto h-48 object-contain" />
            <h2 className="mt-8 text-2xl font-black">Mission Statement</h2>
            <p className="mt-4 leading-7 text-slate-200">
              To protect life and property, preserve public order, and serve the State of San Andreas with honor,
              impartiality, and professional excellence.
            </p>
          </div>
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="Professional service across every region of San Andreas."
              description="SASP personnel provide traffic enforcement, criminal investigations, emergency response, public records support, community outreach, and specialized operational assistance."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value} className="rounded-md border border-slate-200 bg-white p-5">
                  <h3 className="text-lg font-black text-command">{value}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A guiding standard for decisions made in the field, at headquarters, and in every public contact.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
