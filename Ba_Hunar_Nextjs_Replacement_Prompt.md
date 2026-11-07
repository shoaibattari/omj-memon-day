You are a senior Next.js developer and visual designer. Work inside my EXISTING Next.js project and replace the old Karachi Youth Talk event with my new women’s AI masterclass. Implement the complete change in code; do not stop at a plan or design description.

EXISTING APP
https://shoaib-memon-omj.vercel.app/

Use the existing repository as the implementation source. Inspect package.json, routes, components, styles, assets, metadata and export utilities before editing. Keep the working framework version, package manager and Vercel deployment setup. Do not create a second app or a new deployment project.

The existing public app has:
• / — event landing page with registration, countdown, event information and WhatsApp links.
• /dp — photo, full name and designation inputs, live attendee DP preview, download and WhatsApp sharing.
• /pass — photo, full name and designation inputs, live entry-pass preview, download and WhatsApp sharing.
Preserve these routes and useful working functionality, then rebrand every screen and exported image consistently.

PRIMARY DESIGN REFERENCE
The ATTACHED NEW EVENT POSTER is the visual source of truth. Match its identity closely across the entire app: pearl ivory and blush-lavender background, sage panels, deep burgundy lettering, champagne-gold borders, silk-like curves, warm subtle glow and dignified women of different ages. The existing app is a functional reference; the attached poster defines the NEW appearance.

CONFIRMED EVENT CONTENT — USE EXACTLY
Urdu title: با ہنر با اختیار
Urdu tagline: AI سے آمدنی تک
English transliteration: Ba Hunar Ba Ikhtiyar
Event label: FREE MASTERCLASS FOR WOMEN
Main campaign heading: ZERO TO PRO
Supporting line: Learn to Use AI to Earn from Home
Date: Sunday, 15 November 2026
Time: 3:30 PM, Pakistan Standard Time
Timezone: Asia/Karachi
Countdown target: 2026-11-15T15:30:00+05:00
Venue: Hoor Bai Hajiani Bantva Memon Community Hall
Admission: Free
Availability wording: Limited Seats
Organisers: Bantva Memon Jamat and Rise N Shine
Audience: Women; Memon and non-Memon welcome.
Trainer name available from the campaign: Ms. Saba Vayani. Use her name without invented qualifications, achievements, biography or portrait. If no approved portrait exists, use a typographic trainer card.
Primary CTA: Register Free Now
Secondary CTA: Join WhatsApp Community

This is an onsite masterclass at the stated hall. Do not describe it as an online event, a hybrid event, or an eight-session course. The phrase “from home” describes the skills’ potential application, not the masterclass’s attendance mode. Do not invent an end time, street address, certificate, refreshments, giveaways, seat count or guaranteed earnings.

BRANDING AND ASSETS
1. Use BOTH actual organisation logos from the provided campaign assets: Bantva Memon Jamat and Rise N Shine. Preserve their lettering, colours, proportions and original artwork. Keep the blue Bantva logo and the multicolour Rise N Shine logo in their original colours.
2. Do not use the old OMJ/Okhai Memon logo as a substitute for Bantva Memon Jamat. They are different organisations.
3. Prefer supplied original logo files. If only the poster exists, use clean, non-destructive crops of its actual logos when readable, and list high-resolution originals as a remaining asset dependency. Never redraw, approximate, stretch or generate replacement logos.
4. Use the supplied poster in a crisp, uncropped hero poster card with a larger-view option. All important event text must also exist as selectable HTML.
5. Reuse the poster’s women imagery where suitable. Keep ages, modest Pakistani clothing and headscarf variety consistent. Do not identify the illustrated women as actual attendees or trainers. Do not add unrelated male speaker photography or generic robot imagery.
6. On mobile, keep both logos, title, date, time and registration action clear and readable.
7. Preserve existing developer attribution if present; update the event-specific organiser footer separately.

VISUAL SYSTEM
Use these approximate starting tokens, adjusting them against the supplied poster:
--ivory: #FFF9F0
--lavender: #E9D7EB
--blush: #F4E4EB
--sage: #D7DDC8
--burgundy: #69083F
--gold: #D5A14A
--ink: #3D2233

Build a polished light-theme site. Use burgundy-filled primary buttons with subtle gold edging, ivory/gold text where contrast permits, restrained soft shadows, rounded panels and generous spacing. Avoid the old navy/neon-yellow identity, neon effects, excessive sparkles and childish decoration.

Use a refined serif for major English campaign headings and a readable sans serif for body text. Render the Urdu title and tagline using a properly loaded Urdu font such as Noto Nastaliq Urdu, correct RTL direction and sufficient line height. Keep English controls and dates LTR. Handle the mixed “AI” and Urdu line without reversing its order. Wait for fonts before image export.

