-- Create posts table
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_url TEXT NOT NULL,
  keyword TEXT,
  content TEXT,
  found_time TIMESTAMP DEFAULT now(),
  source TEXT DEFAULT 'facebook_search',
  created_at TIMESTAMP DEFAULT now()
);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  comment_text TEXT NOT NULL,
  comment_time TIMESTAMP DEFAULT now(),
  created_at TIMESTAMP DEFAULT now()
);

-- Create keywords table
CREATE TABLE IF NOT EXISTS keywords (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  keyword TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

-- Create bot_stats table for logging
CREATE TABLE IF NOT EXISTS bot_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  posts_found INTEGER DEFAULT 0,
  valid_customers INTEGER DEFAULT 0,
  comments_posted INTEGER DEFAULT 0,
  errors INTEGER DEFAULT 0,
  recorded_at TIMESTAMP DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_posts_found_time ON posts(found_time);
CREATE INDEX IF NOT EXISTS idx_posts_keyword ON posts(keyword);
CREATE INDEX IF NOT EXISTS idx_posts_source ON posts(source);
CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);
CREATE INDEX IF NOT EXISTS idx_comments_time ON comments(comment_time);

-- Insert default keywords
INSERT INTO keywords (keyword) VALUES 
  ('cần xưởng may'),
  ('tìm xưởng may'),
  ('may áo đồng phục'),
  ('may áo lớp'),
  ('gia công áo thun'),
  ('cần may áo số lượng lớn')
ON CONFLICT (keyword) DO NOTHING;
