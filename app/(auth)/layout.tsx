import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="w-full max-w-md px-4">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block">
            <h1 className="text-3xl font-heading font-bold text-primary">
              DivyaPath
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Sacred Wisdom for the Modern Soul
            </p>
          </Link>
        </div>
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
