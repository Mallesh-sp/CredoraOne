# Credora · Phase 5

Spring Boot serves the existing frontend and REST API on the same origin. MySQL stores registered accounts and profiles and results. The SQLite playground remains isolated in a web worker so practice queries cannot change application records.

## Student tools

Use a student account. Set provider keys as service environment variables on Railway, or in an untracked local .env with Docker Compose. Restart the app after configuration. Keep the existing database, signing keys, public domain and JWT settings.

- GEMINI_API_KEY enables Google Gemini. GEMINI_MODEL defaults to gemini-3.1-flash-lite. GET /api/tools/status only checks configuration, not model access, billing or quota. The local keyword comparison and viva templates remain available independently.
- Résumé analyzer → Analyze with Gemini sends the reviewed text (1–12,000 characters) and role for feedback. Remove private information first. Local PDF extraction reads up to ten pages.
- Project viva → Generate with Gemini reads public GitHub repository metadata in the browser. The model gets the repository name, language, description and up to 30 root names, without source files or interview answers.
- Online compiler → Run code submits Java 17 (Main) or Python 3.12 to Judge0 CE. Public service availability can vary. To use Judge0 CE through RapidAPI, configure JUDGE0_API_KEY with a valid RapidAPI subscription key for that API. Check provider quotas and fees before activating. The default example takes 12 13 as input and prints 25.
- The server accepts only the two listed languages and sends source and stdin to Judge0, never running user code on the application host. Drafts persist in page memory until refresh. Avoid secrets or confidential code. External providers may retain submissions.
- Application limits are per minute per running instance. AI allows 4 requests per student and 12 overall, compiler 10 per student and 40 overall. Six calls can run concurrently. These limits do not guarantee zero billing. Use provider-side quotas and unbilled accounts.
- Use Swagger UI for the four /api/tools operations. 403 indicates a CSRF or account role issue, 429 indicates a rate limit, 502 indicates an upstream error, 503 indicates missing configuration and 504 indicates a timeout. Unit tests mock external services. A successful mock test does not verify live provider availability.

## Windows quick start

1. Extract the ZIP and open the Phase5 folder in VS Code.
2. Start Docker Desktop in Linux container mode.
3. Open Terminal > New Terminal and run the following in PowerShell.

```powershell
.\Start-Credora.ps1
```

The launcher creates a local .env with a random DB password on the first run, starts the two containers, and opens http://localhost:8080/ once ready. First build needs internet. If script execution is restricted, use the commands below in the extracted folder.

```powershell
if (-not (Test-Path .env)) { Set-Content .env ("DB_PASSWORD=" + [guid]::NewGuid().ToString("N")) -Encoding Ascii }
docker compose up --build -d
docker compose logs -f app
```

Open http://localhost:8080/ after startup. Use the same hostname and browser each time. Stop with `docker compose down`. Keep the named volume and .env for future runs. Do not commit .env or share your session cookie.

## Without Docker

Install JDK 21, Maven 3.9 and MySQL 8.4. In MySQL Workbench run the following once with a new password of your choice.

```sql
CREATE DATABASE IF NOT EXISTS credora CHARACTER SET utf8mb4;
CREATE USER 'credora'@'localhost' IDENTIFIED BY 'replace-with-your-own-password';
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, REFERENCES ON credora.* TO 'credora'@'localhost';
```

From the project directory in PowerShell run

```powershell
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new('',(Read-Host 'MySQL password' -AsSecureString)).Password
mvn spring-boot:run
```

For another database endpoint set DB_URL and DB_USER. Defaults are in src/main/resources/application.properties. The app creates missing tables on startup from schema.sql. Open the HTTP address above, not the HTML file directly.

## Try both roles

1. Open Register, select Student and enter your name, email and password. A successful registration signs you in. Use a unique password of at least 10 characters and up to 72 UTF-8 bytes.
2. Complete a Java assessment. Reload and check Skill passport and Activity log.
3. Open the avatar and choose a career goal. Sharing is off by default. To appear in the recruiter directory, check the sharing option and save.
4. Open a private window or a different browser. Register a Recruiter with a different email address. A company name is optional. Refresh the list, search by name or skill and save a candidate. Shortlists belong to each recruiter.
5. Disable sharing from the student profile. Refresh the recruiter directory to verify that the student disappears. Shared links remain active until you revoke them separately. Downloaded files cannot be recalled.
6. Sign out and sign back in. Sign out invalidates the account's existing JWTs on all devices. The app uses a shared cookie within one browser profile. Use separate browser profiles for simultaneous accounts.

## Issue and verify

1. As a student, finish Beginner, Intermediate and Advanced for one subject (15 questions per level) and let the save finish. Open Skill passport → Issue certificate. This authorizes link access independently of directory visibility. Use a name supported by the bundled DM Sans fonts, for example a Latin spelling.
2. Download PDF and choose Verify. Anyone with the printed verification code (including older certificate IDs) can view the signed record at /verify.html until revocation. Test Copy link in a private browser window. The public page shows name, UTC issue date, unique ID and subject scores. Choose the downloaded file to compare it locally against the server's SHA-256 digest. Any byte change causes a mismatch. A QR alone cannot prove the surrounding document is genuine.
3. Retake a test and issue again. The older signed record remains unchanged. Identical requests on the same UTC day reuse the latest active certificate. There is no pass threshold. Each certificate records completion and the actual score on the latest eligible attempt per subject.
4. Choose Revoke to disable the link and download. Clearing results revokes every link. Archived snapshots and original PDFs remain in MySQL. Old unsigned links are unsupported.

### Hosting and keys

