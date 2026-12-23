SELECT id, guest_hash, display_name, career_goal, bookmarks, shortlist, created_at FROM users LIMIT 0;
SELECT id, user_id, attempt_id, kind, topic, title, score, total, answers, completed_at FROM assessment_results LIMIT 0;
SELECT user_id, email, password_hash, account_role, company, discoverable, session_version FROM accounts LIMIT 0;
SELECT recruiter_id, student_id FROM recruiter_shortlist LIMIT 0;
SELECT certificate_id, user_id, snapshot, signature, pdf, pdf_signature, issued_at, revoked_at FROM skill_passports LIMIT 0;
SELECT recruiter_id, student_id, stage, notes FROM recruiter_reviews LIMIT 0;

SELECT id, recruiter_id, student_id, job_role, starts_ms, duration_minutes, meet_url, instructions, status, version, interview_round, interview_type, interviewer_name, interviewer_title FROM interviews LIMIT 0;
