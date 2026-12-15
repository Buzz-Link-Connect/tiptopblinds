import { useEffect, useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { requestGuestUploads, signPlanUploads } from "@/lib/guestSubmissions.functions";
import { sendToGhl } from "@/lib/sendToGhl";
import {
  CONTACT_INTERESTS,
  CONTACT_PHOTO_ACCEPT,
  CONTACT_PHOTO_HELPER,
  CONTACT_PHOTO_MAX_FILES,
  contactQuoteMissing,
  selectContactPhotos,
  submitContactQuote,
  type ContactQuoteValues,
} from "@/lib/contactQuote";

interface SelectedPhoto {
  file: File;
  previewUrl: string;
  key: string;
}

const EMPTY_FORM: ContactQuoteValues = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  suburb: "",
  interests: [],
  windows: "",
  message: "",
  website: "",
  company: "",
};

const labelClass = "mb-1.5 block text-sm font-medium text-foreground";
const fieldClass = "h-12 rounded-md border-0 bg-secondary/60 px-5 text-sm";

const ContactQuoteForm = () => {
  const { toast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const photosRef = useRef<SelectedPhoto[]>([]);
  const [form, setForm] = useState<ContactQuoteValues>(EMPTY_FORM);
  const [photos, setPhotos] = useState<SelectedPhoto[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(() => () => {
    photosRef.current.forEach((photo) => URL.revokeObjectURL(photo.previewUrl));
  }, []);

  const setField = (field: keyof ContactQuoteValues) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const toggleInterest = (interest: string) => {
    setForm((current) => ({
      ...current,
      interests: current.interests.includes(interest)
        ? current.interests.filter((item) => item !== interest)
        : [...current.interests, interest],
    }));
  };

  const handleFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    const result = selectContactPhotos(photos.map((photo) => photo.file), selected);
    const added = result.accepted.map((file, index) => ({
      file,
      previewUrl: URL.createObjectURL(file),
      key: `${file.name}-${file.lastModified}-${crypto.randomUUID()}-${index}`,
    }));
    setPhotos((current) => [...current, ...added]);
    setPhotoError(result.errors.join(" "));
    event.target.value = "";
  };

  const removePhoto = (key: string) => {
    setPhotos((current) => {
      const removed = current.find((photo) => photo.key === key);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return current.filter((photo) => photo.key !== key);
    });
    setPhotoError("");
  };

  const uploadPhotos = async (): Promise<string[]> => {
    if (photos.length === 0) return [];
    const folder = crypto.randomUUID();
    const files = photos.map((photo) => photo.file);
    const { uploads, ticket } = await requestGuestUploads({
      data: {
        bucket: "contact-plans",
        folder,
        uploadType: "contact-photo",
        files: files.map((file) => ({ name: file.name, size: file.size, type: file.type })),
      },
    });
    if (!ticket || uploads.length !== files.length) {
      throw new Error("Not every photo could be prepared for upload.");
    }

    const paths: string[] = [];
    for (let index = 0; index < uploads.length; index += 1) {
      const upload = uploads[index]!;
      const file = files[index]!;
      const { error } = await supabase.storage.from("contact-plans").uploadToSignedUrl(upload.path, upload.token, file);
      if (error) throw new Error(`${file.name} could not be uploaded.`);
      paths.push(upload.path);
    }

    const { urls } = await signPlanUploads({ data: { folder, paths, ticket } });
    if (urls.length !== files.length) throw new Error("Not every photo could be prepared for delivery.");
    return urls;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (contactQuoteMissing(form)) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    if (photos.length > CONTACT_PHOTO_MAX_FILES) {
      setPhotoError(`You can add up to ${CONTACT_PHOTO_MAX_FILES} photos.`);
      return;
    }

    setIsSubmitting(true);
    try {
      const fileUrls = await uploadPhotos();
      const { error } = await submitContactQuote(form, window.location.pathname, fileUrls, sendToGhl);
      if (error) throw error;

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "form_submission",
        form_name: "contact_quote",
        form_location: window.location.pathname,
      });
      toast({
        title: "Thank you — your enquiry has been sent.",
        description: fileUrls.length > 0
          ? `Your details and all ${fileUrls.length} photos have been received.`
          : "Your details have been received.",
      });
      photos.forEach((photo) => URL.revokeObjectURL(photo.previewUrl));
      setForm(EMPTY_FORM);
      setPhotos([]);
      setPhotoError("");
    } catch {
      toast({
        title: "Your enquiry was not sent",
        description: "Please try again. Your selected photos are still here.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 md:p-8" data-form-name="B-008-CUF. Contact Us Form (on the website)">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-first-name" className={labelClass}>First Name *</label>
          <Input id="contact-first-name" autoComplete="given-name" maxLength={50} required value={form.firstName} onChange={setField("firstName")} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="contact-last-name" className={labelClass}>Last Name</label>
          <Input id="contact-last-name" autoComplete="family-name" maxLength={50} value={form.lastName} onChange={setField("lastName")} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="contact-phone" className={labelClass}>Phone *</label>
          <Input id="contact-phone" type="tel" autoComplete="tel" maxLength={20} required value={form.phone} onChange={setField("phone")} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>Email *</label>
          <Input id="contact-email" type="email" autoComplete="email" maxLength={255} required value={form.email} onChange={setField("email")} className={fieldClass} />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-suburb" className={labelClass}>Suburb</label>
        <Input id="contact-suburb" autoComplete="address-level2" maxLength={100} value={form.suburb} onChange={setField("suburb")} className={fieldClass} />
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium text-foreground">What are you interested in? (tick all that apply) *</legend>
        <div className="grid grid-cols-1 gap-x-5 gap-y-2.5 sm:grid-cols-2">
          {CONTACT_INTERESTS.map((interest, index) => (
            <label key={interest} className="flex cursor-pointer items-start gap-2.5 text-sm text-foreground">
              <input
                type="checkbox"
                checked={form.interests.includes(interest)}
                onChange={() => toggleInterest(interest)}
                required={index === 0 && form.interests.length === 0}
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
              />
              <span>{interest}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="contact-windows" className={labelClass}># Number of Windows *</label>
        <Input id="contact-windows" inputMode="numeric" maxLength={50} required value={form.windows} onChange={setField("windows")} className={fieldClass} />
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className={labelClass}>Message/More Information *</label>
        <Textarea id="contact-message" rows={4} maxLength={700} required value={form.message} onChange={setField("message")} className="rounded-md border-0 bg-secondary/60 px-5 py-4 text-sm" />
      </div>

      <div className="mt-5">
        <label htmlFor="contact-window-photos" className={labelClass}>Upload Your Pictures Here For a Faster Quote</label>
        <input
          ref={inputRef}
          id="contact-window-photos"
          type="file"
          accept={CONTACT_PHOTO_ACCEPT}
          multiple
          onChange={handleFiles}
          className="sr-only"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-border bg-secondary/40 px-4 py-5 text-sm text-foreground transition-colors hover:border-primary"
        >
          <Upload className="h-4 w-4" /> Choose photos
        </button>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">{CONTACT_PHOTO_HELPER}</p>
          <p className="text-xs font-medium text-foreground" aria-live="polite">{photos.length} of {CONTACT_PHOTO_MAX_FILES} photos</p>
        </div>
        {photoError && <p role="alert" className="mt-2 text-sm text-destructive">{photoError}</p>}
        {photos.length > 0 && (
          <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5" aria-label="Selected photos">
            {photos.map((photo, index) => (
              <li key={photo.key} className="relative aspect-square overflow-hidden rounded-md border border-border bg-secondary">
                <img src={photo.previewUrl} alt={`Selected window ${index + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  aria-label={`Remove ${photo.file.name}`}
                  onClick={() => removePhoto(photo.key)}
                  className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-foreground/80 text-background transition-opacity hover:bg-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={setField("website")} />
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" tabIndex={-1} autoComplete="off" value={form.company} onChange={setField("company")} />
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-6 h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center normal-case tracking-normal">
        {isSubmitting ? "Sending your enquiry…" : "Book An In-Home Design Consultation"}
      </Button>
    </form>
  );
};

export default ContactQuoteForm;
