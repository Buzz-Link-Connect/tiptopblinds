import { test } from "node:test";
import { strict as assert } from "node:assert";
import type { LeadInput } from "./leads.server";
import { submitRollerQuote, rollerQuoteMissing } from "./rollerQuote";

const values = { name: "Jo Citizen", phone: "0400 000 000", email: "jo@example.com", suburb: "Oakleigh", rollerType: "Double (day & night)", windows: "4–6", message: "West-facing bedroom" };

test("roller quote form sends one lead through sendToGhl with choices in the notes", async () => {
  const sent: LeadInput[] = [];
  const mockSendToGhl = async (body: LeadInput) => { sent.push(body); return { error: null }; };
  const result = await submitRollerQuote(values, "/products/blinds/roller-blinds", mockSendToGhl);
  assert.equal(result.error, null);
  assert.equal(sent.length, 1);
  const lead = sent[0]!;
  assert.equal(lead.formType, "roller_quote");
  assert.equal(lead.suburb, "Oakleigh");
  assert.match(lead.message ?? "", /Roller Blinds Quote \(website\)/);
  assert.match(lead.message ?? "", /Which roller blinds: Double \(day & night\)/);
  assert.match(lead.message ?? "", /Number of windows: 4–6/);
});

test("name, phone, email and suburb are required", () => {
  assert.equal(rollerQuoteMissing(values), false);
  assert.equal(rollerQuoteMissing({ ...values, suburb: " " }), true);
  assert.equal(rollerQuoteMissing({ ...values, email: "" }), true);
});
