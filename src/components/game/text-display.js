import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TextDisplay({
  paragraph,
  typedText,
  started,
  finished,
}) {
  return (
    <Card className="rounded-3xl border-border/70 bg-card/60 shadow-sm backdrop-blur">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="text-2xl">Text Challenge</CardTitle>

          <div className="rounded-full border border-border/70 bg-background/60 px-3 py-1 text-xs text-muted-foreground">
            {!started && !finished && "Ready to begin"}
            {started && "Typing in progress"}
            {finished && "Challenge completed"}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="min-h-[260px] rounded-2xl border border-border/60 bg-background/40 p-6 md:min-h-[300px]">
          <p className="text-xl leading-10 text-muted-foreground md:text-[1.45rem] md:leading-[3rem]">
            {paragraph.split("").map((char, index) => {
              let className = "transition-colors duration-150";

              if (index < typedText.length) {
                className =
                  typedText[index] === char
                    ? "text-emerald-400"
                    : "text-red-400 underline decoration-red-400/70 underline-offset-4";
              } else if (index === typedText.length && started && !finished) {
                className =
                  "rounded-md bg-primary/15 px-[2px] text-foreground";
              }

              return (
                <span key={index} className={className}>
                  {char}
                </span>
              );
            })}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}