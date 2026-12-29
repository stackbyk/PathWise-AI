const readModules = () => {
  const modules = [];
  Object.keys(localStorage)
    .filter((key) => key.startsWith("pathwiseRoadmap_"))
    .forEach((key) => {
      try {
        const career = key.replace("pathwiseRoadmap_", "");
        JSON.parse(localStorage.getItem(key)).forEach((phase, i) => {
          const skills = phase.skills || [];
          const done = skills.filter(
            (s) => s.completed || s.isCompleted,
          ).length;
          const title = phase.title || phase.name || `Module ${i + 1}`;
          modules.push({
            id: `${key}-${i}`,
            career,
            title,
            done,
            total: skills.length,
          });
        });
      } catch (error) {
        console.error("Could not read roadmap:", error);
      }
    });
  return modules;
};

const download = (name, module, sample) => {
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 990;
  const c = canvas.getContext("2d");

  c.fillStyle = "#fffdf7";
  c.fillRect(0, 0, 1400, 990);
  c.strokeStyle = "#4f46e5";
  c.lineWidth = 18;
  c.strokeRect(40, 40, 1320, 910);
  c.strokeStyle = "#d4a017";
  c.lineWidth = 4;
  c.strokeRect(68, 68, 1264, 854);
  // watermark
  c.save();
  c.beginPath();
  c.rect(70, 70, 1260, 850);
  c.clip();
  c.translate(700, 495);
  c.rotate(-Math.PI / 6);
  c.globalAlpha = 0.08;
  c.fillStyle = "#4f46e5";
  c.font = "bold 32px Arial";
  c.textAlign = "center";
  for (let y = -700; y <= 700; y += 130) {
    for (let x = -1300; x <= 1300; x += 650) {
      c.fillText(`PathWise AI • ${name}`, x + (y % 260 ? 325 : 0), y);
    }
  }
  c.restore();

  c.textAlign = "center";
  const write = (text, y, font, color = "#1e293b") => {
    c.font = font;
    c.fillStyle = color;
    c.fillText(text, 700, y, 1150);
  };

  write("PathWise AI", 180, "bold 40px Georgia", "#4f46e5");
  write("Certificate of Completion", 300, "bold 70px Georgia");
  write("This certifies that", 400, "28px Georgia", "#64748b");
  write(name, 495, "italic bold 64px Georgia", "#4f46e5");
  write(
    "has successfully completed the module",
    580,
    "28px Georgia",
    "#64748b",
  );
  write(module.title, 660, "bold 44px Georgia");
  write(`${module.career} learning path`, 720, "28px Georgia", "#64748b");
  write(
    `Issued on ${new Date().toLocaleDateString("en-IN")}`,
    850,
    "24px Georgia",
  );
  if (sample) write("SAMPLE", 910, "bold 40px Arial", "#dc2626");

  const link = document.createElement("a");
  link.download = sample
    ? "sample-certificate.png"
    : `${module.title.replace(/\W+/g, "-")}-certificate.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
};

export default function Certificates({ name }) {
  const modules = readModules();

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-slate-900">🎓 Certificates</h2>
        <button
          type="button"
          onClick={() =>
            download(name, { title: "Sample Module", career: "PathWise" }, true)
          }
          className="text-sm font-semibold text-indigo-600"
        >
          Preview sample
        </button>
      </div>

      {modules.length === 0 && (
        <p className="mt-2 text-sm text-slate-500">
          Start your roadmap to earn certificates.
        </p>
      )}

      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => {
          const earned = m.total > 0 && m.done === m.total;
          return (
            <div key={m.id} className="rounded-xl bg-slate-50 p-4">
              <p className="font-bold text-slate-900">{m.title}</p>
              <p className="text-xs text-slate-500">
                {m.career} · {m.done}/{m.total} skills
              </p>
              <button
                type="button"
                disabled={!earned}
                onClick={() => download(name, m)}
                className="mt-3 w-full rounded-lg bg-indigo-600 py-2 text-sm font-bold text-white disabled:bg-slate-300"
              >
                {earned ? "Download Certificate" : "🔒 Locked"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