HOME PAGE
Create these sections in this order:
1. Branded navigation: both logos, short event identity, Home, Event DP, Entry Pass and Register.
2. Hero: exact Urdu title and tagline, FREE MASTERCLASS FOR WOMEN, ZERO TO PRO, supporting line, date/time/venue details, Limited Seats, prominent registration CTA, WhatsApp CTA and supplied poster.
3. Short emotional introduction in simple Roman Urdu:
“Apne liye kuch naya seekhne ka waqt aa gaya hai. AI ko samajhne, apni creativity ko kaam mein laane aur ghar se earning ki taraf pehla qadam barhane ke liye hamare saath shamil hon.”
4. Countdown to the confirmed start time. Once it reaches zero, show “The scheduled start time has arrived” rather than leaving “Live Now” displayed indefinitely. Do not infer that the event has ended without an end time.
5. Purpose section: beginner-friendly introduction to AI, practical everyday and creative applications, and exploring how skills can support work or a home business. Present these as broad programme aims, not a fabricated detailed syllabus. State that earning depends on skills, practice and opportunities; avoid income guarantees.
6. Audience section: students, homemakers, professionals and home-business owners. Welcoming, respectful and easy to scan.
7. Trainer card using the supplied trainer name only.
8. Event details and venue, with Add to Calendar. Leave the event end unspecified unless supplied. Use a supplied verified Maps URL; otherwise show the venue text without guessing a map pin.
9. Community action area linking to /dp and /pass with an “Invite a friend” WhatsApp sharing action.
10. FAQ answering only confirmed information: free entry, women’s audience, date, time, onsite venue and registration method. Do not promise mobile-only participation or a certificate without confirmation.
11. Final registration CTA and footer with both organisers.

Use short English and simple Roman Urdu copy; retain the correct Urdu programme identity. No lorem ipsum, invented testimonials or fake enrolment counters.

DP GENERATOR — /dp
Rebrand the live preview AND the downloaded image using the poster identity, both logos, exact programme name, date, time and venue.
• Full name is required.
• Designation is optional; label it “About You (Optional)” with examples such as Student, Homemaker or Entrepreneur.
• Photo is optional; allow a tasteful name-only DP for women who prefer not to share a photo.
• If a photo is uploaded, offer crop/position/zoom, replacement and removal. Process it locally; do not upload it to an unrelated server.
• Use a square 1080 × 1080 export with safe margins, sharp logos and correct Urdu.
• Include “I’m Attending” and “Free Masterclass for Women.”
• Handle long names, Urdu names, invalid files and export failures.
• Use a local canvas/export solution compatible with the existing project and loaded fonts.
• WhatsApp sharing should use native file sharing where supported, with a download-plus-text-share fallback. Never claim a file was attached if only text was shared.

ENTRY PASS — /pass
Rebrand both preview and export. Keep the confirmed event identity, both logos, participant name, optional designation, date, start time, venue and “Free Entry.”
• Apply the same optional-photo privacy choice.
• Preserve a legible downloadable pass layout on mobile.
• Inspect how registration and any pass IDs work before changing them.
• A client-generated image or random ID must not be described as verified registration or guaranteed admission.
• If the existing system has real registration verification, integrate it correctly with the new event.
• If it only creates a decorative pass, explain briefly that the attendee must complete official registration. Do not generate a fake QR code or imply a security check.
• Never mix old-event participant data with the new event.

CONFIGURATION AND LINKS
Create one typed event configuration module for titles, event date/time, venue, organiser names, assets, registration URL, WhatsApp community URL, contact details, Maps URL and optional trainer assets. Read the same values everywhere, including downloads and metadata.

The new registration URL, WhatsApp community invitation, organiser contact and Maps link have not been supplied in this brief. Do not copy the old event’s Google Forms, WhatsApp invitation, inquiry number or Maps location. Inspect the repository for explicitly approved new-event values; otherwise keep those config fields empty and list them as launch dependencies.

Until a real registration link is configured, show a clear “Registration link coming soon” state rather than a working-looking dead button. Hide unavailable contact/map/community actions or show an honest unavailable state. No “#” links or invented URLs. Do not add a new database or authentication system merely to replace the old Google Form.

REMOVE STALE EVENT CONTENT
Search the entire project, including metadata, manifests, structured data, alt text, exported templates and share text, for the former event:
Karachi Youth Talk, KYT26, Soban Attari, The Okhai Memon Jamat, OMJ organiser branding, 27 September, 7–9 PM, Husein Ebrahim Sports Complex, old questions form, old organiser names and old event-specific phone numbers.
Replace event-specific occurrences appropriately. Preserve unrelated developer credits and infrastructure. Do not delete registration records or unrelated project data.

TECHNICAL AND QUALITY REQUIREMENTS
• Reuse the installed Next.js architecture; use TypeScript and existing styling conventions.
• Preserve Server Components where appropriate; use client components for upload, preview, downloads and countdown.
• Keep one source of truth for event data and design tokens.
• Add page titles, descriptions, favicon and share image reflecting the new event. Use the real production base URL from configuration.
• Use accurate Event structured data only for known fields; do not fabricate an address, endDate, rating or availability count.
• Provide responsive layouts from 320px upward; no horizontal overflow.
• Respect reduced motion, keyboard navigation, visible focus, labels, alt text and colour contrast.
• Optimise images and reserve dimensions to prevent layout shift.
• Check font/image loading and cross-origin canvas issues before enabling downloads.

IMPLEMENTATION ACCEPTANCE
Run the project’s existing build and appropriate type checks. Check /, /dp and /pass directly and via navigation. Verify:
1. Every page and exported asset uses the new theme and both correct logos.
2. Urdu title/tagline remain correct, including in downloaded images.
3. All event details agree with the central configuration.
4. Countdown uses Pakistan time.
5. DP/pass downloads work with and without photos, including long and Urdu names.
6. Missing links have honest fallback states.
7. No old-event links or branding survive in attendee-facing content.
8. No pass falsely implies confirmed admission.
9. Mobile registration actions remain accessible without covering content.

Complete all feasible implementation work before asking questions. If an asset or destination is missing, build the rest and report the exact dependency. Do not deploy a broken registration flow or publish to a different project.

At completion, report changed files, checks actually run, remaining asset/link dependencies and whether the existing app was deployed. Never claim deployment or successful checks that did not occur.

