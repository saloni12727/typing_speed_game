"use client";

import GameHeader from "@/components/game/game-header";
import ProgressPanel from "@/components/game/progress-panel";
import ResultCard from "@/components/game/result-card";
import StartPanel from "@/components/game/start-panel";
import StatsCards from "@/components/game/stats-cards";
import TextDisplay from "@/components/game/text-display";
import TypingInput from "@/components/game/typing-input";
import { useTypingGame } from "@/hooks/use-typing-game";

export default function GamePage() {
  const {
    difficulty,
    setDifficulty,
    duration,
    setDuration,
    paragraph,
    typedText,
    timeLeft,
    started,
    finished,
    correctChars,
    incorrectChars,
    accuracy,
    wpm,
    progress,
    performanceLabel,
    inputRef,
    startGame,
    restartGame,
    handleTyping,
  } = useTypingGame();

  return (
    <main className="min-h-screen bg-background px-4 py-8 md:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <GameHeader />

        <StatsCards
          timeLeft={timeLeft}
          wpm={wpm}
          accuracy={accuracy}
          incorrectChars={incorrectChars}
          performanceLabel={performanceLabel}
        />

        <div className="grid gap-6 xl:grid-cols-[1.65fr_0.8fr]">
          <div className="space-y-6">
            <TextDisplay
              paragraph={paragraph}
              typedText={typedText}
              started={started}
              finished={finished}
            />

            <TypingInput
              typedText={typedText}
              onChange={handleTyping}
              disabled={!started || finished}
              inputRef={inputRef}
              started={started}
              finished={finished}
            />
          </div>

          <div className="space-y-6">
            <StartPanel
              difficulty={difficulty}
              setDifficulty={setDifficulty}
              duration={duration}
              setDuration={setDuration}
              started={started}
              finished={finished}
              onStart={startGame}
              onRestart={restartGame}
            />

            <ProgressPanel progress={progress} started={started} finished={finished} />

            <ResultCard
              finished={finished}
              wpm={wpm}
              accuracy={accuracy}
              correctChars={correctChars}
              incorrectChars={incorrectChars}
              performanceLabel={performanceLabel}
              onRestart={restartGame}
            />
          </div>
        </div>
      </div>
    </main>
  );
}