import { useEffect, useState } from "react";
import {
  Target,
  TrendingUp,
  BookOpen,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  Sparkles,
  Clock,
  RotateCcw,
} from "lucide-react";

const SHEET = {
  Arrays: [
    "Two Sum",
    "Best Time to Buy and Sell Stock",
    "Contains Duplicate",
    "Maximum Subarray",
    "Product of Array Except Self",
  ],
  "Strings & Sliding Window": [
    "Valid Anagram",
    "Valid Palindrome",
    "Longest Substring Without Repeating Characters",
  ],
  "Binary Search": [
    "Binary Search",
    "Search in Rotated Sorted Array",
    "Koko Eating Bananas",
  ],
  "Linked List": [
    "Reverse Linked List",
    "Merge Two Sorted Lists",
    "Linked List Cycle",
  ],
  Stack: ["Valid Parentheses", "Min Stack", "Daily Temperatures"],
  Trees: [
    "Maximum Depth of Binary Tree",
    "Invert Binary Tree",
    "Binary Tree Level Order Traversal",
    "Validate Binary Search Tree",
  ],
  Heap: ["Kth Largest Element in an Array", "Top K Frequent Elements"],
  Graphs: ["Number of Islands", "Clone Graph", "Course Schedule"],
  "Dynamic Programming": [
    "Climbing Stairs",
    "House Robber",
    "Coin Change",
    "Longest Increasing Subsequence",
  ],
};

const TOTAL = Object.values(SHEET).flat().length;

const TEST = [
  [
    "Aptitude",
    "A train covers 120 km in 2 hours. How far does it go in 5 hours at the same speed?",
    ["240 km", "300 km", "360 km"],
    1,
  ],
  [
    "Aptitude",
    "An item costing ₹400 is sold at a 25% profit. What is the selling price?",
    ["₹425", "₹475", "₹500"],
    2,
  ],
  ["Aptitude", "What comes next: 2, 6, 12, 20, ?", ["30", "28", "32"], 0],
  [
    "DSA",
    "What is the time complexity of binary search?",
    ["O(n)", "O(log n)", "O(n²)"],
    1,
  ],
  [
    "DSA",
    "Which structure is First In, First Out?",
    ["Stack", "Queue", "Tree"],
    1,
  ],
  [
    "OOP",
    "Hiding internal details behind methods is called?",
    ["Encapsulation", "Recursion", "Compilation"],
    0,
  ],
  [
    "DBMS",
    "Which key uniquely identifies a row?",
    ["Foreign key", "Primary key", "Any column"],
    1,
  ],
  [
    "DBMS",
    "Which clause filters groups in SQL?",
    ["WHERE", "ORDER BY", "HAVING"],
    2,
  ],
  [
    "OS",
    "Two processes waiting on each other forever is called?",
    ["Deadlock", "Paging", "Booting"],
    0,
  ],
  [
    "Networks",
    "Which protocol secures web traffic?",
    ["FTP", "HTTPS", "SMTP"],
    1,
  ],
];

const read = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

const getRoadmapProgress = () => {
  try {
    const career =
      localStorage.getItem("selectedCareer") ||
      localStorage.getItem("assessmentCareer") ||
      "Full Stack Developer";

    const normalized = career.toLowerCase();

    let roadmapKey = career;

    if (normalized.includes("ai") || normalized.includes("machine learning")) {
      roadmapKey = "AI / ML Engineer";
    } else if (normalized.includes("data scientist")) {
      roadmapKey = "Data Scientist";
    } else if (normalized.includes("cloud")) {
      roadmapKey = "Cloud Engineer";
    } else if (
      normalized.includes("cyber") ||
      normalized.includes("security")
    ) {
      roadmapKey = "Cybersecurity Engineer";
    } else if (normalized.includes("full stack")) {
      roadmapKey = "Full Stack Developer";
    }

    const roadmap = read(`pathwiseRoadmap_${roadmapKey}`, []);

    if (!Array.isArray(roadmap)) return 0;

    const skills = roadmap.flatMap((phase) =>
      Array.isArray(phase.skills) ? phase.skills : [],
    );

    if (!skills.length) return 0;

    const completed = skills.filter(
      (skill) => skill.completed === true || skill.isCompleted === true,
    ).length;

    return Math.round((completed / skills.length) * 100);
  } catch {
    return 0;
  }
};

