-- DivyaPath Initial Schema
-- Creates all tables for the spiritual knowledge platform

-- Religions table
CREATE TABLE religions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  icon_url text,
  color text, -- hex color for accent
  book_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Books table
CREATE TABLE books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  religion_id uuid REFERENCES religions(id),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  author text,
  language text DEFAULT 'Sanskrit',
  translation text,
  cover_url text,
  chapter_count integer DEFAULT 0,
  verse_count integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Chapters table
CREATE TABLE chapters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id uuid REFERENCES books(id) ON DELETE CASCADE,
  number integer NOT NULL,
  title text NOT NULL,
  slug text NOT NULL,
  verse_count integer DEFAULT 0,
  UNIQUE(book_id, number)
);

-- Verses table
CREATE TABLE verses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id uuid REFERENCES chapters(id) ON DELETE CASCADE,
  book_id uuid REFERENCES books(id),
  number integer NOT NULL,
  text text NOT NULL,
  translation text,
  transliteration text,
  commentary text,
  UNIQUE(chapter_id, number)
);

-- Profiles table (linked to Supabase auth.users)
CREATE TABLE profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE,
  full_name text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Bookmarks table
CREATE TABLE bookmarks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  verse_id uuid REFERENCES verses(id) ON DELETE CASCADE,
  book_id uuid REFERENCES books(id),
  chapter_id uuid REFERENCES chapters(id),
  note text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, verse_id)
);

-- Reading history table
CREATE TABLE reading_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  book_id uuid REFERENCES books(id),
  chapter_id uuid REFERENCES chapters(id),
  verse_number integer,
  progress_percent numeric(5,2) DEFAULT 0,
  last_read_at timestamptz DEFAULT now(),
  UNIQUE(user_id, book_id)
);

-- Daily quotes table
CREATE TABLE daily_quotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  verse_id uuid REFERENCES verses(id),
  religion_id uuid REFERENCES religions(id),
  date date UNIQUE NOT NULL,
  is_active boolean DEFAULT true
);

-- Trigger function to auto-create a profile when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users insert
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
