export type ApplicationStatus =
  | "Pending"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected";

export type JobApplication = {
  id: number;
  company: string;
  initials: string;
  jobRole: string;
  status: ApplicationStatus;
  appliedDate: string;
  displayDate: string;
  resumeFile: string;
  place: string;
  logoStyle: string;
};

// Shared demo records keep the application and interview views in sync.
export const applications: JobApplication[] = [
  {
    id: 1,
    company: "Figma",
    initials: "F",
    jobRole: "Senior Product Designer",
    status: "Interview",
    appliedDate: "2026-12-06",
    displayDate: "Dec 06, 2026",
    resumeFile: "Alex-Morgan-Figma-Resume.pdf",
    place: "San Francisco, CA",
    logoStyle: "bg-violet-100 text-violet-700",
  },
  {
    id: 2,
    company: "Northstar Labs",
    initials: "N",
    jobRole: "Product Designer",
    status: "Applied",
    appliedDate: "2026-12-04",
    displayDate: "Dec 04, 2026",
    resumeFile: "Alex-Morgan-Northstar-Resume.pdf",
    place: "Remote",
    logoStyle: "bg-cyan-100 text-cyan-700",
  },
  {
    id: 3,
    company: "Stripe",
    initials: "S",
    jobRole: "UX Researcher",
    status: "Pending",
    appliedDate: "2026-12-02",
    displayDate: "Dec 02, 2026",
    resumeFile: "Alex-Morgan-Stripe-Resume.pdf",
    place: "New York, NY",
    logoStyle: "bg-indigo-100 text-indigo-700",
  },
  {
    id: 4,
    company: "Notion",
    initials: "N",
    jobRole: "Design Systems Engineer",
    status: "Offer",
    appliedDate: "2026-11-28",
    displayDate: "Nov 28, 2026",
    resumeFile: "Alex-Morgan-Notion-Resume.pdf",
    place: "New York, NY",
    logoStyle: "bg-amber-100 text-amber-700",
  },
  {
    id: 5,
    company: "Linear",
    initials: "L",
    jobRole: "Product Design Lead",
    status: "Rejected",
    appliedDate: "2026-11-23",
    displayDate: "Nov 23, 2026",
    resumeFile: "Alex-Morgan-Linear-Resume.pdf",
    place: "Remote",
    logoStyle: "bg-rose-100 text-rose-700",
  },
  {
    id: 6,
    company: "Airtable",
    initials: "A",
    jobRole: "Experience Designer",
    status: "Pending",
    appliedDate: "2026-11-18",
    displayDate: "Nov 18, 2026",
    resumeFile: "Alex-Morgan-Airtable-Resume.pdf",
    place: "Austin, TX",
    logoStyle: "bg-orange-100 text-orange-700",
  },
];
