export const APP_NAME = "Atrium";
export const COLLEGE = "Northline College";

export const CATEGORIES = [
  { id: "classroom", label: "Classroom", blurb: "Desks, boards, projectors, doors" },
  { id: "laboratory", label: "Laboratory", blurb: "Benches, hoods, lab equipment" },
  { id: "electrical", label: "Electrical", blurb: "Lights, outlets, power" },
  { id: "plumbing", label: "Plumbing", blurb: "Leaks, taps, drains" },
  { id: "cleaning", label: "Cleaning", blurb: "Spills, bins, washrooms" },
  { id: "internet", label: "Internet", blurb: "Wi-Fi, ports, lab network" },
] as const;

export const PRIORITIES = [
  { id: "routine", label: "Routine", hint: "Fine to wait a few campus days" },
  { id: "soon", label: "This week", hint: "A class or lab needs it soon" },
  { id: "blocking", label: "Blocking", hint: "A room cannot be used as planned" },
  { id: "safety", label: "Safety", hint: "Someone could get hurt" },
] as const;

export const STATUSES = [
  { id: "submitted", label: "Submitted", detail: "Received. Waiting for a crew." },
  { id: "in_progress", label: "In progress", detail: "A crew is working on it." },
  { id: "resolved", label: "Resolved", detail: "Marked done. You can leave feedback." },
  { id: "rejected", label: "Rejected", detail: "Not accepted. The note says why." },
] as const;

export const ROLES = [
  { id: "requester", label: "Requester", hint: "Report problems and follow yours" },
  { id: "staff", label: "Maintenance", hint: "Claim work and update status" },
  { id: "admin", label: "Facilities admin", hint: "Assign crews and read the whole campus" },
] as const;

export const BUILDINGS = [
  "Alder Hall",
  "Birch Science",
  "Cedar Library",
  "Dock Labs",
  "Elm Residence",
  "Founders Quad",
  "Greenhouse",
  "Hart Athletics",
  "Grounds",
] as const;

export const CREWS = [
  "Facilities",
  "Electricians",
  "Plumbers",
  "Custodial",
  "Network",
  "Lab techs",
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];
export type PriorityId = (typeof PRIORITIES)[number]["id"];
export type StatusId = (typeof STATUSES)[number]["id"];
export type RoleId = (typeof ROLES)[number]["id"];

export const CREW_FOR: Record<CategoryId, (typeof CREWS)[number]> = {
  classroom: "Facilities",
  laboratory: "Lab techs",
  electrical: "Electricians",
  plumbing: "Plumbers",
  cleaning: "Custodial",
  internet: "Network",
};

export type Profile = {
  userId: string;
  displayName: string;
  role: RoleId;
};

export type RequestItem = {
  id: string;
  requesterName: string;
  category: string;
  title: string;
  description: string;
  building: string;
  location: string;
  priority: PriorityId;
  status: StatusId;
  hasImage: boolean;
  imageData: string | null;
  hasFeedback: boolean;
  suggestedCrew: string;
  assignedCrew: string | null;
  assignedTo: string | null;
  assignedName: string | null;
  isSample: boolean;
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;
  mine: boolean;
};

export type UpdateItem = {
  id: number;
  authorName: string;
  kind: string;
  body: string;
  createdAt: string;
};

export type FeedbackItem = {
  rating: number;
  comment: string;
  createdAt: string;
};

export type SimilarItem = {
  id: string;
  title: string;
  location: string;
  status: StatusId;
  canOpen: boolean;
};

export type FeedbackNote = {
  requestId: string;
  title: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type Overview = {
  submitted: number;
  inProgress: number;
  resolved: number;
  rejected: number;
  safetyOpen: number;
  feedbackAvg: number | null;
  feedbackCount: number;
  byCategory: { category: string; n: number }[];
  unassigned: RequestItem[];
  aging: RequestItem[];
  recentFeedback: FeedbackNote[];
};

export function categoryMeta(id: string) {
  return CATEGORIES.find((item) => item.id === id) ?? null;
}

export function statusMeta(id: string) {
  return STATUSES.find((item) => item.id === id) ?? STATUSES[0];
}

export function priorityMeta(id: string) {
  return PRIORITIES.find((item) => item.id === id) ?? PRIORITIES[0];
}

export function roleMeta(id: string) {
  return ROLES.find((item) => item.id === id) ?? ROLES[0];
}

export function isCategory(id: string): id is CategoryId {
  return CATEGORIES.some((item) => item.id === id);
}

export function formatWhen(iso: string): string {
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return iso;
  const delta = Date.now() - t;
  if (delta < 0) {
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(new Date(iso));
  }
  const min = Math.round(delta / 60000);
  if (min < 1) return "Just now";
  if (min < 60) return `${min} min ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return hr === 1 ? "1 hour ago" : `${hr} hours ago`;
  const day = Math.round(hr / 24);
  if (day < 14) return day === 1 ? "1 day ago" : `${day} days ago`;
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(new Date(iso));
}