function Sheet() {
  const [done, setDone] = useState(() => read("pathwiseDsaSheet", []));

  const toggle = (name) => {
    const next = done.includes(name)
      ? done.filter((item) => item !== name)
      : [...done, name];

    setDone(next);
    localStorage.setItem("pathwiseDsaSheet", JSON.stringify(next));
    window.dispatchEvent(new Event("pathwisePlacementUpdated"));
  };

  const link = (name) =>
    "https://leetcode.com/problems/" +
    name.toLowerCase().replace(/ /g, "-") +
    "/";

  return (
    <div>
      <div className="mt-5 flex items-center justify-between">
        <p className="font-bold text-slate-800">DSA Progress</p>
        <span className="text-sm font-bold text-indigo-600">
          {done.length}/{TOTAL} solved
        </span>
      </div>

      <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-700"
          style={{ width: `${(done.length / TOTAL) * 100}%` }}
        />
      </div>

      {Object.entries(SHEET).map(([topic, problems]) => (
        <details
          key={topic}
          className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
        >
          <summary className="cursor-pointer font-bold text-slate-900">
            {topic} ({problems.filter((p) => done.includes(p)).length}/
            {problems.length})
          </summary>

          {problems.map((name) => (
            <div
              key={name}
              className="mt-3 flex flex-wrap items-center gap-3 text-sm"
            >
              <input
                type="checkbox"
                checked={done.includes(name)}
                onChange={() => toggle(name)}
                className="h-4 w-4 accent-indigo-600"
              />

              <span className="min-w-0 flex-1 text-slate-800">{name}</span>

              <a
                href={link(name)}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-indigo-700"
              >
                Solve ↗
              </a>
            </div>
          ))}
        </details>
      ))}
    </div>
  );
}

