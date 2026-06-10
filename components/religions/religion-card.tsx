import Link from "next/link";
import type { Religion } from "@/types/database";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ReligionCardProps {
  religion: Religion;
}

export function ReligionCard({ religion }: ReligionCardProps) {
  return (
    <Link href={`/religion/${religion.slug}`} className="group block">
      <Card className="h-full transition-all duration-200 hover:shadow-lg hover:scale-[1.02]"
        style={{ borderLeftColor: religion.color, borderLeftWidth: "4px" }}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg text-white text-lg font-bold"
                style={{ backgroundColor: religion.color }}
              >
                {religion.icon_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={religion.icon_url}
                    alt={religion.name}
                    className="h-6 w-6"
                  />
                ) : (
                  religion.name.charAt(0)
                )}
              </div>
              <CardTitle className="text-lg group-hover:text-primary transition-colors">
                {religion.name}
              </CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {religion.description}
          </p>
          <Badge variant="secondary">
            {religion.book_count} {religion.book_count === 1 ? "book" : "books"}
          </Badge>
        </CardContent>
      </Card>
    </Link>
  );
}
