import { Card, CardContent } from "@/components/ui/card";

function StatCard({ label, value, helper }) {
  return (
    <Card className="rounded-2xl border-border/70 bg-card/60 shadow-sm backdrop-blur">
      <CardContent className="space-y-3 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          {label}
        </p>

        <div className="space-y-1">
          <p className="text-3xl font-bold tracking-tight md:text-4xl">{value}</p>
          <p className="text-xs text-muted-foreground">{helper}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function StatsCards({
  timeLeft,
  wpm,
  accuracy,
  incorrectChars,
  performanceLabel,
}) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      <StatCard label="Time Left" value={`${timeLeft}s`} helper="Countdown timer" />
      <StatCard label="WPM" value={wpm} helper="Words per minute" />
      <StatCard label="Accuracy" value={`${accuracy}%`} helper="Typing precision" />
      <StatCard label="Mistakes" value={incorrectChars} helper="Incorrect characters" />
      <StatCard label="Level" value={performanceLabel} helper="Performance rating" />
    </section>
  );
}