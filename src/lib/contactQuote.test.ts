import { test } from "node:test";
import { strict as assert } from "node:assert";
import type { LeadInput } from "./leads.server";
import {
  CONTACT_PHOTO_MAX_BYTES,
  buildContactQuoteLead,
  contactQuoteMissing,
  selectContactPhotos,
  submitContactQuote,
  type ContactQuoteValues,
} from "./contactQuote";

const image = (name: string, size = 1024, type = "image/jpeg") => ({ name, size, type });
const values: ContactQuoteValues = {
  firstName: "Jo",
  lastName: "Citizen",
  phone: "0400 000 000",
  email: "jo@example.com",
  suburb: "Oakleigh",
  interests: ["Roller blinds", "Blockout blinds"],
  windows: "3",
  message: "Bedroom windows",
};

test("photo selection supports multiple picks and caps the combined selection at 10", () => {
  const first = selectContactPhotos([], [image("one.jpg"), image("two.png", 1024, "image/png")]);
  assert.equal(first.accepted.length, 2);
  assert.deepEqual(first.errors, []);
  const second = selectContactPhotos(first.accepted, Array.from({ length: 9 }, (_, i) => image(`more-${i}.webp`, 1024, "image/webp")));
  assert.equal(second.accepted.length, 8);
  assert.equal(first.accepted.length + second.accepted.length, 10);
  assert.deepEqual(second.errors, ["You can add up to 10 photos."]);
});

test("photo selection accepts exactly 10MB and rejects larger or non-image files", () => {
  assert.equal(selectContactPhotos([], [image("limit.heic", CONTACT_PHOTO_MAX_BYTES, "image/heic")]).accepted.length, 1);
  const result = selectContactPhotos([], [
    image("too-large.jpg", CONTACT_PHOTO_MAX_BYTES + 1),
    image("document.pdf", 1024, "application/pdf"),
    image("pretend.jpg", 1024, "text/plain"),
  ]);
  assert.equal(result.accepted.length, 0);
  assert.equal(result.errors.length, 3);
});

test("contact quote sends every delivered photo URL with the existing CRM sender", async () => {
  const sent: LeadInput[] = [];
  const urls = ["https://example.com/one.jpg", "https://example.com/two.png", "https://example.com/three.heic"];
  const result = await submitContactQuote(values, "/contact", urls, async (body) => {
    sent.push(body);
    return { error: null };
  });
  assert.equal(result.error, null);
  assert.equal(sent.length, 1);
  assert.equal(sent[0]?.formType, "contact_quote");
  assert.deepEqual(sent[0]?.fileUrls, urls);
  assert.match(sent[0]?.message ?? "", /Roller blinds, Blockout blinds/);
  assert.match(sent[0]?.message ?? "", /Number of windows: 3/);
});

test("the existing required enquiry fields remain required", () => {
  assert.equal(contactQuoteMissing(values), false);
  assert.equal(contactQuoteMissing({ ...values, firstName: "" }), true);
  assert.equal(contactQuoteMissing({ ...values, interests: [] }), true);
  assert.equal(contactQuoteMissing({ ...values, windows: "" }), true);
  assert.equal(contactQuoteMissing({ ...values, message: "" }), true);
});

test("the lead builder retains the complete file URL list", () => {
  const urls = Array.from({ length: 10 }, (_, i) => `https://example.com/photo-${i}.jpg`);
  assert.deepEqual(buildContactQuoteLead(values, "/contact", urls).fileUrls, urls);
});
