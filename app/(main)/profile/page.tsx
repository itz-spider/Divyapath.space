"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { getProfile, getReadingStats } from "@/lib/actions/profile";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import type { Profile } from "@/types/database";

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState({ booksReading: 0, totalBookmarks: 0, chaptersCompleted: 0 });
  const [recentActivity, setRecentActivity] = useState<Record<string, unknown>[]>([]);
  const [memberSince, setMemberSince] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const [profileData, statsData] = await Promise.all([
        getProfile(user.id),
        getReadingStats(user.id),
      ]);

      setProfile(profileData);
      setStats(statsData);

      // Fetch recent reading activity
      const { data: activity } = await supabase
        .from("reading_history")
        .select(
          `
          *,
          book:books(title, slug),
          chapter:chapters(title, number)
        `
        )
        .eq("user_id", user.id)
        .order("last_read_at", { ascending: false })
        .limit(5);

      setRecentActivity(activity || []);

      setMemberSince(
        new Date(user.created_at).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })
      );

      setIsLoading(false);
    }
    loadData();
  }, [router]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
          <Skeleton className="h-24 w-24 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  const initials = profile?.full_name
    ? profile.full_name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
        <Avatar className="h-24 w-24">
          <AvatarImage src={profile?.avatar_url || undefined} />
          <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
        </Avatar>
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-heading font-bold">
            {profile?.full_name || "Anonymous User"}
          </h1>
          {profile?.username && (
            <p className="text-muted-foreground">@{profile.username}</p>
          )}
          <p className="text-sm text-muted-foreground mt-1">
            Member since {memberSince}
          </p>
          <Link href="/settings">
            <Badge variant="outline" className="mt-2 cursor-pointer">
              Edit Profile
            </Badge>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="text-3xl font-bold text-primary">
              {stats.booksReading}
            </div>
            <p className="text-sm text-muted-foreground mt-1">Books Reading</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="text-3xl font-bold text-primary">
              {stats.totalBookmarks}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Verses Bookmarked
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="text-3xl font-bold text-primary">
              {stats.chaptersCompleted}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Chapters Completed
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {recentActivity.length > 0 ? (
            <div className="space-y-4">
              {recentActivity.map((entry) => {
                const book = entry.book as { title: string; slug: string } | null;
                const chapter = entry.chapter as {
                  title: string;
                  number: number;
                } | null;
                return (
                  <div
                    key={entry.id as string}
                    className="flex items-center justify-between py-2 border-b last:border-0"
                  >
                    <div>
                      <p className="font-medium">
                        {book?.title || "Unknown Book"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {chapter?.title || `Chapter ${chapter?.number}`}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(
                        entry.last_read_at as string
                      ).toLocaleDateString()}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">
              No reading activity yet. Start exploring sacred texts!
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
