-- DivyaPath Performance Indexes

-- Religions indexes
CREATE INDEX idx_religions_slug ON religions(slug);

-- Books indexes
CREATE INDEX idx_books_slug ON books(slug);
CREATE INDEX idx_books_religion_id ON books(religion_id);
CREATE INDEX idx_books_is_featured ON books(is_featured);

-- Chapters indexes
CREATE INDEX idx_chapters_book_id_number ON chapters(book_id, number);
CREATE INDEX idx_chapters_slug ON chapters(slug);

-- Verses indexes
CREATE INDEX idx_verses_chapter_id_number ON verses(chapter_id, number);
CREATE INDEX idx_verses_book_id ON verses(book_id);

-- Bookmarks indexes
CREATE INDEX idx_bookmarks_user_id ON bookmarks(user_id);
CREATE INDEX idx_bookmarks_verse_id ON bookmarks(verse_id);

-- Reading History indexes
CREATE INDEX idx_reading_history_user_id ON reading_history(user_id);
CREATE INDEX idx_reading_history_user_book ON reading_history(user_id, book_id);

-- Full-text search indexes
CREATE INDEX idx_verses_fts ON verses
  USING GIN (to_tsvector('english', text || ' ' || coalesce(translation, '')));

CREATE INDEX idx_books_fts ON books
  USING GIN (to_tsvector('english', title || ' ' || coalesce(description, '')));
