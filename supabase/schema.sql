-- Airborne Acres: site_content table schema
-- Run this in your Supabase SQL Editor

-- Create the site_content table
CREATE TABLE IF NOT EXISTS site_content (
  id SERIAL PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Public can read all content
CREATE POLICY "Public read access" ON site_content
  FOR SELECT USING (true);

-- Only authenticated users can update content
CREATE POLICY "Authenticated update access" ON site_content
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Only authenticated users can insert content
CREATE POLICY "Authenticated insert access" ON site_content
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Seed initial content
INSERT INTO site_content (key, value) VALUES
  ('hero', '{
    "headline": "Soar Above the Ordinary",
    "subheadline": "Experience the freedom of powered paragliding at Airborne Acres",
    "cta_text": "Start Your Pilot Journey",
    "cta_link": "#classes"
  }'::jsonb),
  ('about', '{
    "title": "Welcome to Airborne Acres",
    "content": "More than just a training facility — Airborne Acres is your paramotoring home base. Picture yourself launching at sunrise with fellow pilots, gathering around the fire pit to share flight stories, and embarking on cross-country missions with a community that shares your passion for the sky. We built this place for pilots like you — adventurers seeking freedom, connection, and unforgettable moments in the air."
  }'::jsonb),
  ('classes', '{
    "title": "Training Packages",
    "subtitle": "From first flight to confident pilot",
    "packages": [
      {
        "name": "Discovery Flight",
        "price": "$249",
        "description": "Experience the thrill of paramotoring with a tandem flight",
        "features": ["30-minute tandem flight", "Ground school overview", "Equipment introduction", "Photo & video included"],
        "featured": false
      },
      {
        "name": "Pilot Certification",
        "price": "$3,500",
        "description": "Complete training program to become a certified paramotor pilot",
        "features": ["10-day intensive program", "Ground handling mastery", "Solo flight training", "Weather & safety courses", "USPPA certification", "Lifetime pilot community access"],
        "featured": true
      },
      {
        "name": "Advanced Skills",
        "price": "$1,200",
        "description": "Take your flying to the next level with advanced techniques",
        "features": ["Cross-country navigation", "Thermal flying basics", "Emergency procedures", "Night flight orientation"],
        "featured": false
      }
    ]
  }'::jsonb),
  ('community', '{
    "title": "The Airborne Acres Lifestyle",
    "subtitle": "Join a community of adventurers",
    "features": [
      {"title": "Sunrise Launches", "description": "Start your day soaring through golden morning light"},
      {"title": "Fire Pit Gatherings", "description": "Share stories and plan adventures with fellow pilots"},
      {"title": "X-Country Missions", "description": "Explore breathtaking landscapes on group expeditions"},
      {"title": "Pilot Network", "description": "Connect with experienced mentors and flying buddies"}
    ]
  }'::jsonb)
ON CONFLICT (key) DO NOTHING;
