-- 创建数据库
CREATE DATABASE ai_words;

-- 使用数据库
\c ai_words;

-- 创建扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- 创建用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    avatar TEXT,
    cefr_level VARCHAR(10) DEFAULT 'A1',
    preferences JSONB,
    last_active_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建单词表
CREATE TABLE words (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    text VARCHAR(255) UNIQUE NOT NULL,
    part_of_speech VARCHAR(50) NOT NULL,
    phonetic VARCHAR(255) NOT NULL,
    frequency INTEGER NOT NULL,
    level VARCHAR(10) NOT NULL CHECK (level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
    audio_url TEXT,
    image_url TEXT,
    definitions JSONB,
    examples JSONB,
    tags TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 插入示例单词数据
INSERT INTO words (text, part_of_speech, phonetic, frequency, level, definitions, examples) VALUES
('accomplish', 'verb', '/əˈkʌmplɪʃ/', 1500, 'B1', 
 '[{"meaning": "to succeed in doing something", "chinese": "完成，实现"}, {"meaning": "to achieve or complete something successfully", "chinese": "成功完成"}]',
 '[{"sentence": "She accomplished her goal of learning English.", "chinese": "她实现了学习英语的目标。", "difficulty": 1, "register": "daily"}, {"sentence": "The team accomplished the project ahead of schedule.", "chinese": "团队提前完成了项目。", "difficulty": 2, "register": "academic"}]');