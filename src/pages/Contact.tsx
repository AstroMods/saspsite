import { Mail, MapPin, Phone } from "lucide-react";
import type { FormEvent } from "react";
import PageHeader from "../components/PageHeader";
import { usePageMeta } from "../utils/usePageMeta";

export default function Contact() {
  usePageMeta("Contact", "Contact the San Andreas State Police for non-emergency assistance and public inquiries.");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData as unknown as Record<string, string>).toString()
    });
    event.currentTarget.reset();
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Reach the right unit for non-emergency assistance."
        description="For immediate danger or crimes in progress, call 911. For general questions, use the contact options below."
      />
      <section className="py-16 sm:py-20">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-5">
            <div className="card p-6">
              <Phone className="h-6 w-6 text-badge" />
              <h2 className="mt-4 text-xl font-black text-ink">Phone</h2>
              <p className="mt-2 text-slate-600">Emergency: 911</p>
              <p className="text-slate-600">Non-emergency: (555) 190-4000</p>
            </div>
            <div className="card p-6">
              <Mail className="h-6 w-6 text-badge" />
              <h2 className="mt-4 text-xl font-black text-ink">Email</h2>
              <p className="mt-2 text-slate-600">publicinfo@sasp.gov</p>
              <p className="text-slate-600">recruitment@sasp.gov</p>
            </div>
            <div className="card p-6">
              <MapPin className="h-6 w-6 text-badge" />
              <h2 className="mt-4 text-xl font-black text-ink">Headquarters</h2>
              <p className="mt-2 text-slate-600">1904 Integrity Way, Los Santos, San Andreas</p>
            </div>
          </div>

          <form
            name="general-inquiry"
            method="POST"
            data-netlify="true"
            className="card p-6 sm:p-8"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="general-inquiry" />
            <h2 className="text-2xl font-black text-ink">General Inquiry</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                First Name
                <input className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal" type="text" name="firstName" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Last Name
                <input className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal" type="text" name="lastName" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700 sm:col-span-2">
                Email
                <input className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal" type="email" name="email" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700 sm:col-span-2">
                Topic
                <select className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal" name="topic">
                  <option>Records Request</option>
                  <option>Recruitment</option>
                  <option>Community Services</option>
                  <option>General Question</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700 sm:col-span-2">
                Message
                <textarea className="focus-ring min-h-36 rounded-md border border-slate-300 px-4 py-3 font-normal" name="message" />
              </label>
            </div>
            <button
              type="submit"
              className="focus-ring mt-6 rounded-md bg-command px-5 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:bg-command-light"
            >
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
