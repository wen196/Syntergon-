-- 人生翻译官 V1.0 MySQL schema reference.
-- 微信云开发可按同名集合建 users / emotion_records / growth_records / life_map_choices / astro_profiles / ai_conversations。

CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  openid VARCHAR(128) NOT NULL UNIQUE,
  nickname VARCHAR(64) NOT NULL DEFAULT '旅人',
  avatar VARCHAR(512),
  membership ENUM('free', 'monthly', 'yearly') NOT NULL DEFAULT 'free',
  vip_expire DATETIME NULL,
  checkin_days INT NOT NULL DEFAULT 1,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE emotion_records (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  content TEXT NOT NULL,
  emotion VARCHAR(16) NOT NULL,
  ai_summary TEXT,
  emotion_source TEXT,
  potential_need TEXT,
  improvement_advice TEXT,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE growth_records (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  title VARCHAR(128) NOT NULL,
  content TEXT NOT NULL,
  record_type VARCHAR(32) NOT NULL DEFAULT 'reflection',
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE life_map_choices (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  node_key VARCHAR(64) NOT NULL,
  choice_label VARCHAR(64) NOT NULL,
  choice_result TEXT NOT NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE astro_profiles (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  sign VARCHAR(16) NOT NULL,
  birth_date DATE NOT NULL,
  birth_time TIME NULL,
  birth_place VARCHAR(128) NOT NULL,
  profile_json JSON NOT NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE ai_conversations (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  role ENUM('user', 'assistant') NOT NULL,
  content TEXT NOT NULL,
  create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
