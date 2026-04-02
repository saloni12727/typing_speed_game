"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function StartPanel({
  difficulty,
  setDifficulty,
  duration,
  setDuration,
  started,
  finished,
  onStart,
  onRestart,
}) {
  return (
    <Card className="rounded-3xl border-border/70 bg-card/60 shadow-sm backdrop-blur">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl">Game Setup</CardTitle>
        <CardDescription className="leading-6">
          Choose your challenge level and session duration before starting.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Difficulty</label>
          <div className="relative z-20">
            <Select
              value={difficulty}
              onValueChange={setDifficulty}
              disabled={started}
            >
              <SelectTrigger className="h-12 w-full rounded-2xl">
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Duration</label>
          <div className="relative z-10">
            <Select
              value={String(duration)}
              onValueChange={(value) => setDuration(Number(value))}
              disabled={started}
            >
              <SelectTrigger className="h-12 w-full rounded-2xl">
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 seconds</SelectItem>
                <SelectItem value="60">60 seconds</SelectItem>
                <SelectItem value="120">120 seconds</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-background/30 p-4">
          <div className="space-y-1">
            <p className="text-sm font-medium">Session Tips</p>
            <p className="text-sm leading-6 text-muted-foreground">
              Focus on accuracy first. Speed naturally improves when your rhythm
              becomes consistent.
            </p>
          </div>
        </div>

        {!started ? (
          <Button className="h-12 w-full rounded-2xl text-base" onClick={onStart}>
            {finished ? "Play Again" : "Start Game"}
          </Button>
        ) : (
          <Button
            variant="outline"
            className="h-12 w-full rounded-2xl text-base"
            onClick={onRestart}
          >
            Reset Game
          </Button>
        )}
      </CardContent>
    </Card>
  );
}