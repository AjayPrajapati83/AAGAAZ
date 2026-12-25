import { ScheduleItem } from "@/types";
import { events } from "./events";

export const scheduleDay1: ScheduleItem[] = events
  .filter((e) => e.day === 1)
  .map((event) => ({
    event: event.name,
    themeName: event.themeName,
    time: "Time TBA",
    venue: "TBA",
    icon: event.icon,
    category: event.category,
    level: event.level,
  }));

export const scheduleDay2: ScheduleItem[] = events
  .filter((e) => e.day === 2)
  .map((event) => ({
    event: event.name,
    themeName: event.themeName,
    time: "Time TBA",
    venue: "TBA",
    icon: event.icon,
    category: event.category,
    level: event.level,
  }));
