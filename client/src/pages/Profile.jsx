import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AVATARS = [
  "👧",
  "👦",
  "👩‍💻",
  "👨‍💻",
  "🐱",
  "🐶",
  "🐼",
  "🦊",
  "🐸",
  "🦉",
  "🦄",
  "🍎",
  "🍓",
  "🥑",
  "🚀",
  "🤖",
];

const BUCKETS = {
  "Full Stack": { icon: "💻", color: "from-indigo-500 to-blue-600" },
  Backend: { icon: "🗄️", color: "from-slate-600 to-slate-800" },
  "AI / ML": { icon: "🤖", color: "from-fuchsia-500 to-purple-700" },
  "Data Science": { icon: "📊", color: "from-teal-500 to-emerald-700" },
  Cloud: { icon: "☁️", color: "from-sky-400 to-blue-600" },
  DevOps: { icon: "⚙️", color: "from-orange-500 to-red-600" },
  Cybersecurity: { icon: "🔐", color: "from-rose-500 to-pink-700" },
  Mobile: { icon: "📱", color: "from-lime-500 to-green-700" },
  "UI/UX": { icon: "🎨", color: "from-amber-400 to-orange-600" },
  Other: { icon: "🧺", color: "from-gray-500 to-gray-700" },
};

const CATALOG = {
  "Full Stack":
    "HTML,CSS,HTML & CSS,JavaScript,TypeScript,React,Next.js,Angular,Vue,Tailwind CSS,Bootstrap,Git,GitHub,Git & GitHub,Responsive Design",
  Backend:
    "Node.js,Express.js,Java,Spring Boot,PHP,C#,Go,REST APIs,GraphQL,SQL,MySQL,PostgreSQL,MongoDB,Databases,Firebase,Authentication,Authentication & Security",
  "AI / ML":
    "Python,Machine Learning,Deep Learning,TensorFlow,PyTorch,NLP,Computer Vision,Scikit-learn,Generative AI,Model Evaluation,Mathematics for Machine Learning",
  "Data Science":
    "Data Analysis,Data Handling,Data Visualization,Statistics,Statistics & Probability,Pandas,NumPy,Power BI,Tableau,Excel,R",
  Cloud:
    "AWS,Azure,Google Cloud,Cloud Platforms,Cloud Computing,Networking,Serverless",
  DevOps:
    "Linux,Docker,Kubernetes,Jenkins,Terraform,Ansible,CI/CD,CI/CD & DevOps",
  Cybersecurity:
    "Cybersecurity Fundamentals,Security Fundamentals,Cryptography,Ethical Hacking,Penetration Testing,Web Security,Application Security,Security Tools,Threat Detection,Incident Response,OWASP,SIEM",
  Mobile: "Android,Kotlin,Swift,Flutter,Dart,React Native,iOS",
  "UI/UX":
    "Figma,Wireframing,Prototyping,User Research,UI Design,UX Design,Accessibility",
};
const ALL_SKILLS = Object.values(CATALOG).join(",").split(",");
const domainOf = (skill) =>
  Object.keys(CATALOG).find((domain) =>
    CATALOG[domain].toLowerCase().split(",").includes(skill.toLowerCase()),
  ) || "Other";

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};

const inputStyle =
  "min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500";
const card = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";

