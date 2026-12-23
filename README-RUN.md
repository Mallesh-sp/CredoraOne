# Credora v1.0 — development and recovery

## Local Windows setup
1. Extract the entire ZIP. Install JDK 21, Maven 3.9 and MySQL 8. Start MySQL.
2. In MySQL as administrator, create a separate local database and user (replace the example password):
   ```sql
   CREATE DATABASE IF NOT EXISTS credora;
   CREATE USER IF NOT EXISTS 'credora'@'localhost' IDENTIFIED BY 'replace-with-local-password';
   GRANT ALL PRIVILEGES ON credora.* TO 'credora'@'localhost';
   ```
3. Double-click RUN-LOCAL.bat and enter the local password. Spring initializes the seven tables from schema.sql. For a fresh database do NOT run interview-upgrade.sql again.
4. Open http://localhost:8080 in a browser after startup. Register separate test student and recruiter accounts. Do not use production data for testing.
5. Edit frontend/ files and reload browser. For backend Java changes stop with Ctrl+C and rerun. VERIFY.bat runs Maven build and existing tests.

Optional local integrations: set GEMINI_API_KEY, GEMINI_MODEL, GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN and GMAIL_FROM in your own environment before starting. Use a test sender. No secrets are bundled. Without these credentials AI/email cannot be fully tested. OneCompiler requires internet. Local passport key is generated under backend/keys; preserve it with local data. JWT sessions reset on restart unless JWT_SECRET is configured.

## Production restore
- Netlify: deploy only frontend/ contents; _redirects points to the existing Render service.
- Render: backend/ contents go to the GitHub backend repository. Use Dockerfile.render and existing Render environment settings. Do not deploy the combined ZIP to Netlify.
- Fresh TiDB database: select the intended database and use database/fresh-schema.sql. Existing database: inspect columns before applying migration; do not rerun it blindly. No live data is included.
- Required Render variables: DB_HOST, DB_PORT (default 4000), DB_NAME, DB_USER, DB_PASSWORD, JWT_SECRET, PASSPORT_SECRET, FRONTEND_ORIGIN. Preserve original passport signing secret to verify old certificates. Optional AI/Gmail variables as above. Keep credentials in a secure password manager, never GitHub or this ZIP.
- Existing live site and database were not modified by this backup.

## Verification status
ZIP integrity passed; all top-level frontend JavaScript files passed Node syntax checks; local HTML script/link/image references checked. Java 21 is available in the verification environment, but Maven, Docker and a configured database are unavailable. Backend compilation, local startup, automated tests, live repository parity and end-to-end API tests remain unverified. The local launcher and local static resource configuration are newly added and have not been runtime-tested. Render schema validation now includes interviews. The master backup removes the legacy Judge0 endpoint in favor of OneCompiler. Production deployment has not been changed.
