# Credora backend only

Keep the existing frontend and Railway deployment unchanged. Use Dockerfile.render for this package. The standard Dockerfile in the original repository still targets the existing deployment.

## Fresh TiDB setup

1. Reset the exposed TiDB password before use. Keep all credentials out of source control. Use new, separate Base64 keys generated from at least 32 random bytes each for JWT_SECRET and PASSPORT_SECRET. Store both in a password manager and retain them across restarts. Never use the exposed values.
2. On credora-db, main branch, run these read-only queries in SQL Editor.

    SHOW TABLES FROM credora;
    SHOW VARIABLES LIKE 'tidb_enable_check_constraint';
    SHOW VARIABLES LIKE 'foreign_key_checks';

3. If either check is absent or disabled, stop and review. For an interrupted setup with only Credora tables, run deploy/Credora-TiDB.sql to create missing tables and check the email collation. Existing tables remain unchanged. Expect total_tables = 6 and email_ok = 1. Do not change global settings or remove constraints. If the database is empty and both checks are on, select credora and run the original src/main/resources/schema.sql once in SQL Editor. No Railway dump is needed for a new database. Do not import historical data. Inspect warnings before proceeding.
4. Run SHOW TABLES FROM credora again. Expect accounts, assessment_results, recruiter_reviews, recruiter_shortlist, skill_passports and users. Verify the score check with SHOW CREATE TABLE credora.assessment_results and the foreign keys with SHOW CREATE TABLE credora.recruiter_reviews. If schema creation was partial, stop and retain the exact error.
5. With Docker Desktop running, open Windows PowerShell in the extracted folder. Run the following in a new process.

    powershell.exe -NoProfile -File .\deploy\Local-TiDB.ps1

The script prompts for credentials locally and uses environment variables. MySQL Connector/J verifies TLS identity through the JVM trust store. Stop on TLS errors. The container uses a local HTTP cookie override only for this test. Docker administrators can inspect container environment variables. Press Ctrl+C after testing.

## Smoke checks

Open http://localhost:8080/swagger-ui/index.html and check /openapi.json loads. GET /api/auth/csrf should return 200. A signed-out GET /api/profile should return 401. The homepage is excluded. Use test accounts only for registration, login, results, recruiter access and PDF issuance. A local test cannot verify a production QR link. Local QR links require a frontend serving verify.html at the configured origin.

The render profile checks required tables and columns without writes. JDBC has no Hibernate schema validator. The SQL checks do not prove type or constraint compatibility. FRONTEND_ORIGIN supplies PUBLIC_BASE_URL for verification links. Browser CORS and Strict cookies still need review before connecting a separate frontend in Phase 5. Old Railway accounts and certificate records remain only on Railway.