function MockTest() {
  const [answers, setAnswers] = useState({});
  const [time, setTime] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const score = TEST.filter(
    (question, index) => answers[index] === question[3],
  ).length;

  useEffect(() => {
    if (time === null || submitted) return;

    if (time === 0) {
      setSubmitted(true);
      return;
    }

    const timer = setTimeout(() => setTime((current) => current - 1), 1000);

    return () => clearTimeout(timer);
  }, [time, submitted]);

  const start = () => {
    setAnswers({});
    setSubmitted(false);
    setTime(600);
  };

  if (time === null) {
    return (
      <div className="mt-5 rounded-2xl bg-indigo-50 p-6 text-center">
        <ClipboardCheck className="mx-auto text-indigo-600" size={38} />

        <h3 className="mt-3 text-lg font-bold text-slate-900">
          Test your placement readiness
        </h3>

        <p className="mt-2 text-sm text-slate-600">
          10 questions covering aptitude, DSA, OOP, DBMS, OS and networks.
        </p>

        <button
          type="button"
          onClick={start}
          className="mt-5 w-full rounded-xl bg-indigo-600 py-3 font-bold text-white transition hover:bg-indigo-700"
        >
          Start Mock Test
        </button>

        <p className="mt-2 text-xs text-slate-500">10 questions · 10 minutes</p>
      </div>
    );
  }

  return (
    <div className="mt-5 space-y-4">
      <div className="flex items-center justify-between rounded-xl bg-indigo-50 p-4">
        <span className="font-bold text-slate-800">
          {submitted ? "Test completed" : "Mock Test in Progress"}
        </span>

        <span className="flex items-center gap-2 font-bold text-indigo-700">
          <Clock size={17} />
          {Math.floor(time / 60)}:{String(time % 60).padStart(2, "0")}
        </span>
      </div>

      {TEST.map(([section, question, options, correct], index) => (
        <div key={question} className="rounded-xl border border-slate-100 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">
            {section}
          </p>

          <p className="mt-2 text-sm font-bold text-slate-900">
            {index + 1}. {question}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {options.map((option, optionIndex) => (
              <button
                key={option}
                type="button"
                disabled={submitted}
                onClick={() =>
                  setAnswers((previous) => ({
                    ...previous,
                    [index]: optionIndex,
                  }))
                }
                className={
                  "rounded-lg border px-3 py-2 text-sm font-semibold transition " +
                  (submitted && optionIndex === correct
                    ? "border-green-600 bg-green-600 text-white"
                    : submitted && answers[index] === optionIndex
                      ? "border-red-600 bg-red-600 text-white"
                      : answers[index] === optionIndex
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:border-indigo-400")
                }
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}

      {submitted && (
        <div className="rounded-xl bg-indigo-50 p-5 text-center">
          <p className="text-2xl font-extrabold text-indigo-700">
            {score}/{TEST.length}
          </p>
          <p className="mt-1 font-semibold text-slate-800">
            {score >= 8
              ? "Great work! You're doing well. 🎉"
              : score >= 5
                ? "Good start. Keep practising!"
                : "Revise the basics and try again."}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={submitted ? start : () => setSubmitted(true)}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-bold text-white transition hover:bg-indigo-700"
      >
        {submitted ? <RotateCcw size={17} /> : <CheckCircle2 size={17} />}
        {submitted ? "Retake Test" : "Submit Test"}
      </button>
    </div>
  );
}

export default function PlacementPrep() {
  const [tab, setTab] = useState("sheet");
  const [roadmapProgress, setRoadmapProgress] = useState(getRoadmapProgress);

  useEffect(() => {
    const updateProgress = () => setRoadmapProgress(getRoadmapProgress());

    window.addEventListener("pathwiseRoadmapUpdated", updateProgress);
    window.addEventListener("pathwisePlacementUpdated", updateProgress);
    window.addEventListener("storage", updateProgress);

    return () => {
      window.removeEventListener("pathwiseRoadmapUpdated", updateProgress);
      window.removeEventListener("pathwisePlacementUpdated", updateProgress);
      window.removeEventListener("storage", updateProgress);
    };
  }, []);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg sm:p-7">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-indigo-100/60 blur-3xl" />

      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
            Your next milestone
          </span>
          <Sparkles size={17} className="text-violet-500" />
        </div>

        <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Placement Readiness & Preparation
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Track your learning progress, practise DSA and test your knowledge as
          you prepare for placements.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-900 p-6 text-white shadow-lg">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/10 p-3">
                  <Target size={25} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">
                    Career readiness
                  </p>
                  <h3 className="text-lg font-bold">Your Roadmap Progress</h3>
                </div>
              </div>

              <TrendingUp className="text-indigo-200" size={23} />
            </div>

            <div className="mt-7 flex items-end justify-between">
              <div>
                <p className="text-4xl font-extrabold">{roadmapProgress}%</p>
                <p className="mt-1 text-sm text-indigo-200">
                  Skills completed in your roadmap
                </p>
              </div>
              <div className="text-4xl">🎯</div>
            </div>

            <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-300 to-indigo-300 transition-all duration-1000 ease-out"
                style={{ width: `${roadmapProgress}%` }}
              />
            </div>

            <p className="mt-4 text-sm text-indigo-100">
              {roadmapProgress >= 100
                ? "Amazing! Your roadmap is complete. Keep practising for interviews."
                : roadmapProgress >= 70
                  ? "You're getting closer. Strengthen your skills with regular practice."
                  : roadmapProgress >= 30
                    ? "Great progress! Keep completing roadmap skills."
                    : "Start completing your roadmap skills to build your career foundation."}
            </p>

            <a
              href="/roadmap"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-800 transition hover:bg-indigo-50"
            >
              Continue Roadmap
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-indigo-600">
                  <BookOpen size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">DSA Practice</h3>
                  <p className="text-sm text-slate-600">
                    Build problem-solving skills.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-purple-50/70 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-purple-600">
                  <ClipboardCheck size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Mock Assessments</h3>
                  <p className="text-sm text-slate-600">
                    Check your interview knowledge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6">
          <h3 className="text-xl font-extrabold text-slate-900">
            Practise for Your Placements
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Choose an activity and keep improving every day.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab("sheet")}
              className={
                "flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition " +
                (tab === "sheet"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-indigo-50")
              }
            >
              <BookOpen size={17} />
              DSA Sheet
            </button>

            <button
              type="button"
              onClick={() => setTab("test")}
              className={
                "flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition " +
                (tab === "test"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-indigo-50")
              }
            >
              <ClipboardCheck size={17} />
              Mock Test
            </button>
          </div>

          {tab === "sheet" ? <Sheet /> : <MockTest />}
        </div>
      </div>
    </section>
  );
}
