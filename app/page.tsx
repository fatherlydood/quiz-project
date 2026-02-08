"use client";

import { useState } from "react";
import {
  questions,
  personalities,
  type PersonalityType,
} from "./quiz-data";

type Screen = "welcome" | "quiz" | "results";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  function handleStart() {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedOption(null);
  }

  function handleSelectOption(index: number, personality: PersonalityType) {
    setSelectedOption(index);
    setTimeout(() => {
      const newAnswers = [...answers, personality];
      setAnswers(newAnswers);
      setSelectedOption(null);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setScreen("results");
      }
    }, 400);
  }

  function calculateResults() {
    const counts: Record<PersonalityType, number> = {
      "bold-adventurer": 0,
      "sweet-enthusiast": 0,
      "night-owl": 0,
      "artisan-snob": 0,
      "chill-vibes": 0,
      "social-butterfly": 0,
    };
    for (const answer of answers) {
      counts[answer]++;
    }

    const total = answers.length;
    const results = Object.entries(counts)
      .map(([id, count]) => ({
        personality: personalities[id as PersonalityType],
        percentage: total > 0 ? Math.round((count / total) * 100) : 0,
        count,
      }))
      .sort((a, b) => b.percentage - a.percentage);

    return results;
  }

  if (screen === "welcome") {
    return (
      <div className="quiz-container">
        <div className="quiz-card text-center">
          <div className="mb-2 text-6xl">☕</div>
          <h1 className="quiz-title">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="quiz-subtitle">Basecamp Coffee</p>
          <p className="mb-8 text-gray-500">
            Answer 6 fun questions and discover your perfect coffee match.
            It only takes a minute!
          </p>
          <button onClick={handleStart} className="start-button">
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (screen === "quiz") {
    const question = questions[currentQuestion];
    return (
      <div className="quiz-container">
        <div className="quiz-card">
          <div className="quiz-badge">
            Question {currentQuestion + 1} of {questions.length}
          </div>
          <h1 className="quiz-title">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="quiz-subtitle">Basecamp Coffee</p>
          <p className="quiz-question">{question.question}</p>
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectOption(index, option.personality)}
                className={`quiz-option ${selectedOption === index ? "selected" : ""}`}
                disabled={selectedOption !== null}
              >
                <span className="mr-3 text-xl">{option.emoji}</span>
                {option.text}
              </button>
            ))}
          </div>
          <div className="progress-dots">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`dot ${
                  index < currentQuestion
                    ? "done"
                    : index === currentQuestion
                      ? "active"
                      : ""
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Results screen
  const results = calculateResults();
  const primary = results[0];

  return (
    <div className="quiz-container">
      <div className="quiz-card text-center">
        <div className="mb-2 text-6xl">{primary.personality.emoji}</div>
        <h1 className="quiz-title">You&apos;re a {primary.personality.name}!</h1>
        <p className="quiz-subtitle">&ldquo;{primary.personality.tagline}&rdquo;</p>
        <div
          className="mx-auto mb-8 rounded-2xl px-8 py-6"
          style={{ backgroundColor: primary.personality.color + "20" }}
        >
          <p className="mb-1 text-sm font-bold uppercase tracking-wide text-gray-400">
            Your perfect drink
          </p>
          <p className="text-2xl font-900 text-gray-800">
            {primary.personality.coffee}
          </p>
        </div>

        <button onClick={handleStart} className="start-button">
          Retake Quiz
        </button>
      </div>
    </div>
  );
}
