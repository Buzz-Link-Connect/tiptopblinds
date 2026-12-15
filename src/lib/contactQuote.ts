import type { LeadInput } from "./leads.server";

export const CONTACT_PHOTO_MAX_FILES = 10;
export const CONTACT_PHOTO_MAX_BYTES = 10 * 1024 * 1024;
export const CONTACT_PHOTO_ACCEPT = ".jpg,.jpeg,.png,.webp,.heic,image/jpeg,image/png,image/webp,image/heic";
export const CONTACT_PHOTO_HELPER = "Add up to 10 photos of your windows (optional)";

export const CONTACT_INTERESTS = [
  "Curtains",
  "Blinds",
  "Roller blinds",
  "Double (day & night) roller blinds",
  "Blockout blinds",
  "Sunscreen / light filtering blinds",
  "Motorised blinds",
  "Venetian / vertical / other blinds",
  "Shutters",
  "Awnings",
  "Retractable Roof System",
] as const;

const PHOTO_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp", "heic"]);
const PHOTO_MIME_TYPES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp", "image/heic", "image/heif"]);

export interface ContactPhotoFile {
  name: string;
  size: number;
  type?: string | undefined;
}

export interface ContactQuoteValues {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  suburb: string;
  interests: string[];
  windows: string;
  message: string;
  website?: string;
  company?: string;
}

export function contactPhotoError(file: ContactPhotoFile): string | null {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!PHOTO_EXTENSIONS.has(extension) || (file.type && !PHOTO_MIME_TYPES.has(file.type.toLowerCase()))) {
    return `${file.name} is not a supported image. Choose JPG, JPEG, PNG, WEBP or HEIC.`;
  }
  if (file.size <= 0 || file.size > CONTACT_PHOTO_MAX_BYTES) {
    return `${file.name} must be no larger than 10MB.`;
  }
  return null;
}

/** Adds valid photos across repeated picks without silently dropping images beyond the limit. */
export function selectContactPhotos<T extends ContactPhotoFile>(existing: T[], selected: T[]) {
  const accepted: T[] = [];
  const errors: string[] = [];
  for (const file of selected) {
    const error = contactPhotoError(file);
    if (error) {
      errors.push(error);
      continue;
    }
    if (existing.length + accepted.length >= CONTACT_PHOTO_MAX_FILES) {
      errors.push(`You can add up to ${CONTACT_PHOTO_MAX_FILES} photos.`);
      break;
    }
    accepted.push(file);
  }
  return { accepted, errors };
}

export function contactQuoteMissing(values: ContactQuoteValues): boolean {
  return !values.firstName.trim()
    || !values.phone.trim()
    || !values.email.trim()
    || values.interests.length === 0
    || !values.windows.trim()
    || !values.message.trim();
}

export function buildContactQuoteLead(values: ContactQuoteValues, sourcePage: string, fileUrls: string[]): LeadInput {
  const message = [
    `What are you interested in?: ${values.interests.join(", ")}`,
    `Number of windows: ${values.windows.trim()}`,
    `Message/More Information: ${values.message.trim()}`,
  ].join("\n");
  return {
    name: `${values.firstName.trim()} ${values.lastName.trim()}`.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    suburb: values.suburb.trim(),
    message,
    sourcePage,
    fileUrls,
    formType: "contact_quote",
    website: values.website ?? "",
    company: values.company ?? "",
  };
}

export function submitContactQuote(
  values: ContactQuoteValues,
  sourcePage: string,
  fileUrls: string[],
  send: (body: LeadInput) => Promise<{ error: Error | null }>,
) {
  return send(buildContactQuoteLead(values, sourcePage, fileUrls));
}
