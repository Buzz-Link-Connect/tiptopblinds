import { test } from "node:test";
import { strict as assert } from "node:assert";
import { isGhlOrigin, isGhlSubmission, trackLeadSubmission } from "./trackLead";

test("lead tracking is safe during SSR", () => {
  assert.equal(typeof window, "undefined");
  assert.doesNotThrow(() => trackLeadSubmission({ formName: "SSR" }));
});

test("a lead sends the GA4 key event and dataLayer event with its page and form", () => {
  const calls: unknown[][] = [];
  const layer: Record<string, unknown>[] = [];
  Object.defineProperty(globalThis, "window", { configurable: true, value: {
    location: { pathname: "/contact" }, dataLayer: layer,
    gtag: (...args: unknown[]) => calls.push(args),
    localStorage: { getItem: () => null },
  } });
  try {
    trackLeadSubmission({ formName: "Contact", formId: "contact-test" });
    const properties = { form_name: "Contact", form_id: "contact-test", page_path: "/contact" };
    assert.deepEqual(calls, [["event", "form_submission_complete", properties]]);
    assert.deepEqual(layer, [{ event: "form_submission_complete", ...properties }]);
  } finally { Reflect.deleteProperty(globalThis, "window"); }
});

test("repeated form IDs or names are suppressed for ten seconds, not other forms", () => {
  const layer: Record<string, unknown>[] = [];
  const originalNow = Date.now;
  let now = 100_000;
  Date.now = () => now;
  Object.defineProperty(globalThis, "window", { configurable: true, value: {
    location: { pathname: "/" }, dataLayer: layer, localStorage: { getItem: () => null },
  } });
  try {
    trackLeadSubmission({ formName: "Name dedupe" });
    trackLeadSubmission({ formName: "Name dedupe" });
    trackLeadSubmission({ formName: "First label", formId: "id-dedupe" });
    trackLeadSubmission({ formName: "Changed label", formId: "id-dedupe" });
    assert.equal(layer.length, 2);
    now += 9_999;
    trackLeadSubmission({ formName: "Name dedupe" });
    assert.equal(layer.length, 2);
    now += 1;
    trackLeadSubmission({ formName: "Name dedupe" });
    assert.equal(layer.length, 3);
  } finally { Date.now = originalNow; Reflect.deleteProperty(globalThis, "window"); }
});

test("only genuine provider domains are allowed, never lookalike domains", () => {
  for (const domain of ["tiptopblinds.co", "msgsndr.com", "leadconnectorhq.com", "gohighlevel.com"]) {
    assert.equal(isGhlOrigin(`https://link.${domain}`), true);
    assert.equal(isGhlOrigin(`https://${domain}.attacker.example`), false);
  }
  assert.equal(isGhlOrigin("null"), false);
});

test("submission shapes are accepted but resize, height, sticky-contact and page-view messages never are", () => {
  for (const event of ["form_submit", "form-submit", "formSubmit", "submitted", "onFormSubmit"]) {
    assert.equal(isGhlSubmission({ event }), true);
  }
  for (const event of ["resize", "height", "sticky-contact", "page_view"]) {
    assert.equal(isGhlSubmission({ event, status: "submitted" }), false);
  }
});

test("a broken gtag or blocked localStorage does not interfere with delivered leads", () => {
  const layer: Record<string, unknown>[] = [];
  Object.defineProperty(globalThis, "window", { configurable: true, value: {
    location: { pathname: "/" }, dataLayer: layer,
    gtag: () => { throw new Error("Unavailable"); },
    localStorage: { getItem: () => { throw new Error("Blocked"); } },
  } });
  try {
    assert.doesNotThrow(() => trackLeadSubmission({ formName: "Fail-open test" }));
    assert.equal(layer.length, 1);
  } finally { Reflect.deleteProperty(globalThis, "window"); }
});