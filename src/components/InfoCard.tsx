import type { LucideIcon } from "lucide-react";

type InfoCardProps = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export default function InfoCard({ title, text, icon: Icon }: InfoCardProps) {
  return (
    <article className="card p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-md bg-command text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-black text-ink">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{text}</p>
    </article>
  );
}
