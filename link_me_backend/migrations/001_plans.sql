-- Create plans table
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

-- Create plan_features table (many-to-many relationship)
CREATE TABLE IF NOT EXISTS plan_features (
    id SERIAL PRIMARY KEY,
    plan_id INTEGER NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
    feature TEXT NOT NULL,
    "order" INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_plan_features_plan_id ON plan_features(plan_id);

-- Insert default plans
INSERT INTO plans (name, price, period, description, popular) VALUES
('Free', 0.00, NULL, 'Perfect for getting started', false),
('Pro', 5.00, 'month', 'Everything you need to stand out', true),
('Team', 12.00, 'month', 'For teams and organizations', false)
ON CONFLICT (name) DO NOTHING;

-- Insert features for Free plan
INSERT INTO plan_features (plan_id, feature, "order") VALUES
((SELECT id FROM plans WHERE name = 'Free'), 'Basic profile customization', 1),
((SELECT id FROM plans WHERE name = 'Free'), 'Up to 5 social links', 2),
((SELECT id FROM plans WHERE name = 'Free'), 'Mobile-responsive design', 3),
((SELECT id FROM plans WHERE name = 'Free'), 'ProfileLink subdomain', 4);

-- Insert features for Pro plan
INSERT INTO plan_features (plan_id, feature, "order") VALUES
((SELECT id FROM plans WHERE name = 'Pro'), 'Advanced profile customization', 1),
((SELECT id FROM plans WHERE name = 'Pro'), 'Unlimited social links', 2),
((SELECT id FROM plans WHERE name = 'Pro'), 'Tech stack showcase', 3),
((SELECT id FROM plans WHERE name = 'Pro'), 'Analytics dashboard', 4),
((SELECT id FROM plans WHERE name = 'Pro'), 'Remove ProfileLink branding', 5),
((SELECT id FROM plans WHERE name = 'Pro'), 'Priority support', 6);

-- Insert features for Team plan
INSERT INTO plan_features (plan_id, feature, "order") VALUES
((SELECT id FROM plans WHERE name = 'Team'), 'All Pro features', 1),
((SELECT id FROM plans WHERE name = 'Team'), 'Custom domain', 2),
((SELECT id FROM plans WHERE name = 'Team'), 'Team management', 3),
((SELECT id FROM plans WHERE name = 'Team'), 'Multiple profiles', 4),
((SELECT id FROM plans WHERE name = 'Team'), 'Advanced analytics', 5),
((SELECT id FROM plans WHERE name = 'Team'), 'API access', 6),
((SELECT id FROM plans WHERE name = 'Team'), 'Dedicated account manager', 7);

-- Create function if it doesn't exist
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
CREATE TRIGGER update_plans_updated_at BEFORE UPDATE ON plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

