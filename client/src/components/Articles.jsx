const site = "https://grindgram.in/articles";

const articles = [
  {
    title: "Your first tech job: where to begin",
    body: [
      "Pick one role before picking tools. A clear target tells you what to learn and what you can safely ignore for now.",
      "Learn one programming language well, use Git every day, and build one small project from start to finish. Being able to explain your choices matters as much as the code.",
      "This week: choose your role, read three job listings for it, and note the skills that appear in all three.",
    ],
    link: ["Skills Required to Crack Your First Tech Job", site + "/skills-required-to-crack-first-tech-job"],
  },
  {
    title: "A simple four-year college plan",
    body: [
      "Year one is for trying things and learning to code. Year two is for data structures and your first real project.",
      "Year three is for internships and deeper work in one area. Year four is for interview practice and applying widely.",
      "Running late is common. Start from where you are and keep a steady weekly routine.",
    ],
    link: ["First Year to Final Year Roadmap", site + "/first-year-to-final-year-college-roadmap"],
  },
  {
    title: "Finding an internship",
    body: [
      "Prepare a one-page resume and a tidy GitHub before applying. Show what you built and what it does.",
      "Apply through company career pages, job boards and your college. Keep a simple sheet of where you applied and when to follow up.",
      "Messages to seniors work best when they are short, specific and polite.",
    ],
    link: ["Complete Guide to Internships", site],
  },
  {
    title: "Applying outside campus",
    body: [
      "Choose a short list of companies and tailor your resume to each role, using honest wording from the job description.",
      "Join a tech community and talk to people before you need a referral.",
      "If you hear nothing back, change one thing at a time, such as your resume or the roles you target, and see what improves.",
    ],
    link: ["The Complete Off-Campus Placement Guide", site + "/complete-off-campus-placement-guide"],
  },
  {
    title: "Becoming an AI engineer",
    body: [
      "Start with Python, basic statistics and working with data. Then learn classical machine learning before deep learning.",
      "After that, try building with language models, such as a question-answering app over your own notes.",
      "Finish by putting a project online, so others can use it and you learn what breaks.",
    ],
    link: ["AI Engineer Roadmap", site],
  },
];

export default function Articles() {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-md">
      <h2 className="text-xl font-bold text-slate-900">📰 Reading Room</h2>
      <div className="mt-3 grid items-start gap-3 md:grid-cols-2">
        {articles.map((a) => (
          <details key={a.title} className="rounded-xl bg-slate-50 p-4">
            <summary className="cursor-pointer font-bold text-slate-900">{a.title}</summary>
            {a.body.map((text) => (
              <p key={text} className="mt-2 text-sm leading-6 text-slate-700">{text}</p>
            ))}
            <a href={a.link[1]} target="_blank" rel="noreferrer" className="mt-3 block text-sm font-semibold text-indigo-600">
              Further reading: {a.link[0]}, on GrindGram ↗
            </a>
          </details>
        ))}
      </div>
    </section>
  );
}
