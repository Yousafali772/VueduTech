-- VU Edu Tech — TiDB Cloud schema
-- TiDB Cloud console > cluster > SQL Editor mein yeh poora script chala dein.
-- Database naam: vuedutech (pehle CREATE DATABASE chala lein agar na ho)

CREATE DATABASE IF NOT EXISTS vuedutech;
USE vuedutech;

CREATE TABLE IF NOT EXISTS users (
  id          BIGINT PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(120) NOT NULL,
  whatsapp    VARCHAR(20)  NOT NULL UNIQUE,   -- 03xxxxxxxxx
  email       VARCHAR(160) NULL,
  password_hash VARCHAR(128) NULL,  -- PBKDF2-SHA256, plain kabhi nahi
  password_salt VARCHAR(64) NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS payments (
  id            BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id       BIGINT NULL,
  whatsapp      VARCHAR(20) NOT NULL,
  plan          ENUM('pro','lms_support') NOT NULL DEFAULT 'pro',
  amount_pkr    INT NOT NULL,                 -- Pro 1000, LMS Support 4500
  method        VARCHAR(30) NOT NULL DEFAULT 'easypaisa',
  reference     VARCHAR(80) NULL,             -- Easypaisa transaction ID (student screenshot se)
  status        ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  verified_at   TIMESTAMP NULL,
  KEY idx_payments_status (status),
  KEY idx_payments_whatsapp (whatsapp)
);

CREATE TABLE IF NOT EXISTS pro_codes (
  id            BIGINT PRIMARY KEY AUTO_INCREMENT,
  code          VARCHAR(40) NOT NULL UNIQUE,
  payment_id    BIGINT NULL,
  whatsapp      VARCHAR(20) NULL,
  status        ENUM('active','revoked') NOT NULL DEFAULT 'active',
  issued_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY idx_pro_codes_code (code)
);

CREATE TABLE IF NOT EXISTS lms_requests (
  id            BIGINT PRIMARY KEY AUTO_INCREMENT,
  whatsapp      VARCHAR(20) NOT NULL,
  course_code   VARCHAR(20) NULL,
  request_type  VARCHAR(60) NOT NULL DEFAULT 'guidance',  -- guidance / project / assignment-help
  details       TEXT NULL,
  status        ENUM('new','in_progress','done') NOT NULL DEFAULT 'new',
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY idx_lms_status (status)
);

CREATE TABLE IF NOT EXISTS sessions (
  id          BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id     BIGINT NOT NULL,
  token_hash  VARCHAR(128) NOT NULL UNIQUE,  -- asal token sirf cookie mein
  expires_at  TIMESTAMP NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY idx_sessions_user (user_id)
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id          BIGINT PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(120) NOT NULL,
  whatsapp    VARCHAR(20) NULL,
  message     TEXT NOT NULL,
  status      ENUM('new','replied') NOT NULL DEFAULT 'new',
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY idx_contact_status (status)
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id          BIGINT PRIMARY KEY AUTO_INCREMENT,
  whatsapp    VARCHAR(20) NULL UNIQUE,
  email       VARCHAR(160) NULL UNIQUE,
  status      ENUM('active','unsubscribed') NOT NULL DEFAULT 'active',
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS mcq_scores (
  id          BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id     BIGINT NOT NULL,
  subject     VARCHAR(40) NOT NULL,
  score       INT NOT NULL,
  total       INT NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY idx_mcq_user (user_id)
);

CREATE TABLE IF NOT EXISTS admin_logs (
  id          BIGINT PRIMARY KEY AUTO_INCREMENT,
  action      VARCHAR(80) NOT NULL,
  detail      VARCHAR(500) NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
