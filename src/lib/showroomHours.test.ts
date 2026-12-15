import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  SHOWROOM_ADDRESS,
  SHOWROOM_HOURS,
  SHOWROOM_OPENING_HOURS_SPECIFICATION,
} from "@/data/showroomHours";

const origin = "http://localhost:8080";

test("showroom hours exactly match the confirmed Google Business Profile hours", () => {
  assert.equal(SHOWROOM_ADDRESS, "46–50 Buckland Street, Clayton VIC 3168");
  assert.deepEqual(SHOWROOM_HOURS.map(({ label, display }) => [label, display]), [
    ["Monday–Thursday", "8:30am–5:00pm"],
    ["Friday", "8:30am–3:00pm"],
    ["Saturday", "Closed"],
    ["Sunday", "9:30am–12:30pm"],
  ]);
});

test("business opening-hours markup has no Saturday entry", () => {
  assert.deepEqual(SHOWROOM_OPENING_HOURS_SPECIFICATION, [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:30", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "08:30", closes: "15:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "09:30", closes: "12:30" },
  ]);
});

test("footer, contact and roller-blinds pages render every shared hours row", async () => {
  for (const path of ["/contact", "/products/blinds/roller-blinds"]) {
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    for (const hours of SHOWROOM_HOURS) {
      assert.ok(html.includes(hours.shortLabel), `${path}: ${hours.shortLabel}`);
      assert.ok(html.includes(hours.display), `${path}: ${hours.display}`);
    }
    assert.ok(html.includes("Saturday"), `${path}: Saturday`);
    assert.ok(html.includes("Closed"), `${path}: Closed`);
  }
});
