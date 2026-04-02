import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GameHeader() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/60 px-6 py-8 shadow-sm backdrop-blur md:px-8 md:py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.04),transparent_24%)]" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex rounded-full border border-border/70 bg-background/60 px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground">
            Production-style typing challenge
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Typing Speed Game
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Sharpen your typing speed, accuracy, and rhythm with a polished
              real-time practice interface designed like a modern product.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button variant="outline" asChild className="rounded-xl">
            <Link href="/">Back Home</Link>
          </Button>
          <Button className="rounded-xl">Practice Mode</Button>
        </div>
      </div>
    </section>
  );
}