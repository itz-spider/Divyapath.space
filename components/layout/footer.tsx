import Link from "next/link";
import { Flower2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const exploreLinks = [
  { href: "/religions", label: "Religions" },
  { href: "/books", label: "Books" },
  { href: "/search", label: "Search" },
];

const accountLinks = [
  { href: "/profile", label: "Profile" },
  { href: "/bookmarks", label: "Bookmarks" },
  { href: "/settings", label: "Settings" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Logo and tagline */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Flower2 className="h-6 w-6 text-primary" />
              <span className="font-heading text-xl font-bold">DivyaPath</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Explore sacred texts from world religions. Find inspiration in
              timeless wisdom.
            </p>
          </div>

          {/* Explore */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Explore</h4>
            <ul className="space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Account</h4>
            <ul className="space-y-2">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Legal</h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} DivyaPath. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built with love for seekers of wisdom
          </p>
        </div>
      </div>
    </footer>
  );
}
