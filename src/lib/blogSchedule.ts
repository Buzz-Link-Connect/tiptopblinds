// Returns the next Mon/Wed/Fri at 09:00 in the user's local timezone
// (assumed Australia/Melbourne for this site's admins) as an ISO string
// suitable for datetime-local inputs (yyyy-MM-ddTHH:mm).
export function nextPublishSlot(from: Date = new Date()): string {
  const target = new Date(from);
  target.setSeconds(0, 0);
  target.setMinutes(0);
  target.setHours(9);

  // If we already passed 9am today, start checking from tomorrow
  if (target <= from) {
    target.setDate(target.getDate() + 1);
  }

  const allowed = [1, 3, 5]; // Mon, Wed, Fri
  while (!allowed.includes(target.getDay())) {
    target.setDate(target.getDate() + 1);
  }

  // Format as yyyy-MM-ddTHH:mm (local time, no timezone suffix)
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${target.getFullYear()}-${pad(target.getMonth() + 1)}-${pad(target.getDate())}T${pad(target.getHours())}:${pad(target.getMinutes())}`;
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export function estimateReadTime(html: string) {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
