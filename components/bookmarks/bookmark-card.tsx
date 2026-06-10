"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { removeBookmark, updateBookmarkNote } from "@/lib/actions/bookmarks";
import { useRouter } from "next/navigation";

interface BookmarkCardProps {
  bookmark: {
    id: string;
    user_id: string;
    verse_id: string;
    book_id: string;
    chapter_id: string;
    note: string | null;
    created_at: string;
    verse?: { number: number; text: string } | null;
    chapter?: { number: number; title: string } | null;
    book?: { title: string; slug: string } | null;
  };
  bookSlug: string;
}

export function BookmarkCard({ bookmark, bookSlug }: BookmarkCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [note, setNote] = useState(bookmark.note || "");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const verse = bookmark.verse as { number: number; text: string } | null;
  const chapter = bookmark.chapter as { number: number; title: string } | null;

  const verseText = verse?.text || "Verse text unavailable";
  const verseNumber = verse?.number || 0;
  const chapterNumber = chapter?.number || 0;

  async function handleSaveNote() {
    setIsLoading(true);
    await updateBookmarkNote(bookmark.id, bookmark.user_id, note);
    setIsEditing(false);
    setIsLoading(false);
    toast({
      title: "Note updated",
      description: "Your bookmark note has been saved.",
    });
  }

  async function handleDelete() {
    setIsLoading(true);
    await removeBookmark(bookmark.id, bookmark.user_id);
    toast({
      title: "Bookmark removed",
      description: "The bookmark has been deleted.",
    });
    router.refresh();
    setIsLoading(false);
  }

  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-sm leading-relaxed line-clamp-2 mb-2">
          {verseText}
        </p>

        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Ch.{chapterNumber}:V.{verseNumber}
          </p>
          <p className="text-xs text-muted-foreground">
            {new Date(bookmark.created_at).toLocaleDateString()}
          </p>
        </div>

        {bookmark.note && !isEditing && (
          <div className="mt-2 p-2 bg-muted rounded text-sm">
            <span className="text-xs font-medium text-muted-foreground">
              Note:{" "}
            </span>
            {bookmark.note}
          </div>
        )}

        {isEditing && (
          <div className="mt-3 flex gap-2">
            <Input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note..."
              className="text-sm"
            />
            <Button size="sm" onClick={handleSaveNote} disabled={isLoading}>
              Save
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </Button>
          </div>
        )}

        <div className="flex items-center gap-2 mt-3">
          <Link href={`/read/${bookSlug}/${chapterNumber}#verse-${verseNumber}`}>
            <Button size="sm" variant="outline">
              Read
            </Button>
          </Link>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsEditing(!isEditing)}
          >
            {bookmark.note ? "Edit Note" : "Add Note"}
          </Button>
          {showDeleteConfirm ? (
            <div className="flex gap-1 ml-auto">
              <Button
                size="sm"
                variant="destructive"
                onClick={handleDelete}
                disabled={isLoading}
              >
                Confirm
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              className="ml-auto text-destructive hover:text-destructive"
              onClick={() => setShowDeleteConfirm(true)}
            >
              Delete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
