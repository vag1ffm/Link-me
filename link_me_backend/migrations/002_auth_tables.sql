-- Create user_login table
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

-- Create access_token table (stores HASHES, not raw tokens)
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

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_user_login_email ON user_login(email);
CREATE INDEX IF NOT EXISTS idx_user_login_user_id ON user_login(user_id);
CREATE INDEX IF NOT EXISTS idx_access_token_email ON access_token(email);
CREATE INDEX IF NOT EXISTS idx_access_token_refresh_hash ON access_token(refresh_token_hash);
CREATE INDEX IF NOT EXISTS idx_access_token_access_expires_at ON access_token(access_token_expires_at);
CREATE INDEX IF NOT EXISTS idx_access_token_refresh_expires_at ON access_token(refresh_token_expires_at);

-- Create trigger for user_login updated_at
CREATE TRIGGER update_user_login_updated_at BEFORE UPDATE ON user_login
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

