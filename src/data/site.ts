import {
  BadgeCheck,
  Binoculars,
  Car,
  FileText,
  GraduationCap,
  HeartPulse,
  MapPinned,
  Radio,
  Scale,
  Shield,
  Siren,
  Users
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Divisions", href: "/divisions" },
  { label: "Recruitment", href: "/recruitment" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" }
];

export const stats = [
  { value: "24/7", label: "statewide patrol coverage" },
  { value: "1904", label: "legacy of public service" },
  { value: "6", label: "specialized operational divisions" },
  { value: "100%", label: "commitment to professional conduct" }
];

export const divisions = [
  {
    title: "Highway Patrol",
    description:
      "Traffic enforcement, collision response, roadway safety operations, and proactive patrol across state routes.",
    icon: Car
  },
  {
    title: "Criminal Investigations",
    description:
      "Case follow-up, evidence coordination, major crimes support, and interagency investigative assistance.",
    icon: Binoculars
  },
  {
    title: "Special Response Unit",
    description:
      "Advanced tactical readiness for high-risk incidents, warrant support, emergency operations, and critical response.",
    icon: Shield
  },
  {
    title: "Communications",
    description:
      "Dispatch coordination, radio traffic management, emergency routing, and field unit support.",
    icon: Radio
  },
  {
    title: "Community Services",
    description:
      "Public outreach, crime prevention education, safety briefings, and neighborhood partnership programs.",
    icon: Users
  },
  {
    title: "Training Bureau",
    description:
      "Academy instruction, continuing education, field training standards, and professional development.",
    icon: GraduationCap
  }
];

export const services = [
  {
    title: "Records Requests",
    text: "Request incident reports, collision documentation, and public records through the Records Unit.",
    icon: FileText
  },
  {
    title: "Traffic Safety",
    text: "Access guidance for roadway safety, commercial vehicle compliance, and collision prevention.",
    icon: Siren
  },
  {
    title: "Victim Assistance",
    text: "Connect with support resources, advocacy contacts, and information for follow-up services.",
    icon: HeartPulse
  },
  {
    title: "Civilian Complaints",
    text: "Submit commendations, concerns, or formal complaints for transparent professional review.",
    icon: Scale
  },
  {
    title: "Station Locations",
    text: "Find regional stations, public counters, and appropriate points of contact for your area.",
    icon: MapPinned
  },
  {
    title: "Permits & Verifications",
    text: "Review common public safety permit pathways, employment checks, and verification requests.",
    icon: BadgeCheck
  }
];

export const recruitmentSteps = [
  "Online application and eligibility review",
  "Written assessment and structured interview",
  "Background investigation and command review",
  "Medical, psychological, and academy preparation"
];