function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("👧");
  const [skills, setSkills] = useState([]);
  const [courses, setCourses] = useState([]);
  const [newSkill, setNewSkill] = useState("");
  const [newCourse, setNewCourse] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    setName(localStorage.getItem("pathwiseProfileName") || user.name || "");
    setAvatar(localStorage.getItem("pathwiseAvatar") || "👧");

    const saved = read("pathwiseProfileSkills", []);
    const names = Array.isArray(saved)
      ? saved
          .map((s) => (typeof s === "string" ? s : s?.name || s?.skill))
          .filter(Boolean)
      : Object.keys(saved);
    setSkills(names);

    const savedCourses = read("pathwiseProfileCourses", []);
    setCourses(Array.isArray(savedCourses) ? savedCourses : []);
  }, [user]);

  const exists = (list, value) =>
    list.some((item) => item.toLowerCase() === value.toLowerCase());

  const query = newSkill.trim().toLowerCase();
  const suggestions = query
    ? ALL_SKILLS.filter(
        (item) => item.toLowerCase().startsWith(query) && !exists(skills, item),
      ).slice(0, 6)
    : [];

  const saveSkill = (skill) => {
    if (!exists(skills, skill)) setSkills([...skills, skill]);
    setNewSkill("");
    setMessage("");
  };

  const addSkill = (event) => {
    event.preventDefault();
    if (!query) return;
    // exact name first, then the top suggestion, otherwise keep what was typed
    const exact = ALL_SKILLS.find((item) => item.toLowerCase() === query);
    const guess = query.length > 1 ? suggestions[0] : null;
    saveSkill(exact || guess || newSkill.trim());
  };

  const addCourse = (event) => {
    event.preventDefault();
    const course = newCourse.trim();
    if (!course) return;
    if (!exists(courses, course)) setCourses([...courses, course]);
    setNewCourse("");
    setMessage("");
  };

  const save = () => {
    setError("");
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter your name.");
      return;
    }

    try {
      localStorage.setItem("pathwiseProfileName", trimmed);
      localStorage.setItem("pathwiseAvatar", avatar);
      localStorage.setItem("pathwiseProfileSkills", JSON.stringify(skills));
      localStorage.setItem("pathwiseProfileCourses", JSON.stringify(courses));
      localStorage.setItem(
        "pathwiseUser",
        JSON.stringify({
          ...read("pathwiseUser", {}),
          ...user,
          name: trimmed,
          skills,
          courses,
        }),
      );
      window.dispatchEvent(
        new CustomEvent("pathwiseProfileUpdated", {
          detail: { name: trimmed, skills, courses },
        }),
      );
      setMessage("Profile saved! 🎉");
      setTimeout(() => navigate("/dashboard"), 700);
    } catch (err) {
      console.error("PROFILE SAVE ERROR:", err);
      setError("Unable to save profile. Please try again.");
    }
  };

  const handleLogout = async () => {
    if (!window.confirm("Do you really want to logout?")) return;
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <button
          onClick={() => navigate("/login")}
          className="rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white"
        >
          Log in to view your profile
        </button>
      </div>
    );
  }

  const done = [name.trim(), skills.length, courses.length].filter(
    Boolean,
  ).length;
  const percent = Math.round((done / 3) * 100);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl space-y-3 px-4 py-4">
        <div className="flex justify-between">
          <button
            onClick={() => navigate("/dashboard")}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white"
          >
            ← Dashboard
          </button>
          <button
            type="button"
            onClick={save}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white"
          >
            Save Profile
          </button>
        </div>

        {error && (
          <p className="rounded-xl bg-red-100 p-3 font-bold text-red-700">
            {error}
          </p>
        )}

        {/* HERO + AVATAR */}
        <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white shadow-lg">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-4xl shadow">
              {avatar}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-extrabold">
                Hi, {name || "friend"}! 👋
              </h1>
              <p className="break-all text-xs text-indigo-100">{user.email}</p>
              <div className="mt-2 h-2 max-w-xs overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-yellow-300 transition-all"
                  style={{ width: percent + "%" }}
                />
              </div>
              <p className="mt-1 text-xs font-bold">
                Profile {percent}% complete
              </p>
            </div>
          </div>

          <p className="mb-2 mt-3 text-sm font-bold">Choose your avatar</p>
          <div className="flex flex-wrap gap-2">
            {AVATARS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setAvatar(item)}
                className={
                  "h-10 w-10 rounded-xl text-2xl transition hover:scale-110 " +
                  (avatar === item
                    ? "bg-white ring-4 ring-yellow-300"
                    : "bg-white/20")
                }
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* NAME */}
        <div className={card}>
          <label className="block text-sm font-bold text-slate-700">
            Your name
          </label>
          <div className="mt-2 flex">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputStyle}
            />
          </div>
        </div>

        {/* SKILLS */}
        <div className={card}>
          <h2 className="font-bold text-slate-900">Your skill containers</h2>
          <p className="text-sm text-slate-500">
            Type a skill. It goes into the right container by itself.
          </p>

          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {Object.entries(BUCKETS).map(([title, info]) => (
              <div
                key={title}
                className={
                  "rounded-2xl bg-gradient-to-br p-3 text-center text-white " +
                  info.color
                }
              >
                <span className="block text-3xl">{info.icon}</span>
                <span className="block text-xs font-bold">{title}</span>
                <span className="block text-xs opacity-80">
                  {skills.filter((s) => domainOf(s) === title).length} skills
                </span>
              </div>
            ))}
          </div>

          <form onSubmit={addSkill} className="mt-4 flex gap-3">
            <input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Start typing, e.g. py"
              className={inputStyle}
            />
            <button className="rounded-xl bg-indigo-600 px-5 font-bold text-white">
              Add
            </button>
          </form>

          {suggestions.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => saveSkill(item)}
                  className="rounded-full border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-sm font-semibold text-indigo-700"
                >
                  {item} → {domainOf(item)}
                </button>
              ))}
            </div>
          )}

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {Object.entries(BUCKETS).map(([title, info]) => {
              const items = skills.filter((s) => domainOf(s) === title);
              if (!items.length) return null;
              return (
                <div
                  key={title}
                  className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-3"
                >
                  <p className="mb-2 font-bold text-slate-800">
                    {info.icon} {title}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className={
                          "rounded-full bg-gradient-to-r px-3 py-1.5 text-sm font-semibold text-white " +
                          info.color
                        }
                      >
                        {skill}
                        <button
                          type="button"
                          aria-label={"Remove " + skill}
                          onClick={() =>
                            setSkills(skills.filter((s) => s !== skill))
                          }
                          className="ml-2 font-bold"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* COURSES */}
        <div className={card}>
          <h2 className="font-bold text-slate-900">
            🎓 Courses / Certifications
          </h2>
          <form onSubmit={addCourse} className="mt-3 flex gap-3">
            <input
              value={newCourse}
              onChange={(e) => setNewCourse(e.target.value)}
              placeholder="e.g. React, Java DSA, AWS"
              className={inputStyle}
            />
            <button className="rounded-xl bg-indigo-600 px-5 font-bold text-white">
              Add
            </button>
          </form>
          <div className="mt-3 flex flex-wrap gap-2">
            {courses.map((course) => (
              <span
                key={course}
                className="rounded-full bg-purple-100 px-3 py-1.5 text-sm font-semibold text-purple-700"
              >
                🏅 {course}
                <button
                  type="button"
                  aria-label={"Remove " + course}
                  onClick={() =>
                    setCourses(courses.filter((c) => c !== course))
                  }
                  className="ml-2 font-bold"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {message && (
          <p className="rounded-xl bg-green-100 p-3 font-bold text-green-700">
            {message}
          </p>
        )}
        {error && (
          <p className="rounded-xl bg-red-100 p-3 font-bold text-red-700">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={save}
            className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700"
          >
            Save Profile
          </button>
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="ml-auto rounded-xl border border-red-200 bg-white px-6 py-3 font-semibold text-red-600 hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
