import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ResultCard({
  finished,
  wpm,
  accuracy,
  correctChars,
  incorrectChars,
  performanceLabel,
  onRestart,
}) {
  if (!finished) {
    return (
      <Card className="rounded-3xl border-border/70 bg-card/40 shadow-sm backdrop-blur">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl">Final Result</CardTitle>
          <CardDescription>
            Your performance summary will appear here after the session ends.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="rounded-2xl border border-dashed border-border/60 bg-background/20 px-4 py-8 text-center text-sm text-muted-foreground">
            Finish a typing session to view your full result breakdown.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-3xl border-border/70 bg-card/60 shadow-sm backdrop-blur">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl">Final Result</CardTitle>
        <CardDescription>
          Review your performance and jump into another challenge.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="rounded-md px-3 py-1">
            WPM: {wpm}
          </Badge>
          <Badge variant="secondary" className="rounded-md px-3 py-1">
            Accuracy: {accuracy}%
          </Badge>
          <Badge variant="secondary" className="rounded-md px-3 py-1">
            Correct: {correctChars}
          </Badge>
          <Badge variant="secondary" className="rounded-md px-3 py-1">
            Mistakes: {incorrectChars}
          </Badge>
          <Badge className="rounded-md px-3 py-1">{performanceLabel}</Badge>
        </div>

        <Button onClick={onRestart} className="h-12 w-full rounded-2xl text-base">
          Restart Challenge
        </Button>
      </CardContent>
    </Card>
  );
}