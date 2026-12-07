import { EVENTS } from "../data/events.mjs";
import { SITE } from "../config.mjs";

// iCalendar feed (RFC 5545). Only events with a start time; 1-hour placeholder duration.
const stamp = (iso) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

export function GET() {
  const now = stamp(new Date().toISOString());
  const host = new URL(SITE.url).hostname;
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//${SITE.name}//Events//EN`, "CALSCALE:GREGORIAN", `X-WR-CALNAME:${esc(SITE.name)}`];
  for (const e of EVENTS.filter((x) => x.start)) {
    const start = stamp(new Date(e.start).toISOString());
    const end = stamp(new Date(e.end ? Date.parse(e.end) : Date.parse(e.start) + 3600e3).toISOString());
    lines.push("BEGIN:VEVENT", `UID:${e.id}@${host}`, `DTSTAMP:${now}`, `DTSTART:${start}`, `DTEND:${end}`,
      `SUMMARY:${esc(e.title + (e.confirmed ? "" : " (unconfirmed)"))}`,
      `DESCRIPTION:${esc((e.note || "") + (e.source ? `\nSource: ${e.source}` : ""))}`,
      ...(e.link ? [`URL:${new URL(e.link, SITE.url).href}`] : []), "END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return new Response(lines.join("\r\n") + "\r\n", { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
}
