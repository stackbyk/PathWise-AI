import { useState } from "react";

// [question, options, index of the correct option]
const questions = [
  [
    "Which career mainly protects systems from attacks?",
    ["Data Scientist", "Cybersecurity Engineer", "UI Designer"],
    1,
  ],
  [
    "Which tool packages an app into containers?",
    ["Docker", "Figma", "Excel"],
    0,
  ],
  ["Which is used to build user interfaces?", ["MongoDB", "Linux", "React"], 2],
  ["What does SQL work with?", ["Databases", "Images", "Networks cables"], 0],
  [
    "AWS and Azure are examples of?",
    ["Code editors", "Cloud platforms", "Browsers"],
    1,
  ],
  [
    "Which language is most common in machine learning?",
    ["HTML", "CSS", "Python"],
    2,
  ],
];

export default function CareerQuiz() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const finished = index === questions.length;

  const choose = (i) => {
    setPicked(i);
    if (i === questions[index][2]) setScore(score + 1);
  };

  const next = () => {
    setIndex(index + 1);
    setPicked(null);
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
  };

  const style = (i) => {
    if (picked === null) return "bg-white/15 hover:bg-white/25";
    if (i === questions[index][2]) return "bg-green-500";
    return i === picked ? "bg-red-500" : "bg-white/10";
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 p-5 text-white shadow-xl">
      <div className="flex justify-between text-sm font-bold">
        <span>⚡ Career Quiz</span>
        <span>
          Score: {score}/{questions.length}
        </span>
      </div>

      {finished ? (
        <div className="mt-4 text-center">
          <p className="text-2xl font-extrabold">🎉 Quiz complete!</p>
          <p className="mt-1">
            You scored {score} out of {questions.length}.
          </p>
          <button
            type="button"
            onClick={restart}
            className="mt-4 w-full rounded-xl bg-white py-2.5 font-bold text-pink-700"
          >
            Play again
          </button>
        </div>
      ) : (
        <>
          <p className="mt-4 font-bold">
            {index + 1}. {questions[index][0]}
          </p>
          <div className="mt-3 space-y-2">
            {questions[index][1].map((option, i) => (
              <button
                key={option}
                type="button"
                disabled={picked !== null}
                onClick={() => choose(i)}
                className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold ${style(i)}`}
              >
                {option}
              </button>
            ))}
          </div>
          {picked !== null && (
            <button
              type="button"
              onClick={next}
              className="mt-3 w-full rounded-xl bg-white py-2.5 font-bold text-pink-700"
            >
              Next →
            </button>
          )}
        </>
      )}
    </div>
  );
}
