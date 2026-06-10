-- DivyaPath Database Functions

-- Search content: returns matching verses with book/chapter info
CREATE OR REPLACE FUNCTION search_content(
  search_query text,
  result_limit integer DEFAULT 20
)
RETURNS TABLE (
  verse_id uuid,
  verse_number integer,
  verse_text text,
  verse_translation text,
  chapter_id uuid,
  chapter_number integer,
  chapter_title text,
  book_id uuid,
  book_title text,
  book_slug text,
  religion_name text,
  rank real
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    v.id AS verse_id,
    v.number AS verse_number,
    v.text AS verse_text,
    v.translation AS verse_translation,
    c.id AS chapter_id,
    c.number AS chapter_number,
    c.title AS chapter_title,
    b.id AS book_id,
    b.title AS book_title,
    b.slug AS book_slug,
    r.name AS religion_name,
    ts_rank(
      to_tsvector('english', v.text || ' ' || coalesce(v.translation, '')),
      plainto_tsquery('english', search_query)
    ) AS rank
  FROM verses v
  JOIN chapters c ON c.id = v.chapter_id
  JOIN books b ON b.id = v.book_id
  JOIN religions r ON r.id = b.religion_id
  WHERE to_tsvector('english', v.text || ' ' || coalesce(v.translation, ''))
    @@ plainto_tsquery('english', search_query)
  ORDER BY rank DESC
  LIMIT result_limit;
END;
$$ LANGUAGE plpgsql STABLE;

-- Get daily quote: returns today's quote with full details
CREATE OR REPLACE FUNCTION get_daily_quote()
RETURNS TABLE (
  quote_id uuid,
  verse_id uuid,
  verse_number integer,
  verse_text text,
  verse_translation text,
  chapter_id uuid,
  chapter_number integer,
  chapter_title text,
  book_id uuid,
  book_title text,
  book_slug text,
  religion_id uuid,
  religion_name text,
  religion_color text
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    dq.id AS quote_id,
    v.id AS verse_id,
    v.number AS verse_number,
    v.text AS verse_text,
    v.translation AS verse_translation,
    c.id AS chapter_id,
    c.number AS chapter_number,
    c.title AS chapter_title,
    b.id AS book_id,
    b.title AS book_title,
    b.slug AS book_slug,
    r.id AS religion_id,
    r.name AS religion_name,
    r.color AS religion_color
  FROM daily_quotes dq
  JOIN verses v ON v.id = dq.verse_id
  JOIN chapters c ON c.id = v.chapter_id
  JOIN books b ON b.id = v.book_id
  JOIN religions r ON r.id = dq.religion_id
  WHERE dq.date = CURRENT_DATE
    AND dq.is_active = true
  LIMIT 1;
END;
$$ LANGUAGE plpgsql STABLE;

-- Update reading progress: upserts reading history
-- Uses SECURITY INVOKER (default) so RLS policies enforce ownership.
-- The p_user_id parameter is validated against auth.uid() as an extra safeguard.
CREATE OR REPLACE FUNCTION update_reading_progress(
  p_user_id uuid,
  p_book_id uuid,
  p_chapter_id uuid,
  p_verse_number integer,
  p_progress numeric
)
RETURNS void AS $$
BEGIN
  -- Verify the caller is acting on their own behalf
  IF p_user_id != auth.uid() THEN
    RAISE EXCEPTION 'Cannot update reading progress for another user';
  END IF;

  INSERT INTO reading_history (user_id, book_id, chapter_id, verse_number, progress_percent, last_read_at)
  VALUES (p_user_id, p_book_id, p_chapter_id, p_verse_number, p_progress, now())
  ON CONFLICT (user_id, book_id)
  DO UPDATE SET
    chapter_id = EXCLUDED.chapter_id,
    verse_number = EXCLUDED.verse_number,
    progress_percent = EXCLUDED.progress_percent,
    last_read_at = now();
END;
$$ LANGUAGE plpgsql;
