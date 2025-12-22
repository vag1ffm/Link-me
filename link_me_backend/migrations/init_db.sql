-- ============================================
-- Link Me Database Schema
-- Complete database initialization script
-- ============================================

-- ============================================
-- 1. USERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    user_id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    middle_name VARCHAR(100),
    dob DATE,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    username VARCHAR(30) UNIQUE NOT NULL,
    mailing_subscription BOOLEAN DEFAULT false,
    sms_subscription BOOLEAN DEFAULT false,
    avatar_url VARCHAR(500),
    user_key UUID DEFAULT gen_random_uuid() UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 2. PROFILES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS profiles (
    profile_id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    title VARCHAR(255),
    bio TEXT,
    avatar_url VARCHAR(500),
    theme VARCHAR(50) DEFAULT 'default',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 3. LINKS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS links (
    link_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    url VARCHAR(500) NOT NULL,
    icon VARCHAR(255),
    thumbnail_url VARCHAR(500),
    position INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 4. PROJECTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS projects (
    project_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    url VARCHAR(500),
    thumbnail_url TEXT,
    tags VARCHAR(500),
    role VARCHAR(100),
    status VARCHAR(20) DEFAULT 'in_progress',
    start_date DATE,
    end_date DATE,
    position INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 5. PLANS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS plans (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    period VARCHAR(20),
    description TEXT,
    popular BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 6. PLAN_FEATURES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS plan_features (
    id SERIAL PRIMARY KEY,
    plan_id INTEGER NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
    feature TEXT NOT NULL,
    "order" INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 7. USER_LOGIN TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_login (
    user_login_id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    failed_attempts INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 8. ACCESS_TOKEN TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS access_token (
    access_token_id SERIAL PRIMARY KEY,
    email VARCHAR(155) NOT NULL,
    access_token_hash TEXT NOT NULL,
    refresh_token_hash TEXT NOT NULL,
    access_token_expires_at TIMESTAMP NOT NULL,
    refresh_token_expires_at TIMESTAMP NOT NULL,
    domain VARCHAR(255),
    storage_token_access TEXT
);

-- ============================================
-- 9. USER_TECH_CATEGORIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_tech_categories (
    category_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    name VARCHAR(50) NOT NULL,
    icon VARCHAR(50) DEFAULT 'Code',
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 10. USER_TECHNOLOGIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_technologies (
    tech_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    category_id INTEGER NOT NULL REFERENCES user_tech_categories(category_id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 11. ACTIVE_PLAN TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS active_plan (
    active_plan_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    plan_id INTEGER NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
    date_start TIMESTAMP NOT NULL,
    date_exp TIMESTAMP NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    auto_renew BOOLEAN NOT NULL DEFAULT false,
    next_payment_date TIMESTAMP,
    payment_interval VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_user_key ON users(user_key);
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_links_user_id ON links(user_id);
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id);
CREATE INDEX IF NOT EXISTS idx_plan_features_plan_id ON plan_features(plan_id);
CREATE INDEX IF NOT EXISTS idx_user_login_email ON user_login(email);
CREATE INDEX IF NOT EXISTS idx_user_login_user_id ON user_login(user_id);
CREATE INDEX IF NOT EXISTS idx_access_token_email ON access_token(email);
CREATE INDEX IF NOT EXISTS idx_access_token_refresh_hash ON access_token(refresh_token_hash);
CREATE INDEX IF NOT EXISTS idx_access_token_access_expires_at ON access_token(access_token_expires_at);
CREATE INDEX IF NOT EXISTS idx_access_token_refresh_expires_at ON access_token(refresh_token_expires_at);
CREATE INDEX IF NOT EXISTS idx_user_tech_categories_user_id ON user_tech_categories(user_id);
CREATE INDEX IF NOT EXISTS idx_user_technologies_user_id ON user_technologies(user_id);
CREATE INDEX IF NOT EXISTS idx_user_technologies_category_id ON user_technologies(category_id);
CREATE INDEX IF NOT EXISTS idx_active_plan_user_id ON active_plan(user_id);
CREATE INDEX IF NOT EXISTS idx_active_plan_plan_id ON active_plan(plan_id);
CREATE INDEX IF NOT EXISTS idx_active_plan_is_active ON active_plan(is_active);

-- ============================================
-- FUNCTIONS
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- ============================================
-- TRIGGERS
-- ============================================
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_links_updated_at BEFORE UPDATE ON links
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_plans_updated_at BEFORE UPDATE ON plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_login_updated_at BEFORE UPDATE ON user_login
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_tech_categories_updated_at BEFORE UPDATE ON user_tech_categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_technologies_updated_at BEFORE UPDATE ON user_technologies
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_active_plan_updated_at BEFORE UPDATE ON active_plan
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- INITIAL DATA
-- ============================================
-- Insert default plans
INSERT INTO plans (name, price, period, description, popular) VALUES
('Free', 0.00, NULL, 'Perfect for getting started', false),
('Pro', 5.00, 'month', 'Everything you need to stand out', true),
('Team', 12.00, 'month', 'For teams and organizations', false)
ON CONFLICT (name) DO NOTHING;

-- Insert features for Free plan (only if not exists)
DO $$
DECLARE
    free_plan_id INTEGER;
BEGIN
    SELECT id INTO free_plan_id FROM plans WHERE name = 'Free';
    IF free_plan_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM plan_features WHERE plan_id = free_plan_id) THEN
        INSERT INTO plan_features (plan_id, feature, "order") VALUES
        (free_plan_id, 'Basic profile customization', 1),
        (free_plan_id, 'Up to 5 social links', 2),
        (free_plan_id, 'Mobile-responsive design', 3),
        (free_plan_id, 'ProfileLink subdomain', 4);
    END IF;
END $$;

-- Insert features for Pro plan (only if not exists)
DO $$
DECLARE
    pro_plan_id INTEGER;
BEGIN
    SELECT id INTO pro_plan_id FROM plans WHERE name = 'Pro';
    IF pro_plan_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM plan_features WHERE plan_id = pro_plan_id) THEN
        INSERT INTO plan_features (plan_id, feature, "order") VALUES
        (pro_plan_id, 'Advanced profile customization', 1),
        (pro_plan_id, 'Unlimited social links', 2),
        (pro_plan_id, 'Tech stack showcase', 3),
        (pro_plan_id, 'Analytics dashboard', 4),
        (pro_plan_id, 'Remove ProfileLink branding', 5),
        (pro_plan_id, 'Priority support', 6);
    END IF;
END $$;

-- Insert features for Team plan (only if not exists)
DO $$
DECLARE
    team_plan_id INTEGER;
BEGIN
    SELECT id INTO team_plan_id FROM plans WHERE name = 'Team';
    IF team_plan_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM plan_features WHERE plan_id = team_plan_id) THEN
        INSERT INTO plan_features (plan_id, feature, "order") VALUES
        (team_plan_id, 'All Pro features', 1),
        (team_plan_id, 'Custom domain', 2),
        (team_plan_id, 'Team management', 3),
        (team_plan_id, 'Multiple profiles', 4),
        (team_plan_id, 'Advanced analytics', 5),
        (team_plan_id, 'API access', 6),
        (team_plan_id, 'Dedicated account manager', 7);
    END IF;
END $$;

