import { useState } from "react";

const card = "rounded-2xl p-5 text-white shadow-xl";

/* ---------- Word scramble ---------- */
const words = [
  ["PYTHON", "Popular language for AI"],
  ["DOCKER", "Runs apps in containers"],
  ["FIREWALL", "Guards a network"],
  ["DATABASE", "Stores your app's data"],
  ["REACT", "Builds user interfaces"],
  ["LINUX", "Open-source operating system"],
  ["ENCRYPT", "Scramble data to protect it"],
  ["DEPLOY", "Put your app live"],
];

const scramble = (word) => {
  let result = word;
  while (result === word) {
    result = word.split("").sort(() => Math.random() - 0.5).join("");
  }
  return result;
};

const newRound = (previous) => {
  let index = previous;
  while (index === previous) index = Math.floor(Math.random() * words.length);
  return { index, letters: scramble(words[index][0]) };
};

export function TechScramble() {
  const [round, setRound] = useState(() => newRound(-1));
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(0);
  const [word, hint] = words[round.index];
  const solved = guess.trim().toUpperCase() === word;

  const next = () => {
    if (solved) setScore(score + 1);
    setRound(newRound(round.index));
    setGuess("");
  };

  return (
    <div className={card + " bg-gradient-to-br from-teal-600 to-blue-700"}>
      <div className="flex justify-between text-sm font-bold">
        <span>🔤 Tech Scramble</span>
        <span>Score: {score}</span>
      </div>
      <p className="mt-4 text-center text-3xl font-extrabold tracking-[0.3em]">{round.letters}</p>
      <p className="mt-2 text-center text-sm text-teal-100">Hint: {hint}</p>
      <input
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        placeholder="Type your answer"
        className="mt-4 w-full rounded-xl bg-white px-4 py-3 text-center font-bold uppercase text-slate-900"
      />
      <button type="button" onClick={next} className="mt-3 w-full rounded-xl bg-white/20 py-2.5 font-bold hover:bg-white/30">
        {solved ? "🎉 Correct! Next word" : "Skip"}
      </button>
    </div>
  );
}

/* ---------- 4x4 career sudoku ---------- */
const icons = ["", "💻", "☁️", "🔐", "📊"];
const start = [1, 0, 3, 0, 0, 4, 0, 2, 2, 0, 4, 0, 0, 3, 0, 1];
const groups = [0, 1, 2, 3].flatMap((i) => [
  [0, 1, 2, 3].map((j) => i * 4 + j),
  [0, 1, 2, 3].map((j) => j * 4 + i),
  [0, 1, 4, 5].map((j) => j + [0, 2, 8, 10][i]),
]);

export function SkillSudoku() {
  const [cells, setCells] = useState(start);
  const solved = groups.every((g) => new Set(g.map((i) => cells[i]).filter(Boolean)).size === 4);

  const tap = (index) =>
    setCells(cells.map((value, i) => (i === index ? (value + 1) % 5 : value)));

  return (
    <div className={card + " bg-gradient-to-br from-fuchsia-700 to-indigo-800"}>
      <p className="text-sm font-bold">🧩 Career Sudoku</p>
      <p className="mt-1 text-xs text-fuchsia-100">
        Tap empty boxes. Each row, column and 2×2 block needs 💻 ☁️ 🔐 📊 once.
      </p>
      <div className="mx-auto mt-4 grid max-w-[240px] grid-cols-4 gap-1">
        {cells.map((value, i) => (
          <button
            key={i}
            type="button"
            disabled={start[i] !== 0}
            onClick={() => tap(i)}
            className={
              "aspect-square rounded-lg text-2xl " +
              (start[i] ? "bg-white/30" : "bg-white/10 hover:bg-white/20") +
              (i % 4 === 1 ? " mr-1" : "") +
              (i >= 4 && i < 8 ? " mb-1" : "")
            }
          >
            {icons[value]}
          </button>
        ))}
      </div>
      {solved && <p className="mt-3 text-center font-bold">🎉 Solved! Great logic.</p>}
      <button type="button" onClick={() => setCells(start)} className="mt-3 w-full rounded-xl bg-white/20 py-2.5 font-bold hover:bg-white/30">
        Reset
      </button>
    </div>
  );
}
