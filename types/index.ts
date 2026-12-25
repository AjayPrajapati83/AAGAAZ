export type EventLevel = "I" | "II" | "FLAGSHIP";

export type EventCategory =
  | "LITERARY ARTS"
  | "FINE ARTS"
  | "INDOOR SPORTS"
  | "E-SPORTS"
  | "PERFORMING ARTS"
  | "INFORMALS";

export interface Event {
  slug: string;
  name: string; // Real event name, e.g. "Jam"
  themeName: string; // Theme name, e.g. "Minute to Mystique"
  category: EventCategory;
  level: EventLevel;
  participants: string;
  duration?: string;
  fee: number;
  day: 1 | 2;
  rules: string[];
  icon: string;
  description: string;
  formUrl?: string;
}

export interface TeamMember {
  name: string;
  designation: string;
  department: string;
  photo?: string;
}

export interface ScheduleItem {
  event: string;
  themeName?: string;
  time: string;
  venue?: string;
  icon?: string;
  category?: EventCategory;
  level?: EventLevel;
}
