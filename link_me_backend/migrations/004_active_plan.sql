-- Create active_plan table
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

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_active_plan_user_id ON active_plan(user_id);
CREATE INDEX IF NOT EXISTS idx_active_plan_plan_id ON active_plan(plan_id);
CREATE INDEX IF NOT EXISTS idx_active_plan_is_active ON active_plan(is_active);

-- Create trigger for updated_at
CREATE TRIGGER update_active_plan_updated_at BEFORE UPDATE ON active_plan
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

