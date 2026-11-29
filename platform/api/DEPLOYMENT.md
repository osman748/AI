# Nova deployment guide — Render + Neon

This is a **zero-cost pilot configuration**, not a production recommendation for real learner records.

## Services
- **Frontend:** Render Static Site (free).
- **API:** Render Web Service (free; sleeps after 15 minutes without inbound traffic and can take about a minute to wake).
- **Database:** Neon Postgres Free (1 GB/project and 100 compute-hours/project/month; compute scales to zero after inactivity).

Official current terms:
- Render free service limitations: https://render.com/docs/free
- Render pricing: https://render.com/pricing
- Neon plan limits: https://neon.com/docs/introduction/plans

## Deploy steps
1. Create a Neon project in a European region close to Ghana (for example, an available Frankfurt region). Copy its pooled or direct PostgreSQL connection string. Use the connection string with SSL enabled (Neon normally supplies `sslmode=require`).
2. In Render, choose **New → Blueprint** and connect the GitHub repository `osman748/AI`. Render reads the root `render.yaml` and creates `nova-api` and `nova-web`.
3. When prompted, provide `DATABASE_URL` for the API from Neon. Do not commit it or paste it into chat. Render generates `JWT_SECRET`; keep it private.
4. Wait for both services to deploy. Check `https://nova-api.onrender.com/api/health/ready`. It should return `{"status":"ready","database":"connected"}`.
5. Open `https://nova-web.onrender.com`, create a learner account and test registration, login, enrolment, progress and research search.
6. Run the seed command once against the deployed database from a trusted environment: `npm run db:seed` in `platform/api`, with `DATABASE_URL` set to the Neon connection string. Do not run seed repeatedly against a populated production database unless you intend to update the starter lessons.
7. Promote the first trusted account to ADMIN using the SQL bootstrap command in `README.md` via Neon's SQL editor. Never expose an admin-registration route.

## Free-tier limitations — do not use for real student records
- Render free API instances sleep after 15 minutes of inactivity; cold starts can take around one minute.
- Render free web services have ephemeral filesystems and can restart at any time.
- Neon Free provides 100 compute-hours per project/month, 1 GB storage and scale-to-zero. Its history/restore window is limited; scheduled backups are not included.
- There is no production SLA, guaranteed availability or robust disaster recovery in this free combination.
- Do not store sensitive personal data, confidential student submissions or irreplaceable research records on this pilot stack. Export and verify backups before any migration.

## Production upgrade path
Before opening public enrolment, move the API to a paid always-on instance, move Neon to a paid plan with scheduled backups/restore retention, enable spend alerts, verify database connection pooling and connection limits, configure domain/HTTPS, monitor errors and latency, test restore from backup, and complete security/accessibility testing. Keep uploaded files in private object storage; the API currently does not expose file uploads.
