import { useEffect, useState } from "react";

const jokes = [
  "The compiler is watching. Make good choices.",
  "It works on my machine. Ship the machine!",
  "99 bugs in the code. Fix one, now there are 117.",
  "Semicolon missing. Panic not included.",
  "Coffee in, code out.",
  "Git commit, then breathe.",
  "Debugging: being the detective and the culprit.",
  "There are no bugs, only surprise features.",
];

const quotes = [
  "Your future self will thank you for learning today.",
  "Small steps every day build big careers.",
  "Progress beats perfection.",
  "Every expert was once a beginner.",
  "One skill at a time. You've got this.",
  "Consistency is your superpower.",
  "Learn it, build it, own it.",
  "Stay curious. It pays off.",
];

const colors = [
  ["#4f46e5", "#7c3aed"],
  ["#0f766e", "#0ea5e9"],
  ["#be185d", "#f97316"],
  ["#1d4ed8", "#06b6d4"],
  ["#6d28d9", "#db2777"],
  ["#047857", "#65a30d"],
];

// random index that is never the same as the current one
const next = (current, length) =>
  (current + 1 + Math.floor(Math.random() * (length - 1))) % length;

function Card({ title, icon, items, startColor }) {
  const [text, setText] = useState(() =>
    Math.floor(Math.random() * items.length),
  );
  const [color, setColor] = useState(startColor);

  const change = () => {
    setText((t) => next(t, items.length));
    setColor((c) => next(c, colors.length));
  };

  useEffect(() => {
    const timer = setInterval(change, 8000);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <button
      type="button"
      onClick={change}
      className="w-full sm:w-auto flex items-center gap-3 rounded-xl px-4 py-2 text-left text-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
      style={{
        background: `linear-gradient(135deg, ${colors[color][0]}, ${colors[color][1]})`,
      }}
    >
      <span className="text-3xl">{icon}</span>
      <span className="flex-1">
        <span className="block text-xs font-semibold uppercase tracking-widest opacity-80">
          {title}
        </span>
        <span className="block text-base font-semibold">{items[text]}</span>
      </span>
      <span className="text-xl opacity-70">↻</span>
    </button>
  );
}

export default function WisdomCards() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Card title="Developer Wisdom" icon="😂" items={jokes} startColor={0} />
      <Card title="Daily Motivation" icon="🧠" items={quotes} startColor={1} />
    </div>
  );
}
