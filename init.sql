-- PostgreSQL 初始化脚本
-- 创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS suanshu;

-- 连接到数据库
\c suanshu;

-- 创建用户表（如果需要用户系统）
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 创建会话表（如果需要）
CREATE TABLE IF NOT EXISTS sessions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    session_token VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 创建使用统计表
CREATE TABLE IF NOT EXISTS usage_stats (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    operation_type VARCHAR(20) NOT NULL,
    difficulty_level VARCHAR(20) NOT NULL,
    problems_count INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(session_token);
CREATE INDEX IF NOT EXISTS idx_usage_stats_user_id ON usage_stats(user_id);
CREATE INDEX IF NOT EXISTS idx_usage_stats_created_at ON usage_stats(created_at);

-- 插入默认管理员用户（可选）
-- INSERT INTO users (username, email, password_hash) VALUES
-- ('admin', 'admin@example.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYRiR3u5qB9N8n1r5B6m8d7v9w0x1c2y3z4');

-- 插入示例使用统计
INSERT INTO usage_stats (user_id, operation_type, difficulty_level, problems_count) VALUES
(1, 'add', '10以内', 100),
(1, 'sub', '10以内', 100),
(1, 'mul', '100以内', 100),
(1, 'div', '100以内', 100);