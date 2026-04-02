"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function TypingInput({
  typedText,
  onChange,
  disabled,
  inputRef,
  started,
  finished,
}) {
  return (
    <Card className="rounded-3xl border-border/70 bg-card/60 shadow-sm backdrop-blur">
      <CardHeader className="pb-3">
        <CardTitle className="text-2xl">Your Typing Area</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <Textarea
          ref={inputRef}
          value={typedText}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Start typing here once the game begins..."
          disabled={disabled}
          className="min-h-[200px] resize-none rounded-2xl border-border/70 bg-background/40 px-4 py-4 text-base leading-7 placeholder:text-muted-foreground/70 focus-visible:ring-1 focus-visible:ring-ring"
        />

        <div className="rounded-2xl border border-border/60 bg-background/30 px-4 py-3 text-sm text-muted-foreground">
          {!started && !finished && "Choose your settings, then press Start Game."}
          {started && "Type smoothly and accurately. Your stats update live."}
          {finished && "Game finished. Review your score and restart for another run."}
        </div>
      </CardContent>
    </Card>
  );
}