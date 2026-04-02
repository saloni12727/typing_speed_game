import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function ProgressPanel({ progress, started, finished }) {
  return (
    <Card className="rounded-3xl border-border/70 bg-card/60 shadow-sm backdrop-blur">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl">Progress Overview</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <Progress value={progress} className="h-3 rounded-full" />

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {!started && !finished && "Waiting to start"}
            {started && "Live progress"}
            {finished && "Completed progress"}
          </span>
          <span className="font-semibold">{progress}%</span>
        </div>
      </CardContent>
    </Card>
  );
}