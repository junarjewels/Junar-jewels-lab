# JUNAR development status

## Scope and safety
All work in this branch is for **JUNAR Jewels Lab only**. The production repository is not modified. This is a development preview and must not accept real orders or store real customer information.

## Added in v0.1
- Isolated admin dashboard at /admin/.
- Responsive sections for overview, orders, CRM, catalogue, complaints, finance, analytics and reviews.
- Clearly labelled sample KPI and order data.
- Read-only reference to the existing three published 925-silver SKUs.
- Initial PostgreSQL schema for customers, products, orders, order items, payments, shipments, complaints, reviews, expenses, consent, notifications, Sheets sync and audit logs.
- Row Level Security enabled on schema tables. No public access policies are granted.

## Known limits
- Dashboard is a static UI prototype; it has no authentication. Do not treat it as a secure private admin application.
- No live database, payment gateway, email, WhatsApp, courier, Sheets sync or analytics is connected.
- No real customer or financial records are present.
- Complaint timing and decision workflows are not yet wired to delivery events.
- Legal policies require India-specific professional review before publication.

## Next implementation sequence
1. Test the UI and accessibility.
2. Create a separate Supabase development project; configure Auth, admin roles and least-privilege RLS policies.
3. Add Edge Functions for order creation, payment webhooks and idempotency.
4. Implement private evidence storage and complaint lifecycle.
5. Add accounting ledger and reports.
6. Integrate email, WhatsApp and courier only after business accounts and consent workflows are ready.
7. Add Google Sheets as a one-way reporting projection from the database.
8. Add consent-gated analytics and policy pages.
9. Run functional, security and end-to-end tests before deployment.

## Accounting and time
Money is stored as integer paise. Tax is separate from revenue. Payment status is separate from order status. COD counts as cash received only after collection is confirmed. Store timestamps as timestamptz and render business deadlines in Asia/Kolkata. A 48-hour marker must never automatically extinguish a legally valid claim.
