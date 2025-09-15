-- Migration to create names table
CREATE TABLE names (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO names (name) VALUES 
  ('João Silva'),
  ('Maria Santos'),
  ('Pedro Oliveira');

