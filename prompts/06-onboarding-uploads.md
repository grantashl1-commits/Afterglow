# 06 Onboarding + uploads (stage 6 and 8)

Goal: the client drops everything in one calm place. No email attachments,
no Dropbox links.

1. Content checklist generated from their package: logo, brand colours, photos per
   page, project write-ups, team bios + headshots, testimonials, contact details,
   social links, inspiration sites. Each item: status (to do / uploaded / approved),
   progress bar on top.
2. Dropzone: drag files or folders, resumable uploads, images + video + PDF + docs,
   per-file progress, thumbnails, 2 GB per file. Files go to private storage
   (Supabase Storage or R2), never public. Tag each file to a checklist item.
3. Short forms instead of "send me your copy": About us, each service, each team
   member, each project (fields mirror the client-site Sanity schema so I can import
   them straight in).
4. Nudge: if nothing is uploaded for 3 days, a friendly reminder email (max 2).
5. Admin "Export to Sanity" button: downloads a seed bundle (NDJSON + files) in the
   same shape as `scripts/seed-sanity.ts` in the Maker Build repo, so content flows
   into the client's Studio in one command.
6. Stage 8 Accounts checklist (client view): create GitHub, Cloudflare, Sanity,
   Resend accounts with their business email, then invite me. Each row: why it's
   needed in one line, "Sign up" button, "I've invited you" tick. Never ask for a
   password; show where the Invite button is with a screenshot.

CHECKPOINT: upload a folder of 50 photos on mobile and desktop; show the admin view.
