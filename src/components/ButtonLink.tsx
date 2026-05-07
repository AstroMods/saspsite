import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
};

export default function ButtonLink({ to, children, variant = "primary" }: ButtonLinkProps) {
  const styles = {
    primary: "bg-badge text-midnight hover:bg-[#d9b86d]",
    secondary: "bg-command text-white hover:bg-command-light",
    light: "bg-white text-command hover:bg-steel"
  };

  return (
    <Link
      to={to}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-extrabold uppercase tracking-wide transition ${styles[variant]}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
