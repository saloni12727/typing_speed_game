"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  calculateAccuracy,
  calculateProgress,
  calculateWpm,
  getPerformanceLabel,
  getRandomParagraph,
} from "@/lib/game-utils";

export function useTypingGame() {
  const [difficulty, setDifficulty] = useState("easy");
  const [duration, setDuration] = useState(60);

  const [paragraph, setParagraph] = useState("");
  const [typedText, setTypedText] = useState("");

  const [timeLeft, setTimeLeft] = useState(60);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const [correctChars, setCorrectChars] = useState(0);
  const [incorrectChars, setIncorrectChars] = useState(0);

  const inputRef = useRef(null);

  useEffect(() => {
    setParagraph(getRandomParagraph(difficulty));
  }, [difficulty]);

  useEffect(() => {
    if (!started || finished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setFinished(true);
          setStarted(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [started, finished]);

  useEffect(() => {
    let correct = 0;
    let incorrect = 0;

    for (let i = 0; i < typedText.length; i += 1) {
      if (typedText[i] === paragraph[i]) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    }

    setCorrectChars(correct);
    setIncorrectChars(incorrect);

    if (paragraph && typedText.length >= paragraph.length && started) {
      setFinished(true);
      setStarted(false);
    }
  }, [typedText, paragraph, started]);

  useEffect(() => {
    if (started && inputRef.current) {
      inputRef.current.focus();
    }
  }, [started]);

  function startGame() {
    const nextParagraph = getRandomParagraph(difficulty);

    setParagraph(nextParagraph);
    setTypedText("");
    setTimeLeft(duration);
    setCorrectChars(0);
    setIncorrectChars(0);
    setFinished(false);
    setStarted(true);

    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  }

  function restartGame() {
    setTypedText("");
    setCorrectChars(0);
    setIncorrectChars(0);
    setTimeLeft(duration);
    setFinished(false);
    setStarted(false);
    setParagraph(getRandomParagraph(difficulty));
  }

  function handleTyping(value) {
    if (!started || finished) return;

    const limitedValue = value.slice(0, paragraph.length);
    setTypedText(limitedValue);
  }

  const timeSpent = useMemo(() => duration - timeLeft, [duration, timeLeft]);

  const accuracy = useMemo(() => {
    return calculateAccuracy(correctChars, typedText.length);
  }, [correctChars, typedText.length]);

  const wpm = useMemo(() => {
    return calculateWpm(correctChars, timeSpent);
  }, [correctChars, timeSpent]);

  const progress = useMemo(() => {
    return calculateProgress(typedText.length, paragraph.length);
  }, [typedText.length, paragraph.length]);

  const performanceLabel = useMemo(() => {
    return getPerformanceLabel(wpm);
  }, [wpm]);

  return {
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
  };
}