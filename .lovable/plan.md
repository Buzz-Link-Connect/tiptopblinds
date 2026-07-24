Plan: create two new public legal pages — `/privacy` and `/terms` — using the existing site layout and design system, then wire them into routing and the sitemap.

What will be built
1. `src/pages/PrivacyPolicy.tsx`
   - Matches the existing page structure (Layout, hero section, container, prose-style sections).
   - Hero: "Privacy Policy" with effective date.
   - Sections:
     - App-owned editable content qualifier and shared-responsibility note.
     - Who we are (business name, ABN 34 165 431 014, address, email, phone).
     - What information we collect (contact forms, enquiries, showroom bookings, estimator usage).
     - Cookies and analytics (Google Analytics, GTM).
     - Third-party integrations (LeadConnector chat, Calendly, Buzzlink Connect CRM).
     - How we use and store data, retention, and security practices.
     - Your rights (access, correction, deletion) and how to contact us.
     - No certification or absolute compliance claims.
2. `src/pages/TermsOfService.tsx`
   - Same layout.
   - Sections:
     - App-owned editable content qualifier.
     - Acceptance of terms.
     - Use of the site and intellectual property.
     - External links.
     - Limitation of liability.
     - Governing law (Victoria, Australia).
     - Changes to terms and contact details.
3. Routing
   - Add lazy imports and `<Route path="/privacy" ... />` and `<Route path="/terms" ... />` in `src/components/AnimatedRoutes.tsx`.
   - Footer already links to `/privacy` and `/terms`; no footer changes required.
4. SEO / metadata
   - Per-page `title`, `meta name="description"`, `og:*`, `twitter:*`, and `canonical` set via `useEffect` (same pattern as `Contact.tsx`).
   - JSON-LD `BreadcrumbList` for each page.
5. Sitemap
   - Append `/privacy` and `/terms` entries to `public/sitemap.xml` with current date and `monthly` change frequency.

Design and content rules
- Use only semantic Tailwind tokens (`bg-secondary`, `text-foreground`, `text-muted-foreground`, `container`, `section-padding`, etc.).
- Keep the 5th-grade reading level and problem-solving tone used elsewhere.
- No hardcoded colors, no detached trust-center styling, no custom Markdown rendering.
- No claims of GDPR/HIPAA/PCI/SOC 2/ISO compliance or "no vulnerabilities".
- Attribute platform hosting facts generically ("managed web platform") and avoid the Lovable brand name per project white-labeling rules.

Verification
- Run a build/typecheck after edits.
- Use the browser preview to confirm `/privacy` and `/terms` render, footer links work, and metadata appears in the document head.