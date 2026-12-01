import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60dvh] w-full max-w-md flex-col items-center justify-center px-4 text-center">
      <p className="text-5xl font-semibold text-primary">404</p>
      <h1 className="mt-3 text-lg font-semibold">Page not found</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        That page doesn&apos;t exist or hasn&apos;t been published yet.
      </p>
      <Button asChild className="mt-5">
        <Link href="/subjects">Browse subjects</Link>
      </Button>
    </div>
  );
}
