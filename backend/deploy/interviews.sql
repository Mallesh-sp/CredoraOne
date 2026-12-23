CREATE TABLE IF NOT EXISTS interviews (
 id CHAR(36) PRIMARY KEY, recruiter_id BIGINT NOT NULL, student_id BIGINT NOT NULL,
 job_role VARCHAR(100) NOT NULL, starts_ms BIGINT NOT NULL, duration_minutes INT NOT NULL,
 meet_url VARCHAR(200) NOT NULL, instructions VARCHAR(2000) NOT NULL,
 status VARCHAR(20) NOT NULL DEFAULT 'INVITED', version INT NOT NULL DEFAULT 0,
 interview_round VARCHAR(30) NOT NULL DEFAULT '', interview_type VARCHAR(30) NOT NULL DEFAULT '',
 interviewer_name VARCHAR(100) NOT NULL DEFAULT '', interviewer_title VARCHAR(100) NOT NULL DEFAULT '',
 INDEX interview_recruiter(recruiter_id,starts_ms), INDEX interview_student(student_id,starts_ms)
);
