# Architecture rules
- Keep the original wealth intake component and submission behavior separate from the business-trust front door so existing workflows remain backward compatible.
- Business-trust field definitions live in a shared edge-function module imported by frontend form/detail and server validation so every captured answer has a consistent map.
- Store intake types and new answers inside existing intake_submissions.form_responses; treat missing intakeType as wealth structure to retain old records.
- Submit new business-trust and guide requests through a server-validated public function; persist before best-effort email/CRM work, using stored records for automation rather than trusting caller-supplied notification content.
- Preserve account roles and read restrictions; never grant public access to submission details to support email links.
- Serve the guide at the fixed public PDF path when supplied; until then that path shows an explicit unavailable state rather than a fabricated guide.