-- Create user tech categories table
CREATE TABLE IF NOT EXISTS user_tech_categories (
    category_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    name VARCHAR(50) NOT NULL,
    icon VARCHAR(50) DEFAULT 'Code',  -- Lucide icon name (e.g., "Code", "Server", "Palette")
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create user technologies table
CREATE TABLE IF NOT EXISTS user_technologies (
    tech_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    category_id INTEGER NOT NULL REFERENCES user_tech_categories(category_id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_tech_categories_user_id ON user_tech_categories(user_id);
CREATE INDEX IF NOT EXISTS idx_user_technologies_user_id ON user_technologies(user_id);
CREATE INDEX IF NOT EXISTS idx_user_technologies_category_id ON user_technologies(category_id);

-- Create triggers for updated_at
CREATE TRIGGER update_user_tech_categories_updated_at BEFORE UPDATE ON user_tech_categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_technologies_updated_at BEFORE UPDATE ON user_technologies
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

