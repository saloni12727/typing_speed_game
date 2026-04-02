import { paragraphs } from "@/data/paragraphs";

export function getRandomParagraph(difficulty) {
  const items = paragraphs[difficulty] || paragraphs.easy;
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}

export function calculateAccuracy(correctChars, typedLength) {
  if (!typedLength) return 0;
  return Math.round((correctChars / typedLength) * 100);
}

export function calculateWpm(correctChars, timeSpentInSeconds) {
  if (!timeSpentInSeconds) return 0;

  const wordsTyped = correctChars / 5;
  const minutes = timeSpentInSeconds / 60;

  if (minutes <= 0) return 0;

  return Math.round(wordsTyped / minutes);
}

export function calculateProgress(typedLength, totalLength) {
  if (!totalLength) return 0;
  return Math.min(100, Math.round((typedLength / totalLength) * 100));
}

export function getPerformanceLabel(wpm) {
  if (wpm === 0) return "Not started";
  if (wpm < 20) return "Beginner";
  if (wpm < 40) return "Good";
  if (wpm < 60) return "Fast";
  return "Excellent";
}