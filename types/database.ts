export interface Religion {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon_url: string | null;
  color: string;
  book_count: number;
  created_at: string;
}

export interface Book {
  id: string;
  religion_id: string;
  title: string;
  slug: string;
  description: string;
  author: string | null;
  language: string;
  translation: string | null;
  cover_url: string | null;
  chapter_count: number;
  verse_count: number;
  is_featured: boolean;
  created_at: string;
}

export interface Chapter {
  id: string;
  book_id: string;
  number: number;
  title: string;
  slug: string;
  verse_count: number;
}

export interface Verse {
  id: string;
  chapter_id: string;
  book_id: string;
  number: number;
  text: string;
  translation: string | null;
  transliteration: string | null;
  commentary: string | null;
}

export interface Profile {
  id: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  verse_id: string;
  book_id: string;
  chapter_id: string;
  note: string | null;
  created_at: string;
}

export interface ReadingHistory {
  id: string;
  user_id: string;
  book_id: string;
  chapter_id: string;
  verse_number: number;
  progress_percent: number;
  last_read_at: string;
}

export interface DailyQuote {
  id: string;
  verse_id: string;
  religion_id: string;
  date: string;
  is_active: boolean;
}

export type Database = {
  public: {
    Tables: {
      religions: {
        Row: Religion;
        Insert: Omit<Religion, "id" | "created_at" | "book_count">;
        Update: Partial<Omit<Religion, "id" | "created_at">>;
      };
      books: {
        Row: Book;
        Insert: Omit<Book, "id" | "created_at" | "chapter_count" | "verse_count">;
        Update: Partial<Omit<Book, "id" | "created_at">>;
      };
      chapters: {
        Row: Chapter;
        Insert: Omit<Chapter, "id" | "verse_count">;
        Update: Partial<Omit<Chapter, "id">>;
      };
      verses: {
        Row: Verse;
        Insert: Omit<Verse, "id">;
        Update: Partial<Omit<Verse, "id">>;
      };
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at">;
        Update: Partial<Omit<Profile, "id" | "created_at">>;
      };
      bookmarks: {
        Row: Bookmark;
        Insert: Omit<Bookmark, "id" | "created_at">;
        Update: Partial<Omit<Bookmark, "id" | "created_at">>;
      };
      reading_history: {
        Row: ReadingHistory;
        Insert: Omit<ReadingHistory, "id">;
        Update: Partial<Omit<ReadingHistory, "id">>;
      };
      daily_quotes: {
        Row: DailyQuote;
        Insert: Omit<DailyQuote, "id">;
        Update: Partial<Omit<DailyQuote, "id">>;
      };
    };
  };
};
