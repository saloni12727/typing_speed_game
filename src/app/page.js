import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_22%)]" />

      <div className="relative w-full max-w-4xl rounded-[2rem] border border-border/70 bg-card/60 p-8 shadow-sm backdrop-blur md:p-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-full border border-border/70 bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground">
            Next.js + shadcn production UI
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Train Your Speed.
            <br />
            Master Your Accuracy.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            A polished typing practice experience with live stats, clean visuals,
            and a premium dark interface built for serious practice sessions.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="rounded-xl px-8">
              <Link href="/game">Start Playing</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-xl px-8">
              <Link href="/game">View Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}