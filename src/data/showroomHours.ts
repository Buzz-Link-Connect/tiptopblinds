export const SHOWROOM_ADDRESS = "46–50 Buckland Street, Clayton VIC 3168";

/** The single source for visible showroom hours and business structured data. */
export const SHOWROOM_HOURS = [
  {
    label: "Monday–Thursday",
    shortLabel: "Mon–Thu",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "08:30",
    closes: "17:00",
    display: "8:30am–5:00pm",
  },
  {
    label: "Friday",
    shortLabel: "Fri",
    days: ["Friday"],
    opens: "08:30",
    closes: "15:00",
    display: "8:30am–3:00pm",
  },
  {
    label: "Saturday",
    shortLabel: "Sat",
    days: ["Saturday"],
    closed: true,
    display: "Closed",
  },
  {
    label: "Sunday",
    shortLabel: "Sun",
    days: ["Sunday"],
    opens: "09:30",
    closes: "12:30",
    display: "9:30am–12:30pm",
  },
] as const;

export const SHOWROOM_OPENING_HOURS_SPECIFICATION = SHOWROOM_HOURS.flatMap((hours) =>
  "closed" in hours
    ? []
    : [{
        "@type": "OpeningHoursSpecification" as const,
        dayOfWeek: hours.days.length === 1 ? hours.days[0] : [...hours.days],
        opens: hours.opens,
        closes: hours.closes,
      }],
);

export const SHOWROOM_HOURS_INLINE = SHOWROOM_HOURS
  .map((hours) => `${hours.shortLabel} ${hours.display}`)
  .join(" · ");
