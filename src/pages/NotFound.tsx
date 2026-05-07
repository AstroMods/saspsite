import ButtonLink from "../components/ButtonLink";
import PageHeader from "../components/PageHeader";
import { usePageMeta } from "../utils/usePageMeta";

export default function NotFound() {
  usePageMeta("Page Not Found", "The requested San Andreas State Police page could not be found.");

  return (
    <>
      <PageHeader
        eyebrow="404"
        title="This page could not be found."
        description="The address may have changed or the page may no longer be available."
      />
      <section className="py-16">
        <div className="section-shell">
          <ButtonLink to="/" variant="secondary">Return Home</ButtonLink>
        </div>
      </section>
    </>
  );
}
