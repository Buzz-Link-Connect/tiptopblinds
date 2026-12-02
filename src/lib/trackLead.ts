const lastSubmissions = new Map<string, number>();

export function trackingDebugEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try { return window.localStorage.getItem("tt_debug_tracking") === "1"; }
  catch { return false; }
}

export function trackLeadSubmission(params: { formName: string; formId?: string }): void {
  if (typeof window === "undefined") return;
  const key = params.formId || params.formName;
  const now = Date.now();
  const previous = lastSubmissions.get(key);
  const duplicate = previous !== undefined && now - previous < 10_000;
  if (trackingDebugEnabled()) console.log("[TT tracking] trackLeadSubmission", params, { duplicate });
  if (duplicate) return;
  lastSubmissions.set(key, now);
  const properties = {
    form_name: params.formName,
    ...(params.formId ? { form_id: params.formId } : {}),
    page_path: window.location.pathname,
  };
  // Analytics must never turn an already-delivered lead into a form error.
  try { window.gtag?.("event", "form_submission_complete", properties); } catch { /* fail open */ }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "form_submission_complete", ...properties });
}

export const embeddedLeadForms = [
  { id: "eFXJ1mQ90nIU05ujtdGA", name: "B-008-CUF. Contact Us Form (on the website)" },
  { id: "Zf98WINhw9CpDz1V8mvH", name: "Callback Form" },
  { id: "vIqObxCNWEtPr0ifz89Y", name: "Brochure Form" },
];

export function isGhlOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    return url.protocol === "https:" && ["tiptopblinds.co", "msgsndr.com", "leadconnectorhq.com", "gohighlevel.com"]
      .some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`));
  } catch { return false; }
}

export function isGhlSubmission(data: unknown): boolean {
  let text: string;
  try { text = typeof data === "string" ? data : JSON.stringify(data ?? {}) ?? ""; }
  catch { return false; }
  return /form[_-]?submit|formSubmit|submitted|onFormSubmit/i.test(text)
    && !/resize|height|sticky[_ -]?contact|page[_ -]?view/i.test(text);
}

export function handleGhlLeadMessage(event: MessageEvent): void {
  if (typeof window === "undefined" || !isGhlOrigin(event.origin)) return;
  if (trackingDebugEnabled()) console.log("[TT tracking] GHL postMessage", event.origin, event.data);
  if (!isGhlSubmission(event.data)) return;
  const text = typeof event.data === "string" ? event.data : JSON.stringify(event.data ?? {});
  const frames = [...document.querySelectorAll<HTMLIFrameElement>('iframe[src*="/widget/form/"]')];
  const sourceFrame = frames.find((frame) => frame.contentWindow === event.source);
  const form = embeddedLeadForms.find((item) => text.includes(item.id))
    ?? embeddedLeadForms.find((item) => sourceFrame?.src.includes(item.id))
    ?? embeddedLeadForms.find((item) => frames.some((frame) => frame.src.includes(item.id)));
  trackLeadSubmission(form ? { formName: form.name, formId: form.id } : { formName: "GHL embedded form" });
}