Localhost QR links only work on the server computer. For phone scans, deploy the Spring app and persistent MySQL behind a reachable HTTPS domain. Configure PUBLIC_BASE_URL to that origin (e.g. https://skills.example.org) and SECURE_COOKIE=true before issuing. The local Compose port binds to loopback for a same-host reverse proxy. Changing the origin cannot rewrite a PDF already issued. Use a new issuance after revoking an old local certificate. Keep verification query strings out of proxy and analytics logs. Treat links as private bearer credentials.

A separate HMAC-SHA256 key authenticates snapshots and original PDF bytes. Back up keys/passport.key (Compose volume signing) securely with the database. Alternatively configure PASSPORT_SECRET as a stable Base64 encoding of at least 32 random bytes before first issuance. Never reuse JWT_SECRET. Losing or changing the passport key breaks verification. This design relies on a trusted online server. It does not provide an offline PDF signature or independent identity verification.

## Database and migration

Back up Phase 2 first. Stop the old app. To reuse Docker data, keep its private .env and start Compose with the same project name as before (set COMPOSE_PROJECT_NAME in .env to the old project name). Otherwise the new folder creates a fresh database. Startup adds skill_passports. Legacy assessment rows remain visible in history but lack server-graded responses. Only completed 45-question subjects qualify for new certificates. Older attempts remain in the activity log. Previously issued snapshots remain valid.


When pointed at a Phase 1 database the startup script creates accounts and recruiter_shortlist alongside users and assessment_results. Existing guest rows remain unlinked. Creating a new account does not claim guest history. Back up a previous database and stop the previous service before using the same port or database. Docker Compose creates a new volume per project by default.

The role for API authorization is accounts.account_role. The profile field role is a career goal only. Existing Phase 1 columns on users remain for database compatibility. A random placeholder hash on newly registered rows is never used for login.

## Recruiter workspace

Register as Recruiter, or sign in with a recruiter account. In another browser profile, a student can opt in under My profile. Refresh the directory to see current shared records. Search by name or career goal, select a subject, save a candidate and open View profile. Save an interview stage and private notes. Stage changes are internal and send no invitation. Removing the candidate permanently clears that recruiter's notes. Opting out hides a profile and blocks further review updates. Existing notes remain private and are available again on opt-in. Legacy practice scores are labeled separately. No sample candidates are generated by the app.

## Swagger UI

Open /swagger-ui/index.html and /openapi.json on the app host. Swagger UI is bundled locally. Sign in on the app in the same browser before trying a protected request. Use test accounts only. Writes change the active database. Keep the static spec in sync with controllers.

## REST endpoints

The frontend requests GET /api/auth/csrf and sends the returned header name and token on writes. Keep cookies and send X-Credora with value 1. The server sets a two-hour HttpOnly JWT cookie on successful login and registration. Frontend code uses the same origin and never stores credentials in LocalStorage.

| Method | Path | Access |
| --- | --- | --- |
| POST | /api/auth/register | Create STUDENT or RECRUITER with name, email, password, role and optional company |
| POST | /api/auth/login | Email and password |
| POST | /api/auth/logout | Signed-in user |
| GET, PUT | /api/profile | Current user's profile only |
| GET, POST, DELETE | /api/results | Student's own records only |
| GET | /api/recruiter/candidates | Recruiters see shared names, career goals and latest subject scores |
| PUT | /api/recruiter/shortlist/{id}?selected=true | Recruiter saves a visible candidate. Use false to remove |
| PUT | /api/recruiter/shortlist/{id}/review | Private stage and notes for a shared, saved student |
| GET, POST | /api/passports | Student lists or issues own credentials |
| DELETE | /api/passports/{id} | Owner revokes |
| GET | /api/passports/{id}/certificate.pdf | Owner downloads active original |
| GET | /api/verify?token=... | Public signed token lookup, 404 invalid, 410 revoked |

For subject results send kind "assessment", UUID attemptId, zero-based topic, title (Beginner, Intermediate or Advanced) and responses (15 nonblank strings in level order). The server rejects client-supplied correctness flags. Keep assessment-key.json aligned with subject-questions.js when editing questions.

## Development and testing

Run `mvn test` on JDK 21 for JUnit 5 and Mockito tests. No MySQL instance is required for these unit tests. The Maven package step runs them automatically. Startup adds the recruiter_reviews table using schema.sql. Keep the existing MySQL database, public URL and signing keys for an upgrade.

Run the tests against a disposable MySQL database. They create test accounts and practice records. With the app running use Python 3 and Node 22+ in this folder.

```powershell
python test_api.py
npm install --no-save jsdom@26
node test_ui.cjs
```

The API test covers duplicate registration, incorrect passwords, role restrictions, isolation, profile changes, sharing, shortlisting, retries, logout and login. The UI test uses a simulated browser DOM with the actual web app and MySQL API.

## Deployment boundaries

This package is for local development. The original hosted prototype is separate. Recruiters self-register without identity checks. Students choose whether to share with all recruiter accounts. The browser includes a fixed practice question bank and feedback. The server grades subject responses independently, but there is no proctoring. Mock, SQL and viva activity is client-reported and excluded from certificates. Email verification, password recovery and login throttling are outside this iteration. Add these before opening the service to the public.

By default a fresh JWT signing key is generated at startup. Restarting the backend signs everyone out, but profiles and results remain in MySQL. To persist sessions across restarts, set JWT_SECRET to Base64-encoded random bytes (at least 32 bytes) using a secret manager. Use HTTPS with SECURE_COOKIE=true for deployment. Keep secrets out of source control.

## Upgrading an existing deployment

Keep DB_URL, DB_USER, DB_PASSWORD, JWT_SECRET, PASSPORT_SECRET, persisted keys and PUBLIC_BASE_URL unchanged. Preserve the existing database and volumes. New certificates use CR- and earlier SP- links remain valid. Existing signed PDFs keep their original branding. API clients should send X-Credora: 1.
