# 04 "Build your package" configurator + intake survey (`/start`)

Goal: the first thing a lead fills in. It tells me what they want, gives them a
price range instantly, and creates a lead in the portal. Calm, one question per
screen, progress bar, under 3 minutes.

Steps (each a screen, back/next, saved to localStorage as they go):
1. About you: name, business name, email, mobile, region.
2. Your current site: URL (optional), social links (Facebook, Instagram, LinkedIn).
   Consent tick: "You can capture my current site to build a free preview."
3. What you need: pick a package card (Fresh Coat / Renovation / Full Rebuild,
   from the DB) or "Not sure, help me choose" (3 quick questions recommend one).
4. Add-ons: toggle cards with price and a one-line "what you get" (Google Business
   Profile, email signatures, branded email templates, branded invoices, domain email
   + DNS, brand mini-kit, social profile glow-up, photo glow-up, review engine,
   online booking, online payments, extra page, copy refresh, print-ready files,
   migration + old-site cancellation, tutorial videos, newsletter, privacy/terms,
   bilingual / te reo Māori = quote).
   Live total panel: subtotal excl GST, GST 15%, total incl GST, deposit 50%.
5. Your goals: what should the new site do (multi-select + free text), sites you
   admire (up to 5 links), must-keep content, deadline.
6. Review + send. Showcase consent tick ("You may share before/after images of my
   site; I can withdraw this any time"). Terms link.

On submit:
- Create `client` + `project` (stage 1 "Spark" -> 2 "Before capture") + store answers
  in `intake_answers` and the chosen package/add-ons as a draft `quote`.
- Email me (Resend) a summary with a one-click link to the lead card.
- Email the lead a calm confirmation: what happens next, when they'll see a preview.
- No payment here. Nothing is charged until they accept their preview (prompt 07).

Anti-spam: honeypot + rate limit. Validate everything server-side.
CHECKPOINT: walk through it on mobile; show the lead card and both emails.
