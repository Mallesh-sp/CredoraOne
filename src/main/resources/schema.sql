CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  guest_hash CHAR(64) NOT NULL UNIQUE,
  display_name VARCHAR(64) NOT NULL DEFAULT 'Developer',
  career_goal VARCHAR(40) NOT NULL DEFAULT 'Java backend',
  bookmarks JSON NOT NULL,
  shortlist JSON NOT NULL,
  created_at TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS assessment_results (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  attempt_id CHAR(36) NOT NULL,
  kind VARCHAR(14) NOT NULL,
  topic INT NOT NULL,
  title VARCHAR(80) NOT NULL,
  score INT NOT NULL,
  total INT NOT NULL,
  answers JSON NOT NULL,
  completed_at TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP(3),
  CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT unique_attempt UNIQUE(user_id, attempt_id),
  CONSTRAINT valid_score CHECK(score >= 0 AND score <= total),
  INDEX recent_results(user_id,id)
) ENGINE=InnoDB;

-- Phase 1 user IDs and assessment rows stay intact. Only registered accounts can log in.
CREATE TABLE IF NOT EXISTS accounts (
  user_id BIGINT PRIMARY KEY,
  email VARCHAR(254) CHARACTER SET ascii COLLATE ascii_general_ci NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  account_role ENUM('STUDENT','RECRUITER') NOT NULL,
  company VARCHAR(100) NOT NULL DEFAULT '',
  discoverable BOOLEAN NOT NULL DEFAULT FALSE,
  session_version BIGINT NOT NULL DEFAULT 0,
  FOREIGN KEY(user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS recruiter_shortlist (
  recruiter_id BIGINT NOT NULL,
  student_id BIGINT NOT NULL,
  PRIMARY KEY(recruiter_id,student_id),
  FOREIGN KEY(recruiter_id) REFERENCES accounts(user_id),
  FOREIGN KEY(student_id) REFERENCES accounts(user_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS skill_passports (
  certificate_id CHAR(39) PRIMARY KEY,
  user_id BIGINT NOT NULL,
  snapshot LONGTEXT NOT NULL,
  signature CHAR(43) NOT NULL,
  pdf MEDIUMBLOB NOT NULL,
  pdf_signature CHAR(43) NOT NULL,
  issued_at TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP(3),
  revoked_at TIMESTAMP(3) NULL,
  FOREIGN KEY(user_id) REFERENCES users(id),
  INDEX owner_passports(user_id, issued_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS recruiter_reviews (
    recruiter_id BIGINT NOT NULL,
    student_id BIGINT NOT NULL,
    stage VARCHAR(24) NOT NULL,
    notes VARCHAR(1000) NOT NULL,
    PRIMARY KEY (recruiter_id, student_id),
    FOREIGN KEY (recruiter_id,student_id) REFERENCES recruiter_shortlist(recruiter_id,student_id) ON DELETE CASCADE
) ENGINE=InnoDB;
