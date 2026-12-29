import { useState } from "react";

// docs, practice, games: "Name|url"   mcq: [question, options, correct index]
const DATA = {
  "Full Stack Developer": {
    docs: ["MDN Web Docs|https://developer.mozilla.org", "React|https://react.dev", "Node.js|https://nodejs.org/en/learn"],
    practice: ["freeCodeCamp|https://www.freecodecamp.org", "LeetCode|https://leetcode.com"],
    games: ["Flexbox Froggy|https://flexboxfroggy.com", "Learn Git Branching|https://learngitbranching.js.org"],
    mcq: [["Which HTTP method is usually used to create data?", ["GET", "POST", "DELETE"], 1], ["Where does Node.js run JavaScript?", ["On the server", "Only in CSS", "Only in a database"], 0]],
    hots: ["Your page loads slowly. How would you find whether the frontend, API or database is the cause?", "How would you design login so that a stolen database does not reveal passwords?"],
  },
  "Backend Developer": {
    docs: ["Express|https://expressjs.com", "Node.js|https://nodejs.org/en/learn", "MongoDB|https://www.mongodb.com/docs"],
    practice: ["HackerRank|https://www.hackerrank.com", "Exercism|https://exercism.org"],
    games: ["SQL Murder Mystery|https://mystery.knightlab.com", "Learn Git Branching|https://learngitbranching.js.org"],
    mcq: [["What does status code 404 mean?", ["Server crashed", "Unauthorised", "Not found"], 2], ["What mainly speeds up database searches?", ["An index", "A comment", "A bigger font"], 0]],
    hots: ["Two users buy the last ticket at the same moment. How do you prevent selling it twice?", "Your API gets 100 times more traffic. What would you change first and why?"],
  },
  "AI / ML Engineer": {
    docs: ["scikit-learn|https://scikit-learn.org/stable/", "PyTorch|https://pytorch.org/tutorials/", "TensorFlow|https://www.tensorflow.org/learn"],
    practice: ["Kaggle|https://www.kaggle.com", "Google Colab|https://colab.research.google.com"],
    games: ["TensorFlow Playground|https://playground.tensorflow.org", "Teachable Machine|https://teachablemachine.withgoogle.com"],
    mcq: [["A model does well on training data but badly on new data. This is?", ["Underfitting", "Overfitting", "Normalising"], 1], ["Which is supervised learning?", ["Clustering", "Predicting prices from labelled data", "Compressing files"], 1]],
    hots: ["A disease model is 99% accurate but only 1% of people are sick. Is it good? How would you check?", "How could bias in training data harm a hiring model, and how would you reduce it?"],
  },
  "Data Scientist": {
    docs: ["pandas|https://pandas.pydata.org/docs/", "NumPy|https://numpy.org/doc/", "Matplotlib|https://matplotlib.org/stable/"],
    practice: ["Kaggle Learn|https://www.kaggle.com/learn", "HackerRank SQL|https://www.hackerrank.com/domains/sql"],
    games: ["SQL Murder Mystery|https://mystery.knightlab.com", "Guess the Correlation|https://www.guessthecorrelation.com"],
    mcq: [["Which measure is least affected by extreme values?", ["Mean", "Median", "Range"], 1], ["Which chart best shows a trend over time?", ["Line chart", "Pie chart", "Word cloud"], 0]],
    hots: ["Ice cream sales and drowning both rise together. What can and can't you conclude?", "30% of a column is missing. How do you decide what to do?"],
  },
  "Cloud Engineer": {
    docs: ["AWS|https://docs.aws.amazon.com", "Azure|https://learn.microsoft.com/azure/", "Google Cloud|https://cloud.google.com/docs"],
    practice: ["AWS Skill Builder|https://skillbuilder.aws", "Killercoda|https://killercoda.com"],
    games: ["AWS Cloud Quest|https://aws.amazon.com/training/digital/aws-cloud-quest/", "Linux Bandit|https://overthewire.org/wargames/bandit/"],
    mcq: [["Which AWS service stores objects such as files?", ["EC2", "S3", "IAM"], 1], ["Renting virtual machines is which model?", ["SaaS", "PaaS", "IaaS"], 2]],
    hots: ["One data centre fails. How would you keep your app running?", "Your cloud bill doubled this month. How would you investigate?"],
  },
  "DevOps Engineer": {
    docs: ["Docker|https://docs.docker.com", "Kubernetes|https://kubernetes.io/docs/", "GitHub Actions|https://docs.github.com/actions"],
    practice: ["Killercoda|https://killercoda.com", "KodeKloud|https://kodekloud.com"],
    games: ["Learn Git Branching|https://learngitbranching.js.org", "Linux Bandit|https://overthewire.org/wargames/bandit/"],
    mcq: [["What does CI stand for?", ["Continuous Integration", "Code Inspection", "Cloud Instance"], 0], ["What is a running Docker image called?", ["Volume", "Container", "Branch"], 1]],
    hots: ["A release breaks production. How do you recover, then stop it happening again?", "What should a pipeline check before deploying, and in what order?"],
  },
  "Cybersecurity Engineer": {
    docs: ["OWASP|https://owasp.org", "NIST Framework|https://www.nist.gov/cyberframework", "Web Security Academy|https://portswigger.net/web-security"],
    practice: ["TryHackMe|https://tryhackme.com", "Hack The Box|https://www.hackthebox.com"],
    games: ["picoCTF|https://picoctf.org", "Linux Bandit|https://overthewire.org/wargames/bandit/"],
    mcq: [["What mainly prevents SQL injection?", ["Longer URLs", "Parameterised queries", "Dark mode"], 1], ["Which is a one-way process?", ["Hashing", "Encryption", "Compression"], 0]],
    hots: ["An employee clicked a phishing link. What are your first three actions and why?", "How would you balance strong security with an easy login?"],
  },
  "Mobile App Developer": {
    docs: ["Android|https://developer.android.com", "Flutter|https://docs.flutter.dev", "React Native|https://reactnative.dev/docs/getting-started"],
    practice: ["Android Courses|https://developer.android.com/courses", "DartPad|https://dartpad.dev"],
    games: ["Flexbox Froggy|https://flexboxfroggy.com", "Flexbox Zombies|https://mastery.games/flexboxzombies/"],
    mcq: [["Which language does Flutter use?", ["Kotlin", "Dart", "Swift"], 1], ["Which is Google's preferred language for Android?", ["Kotlin", "PHP", "Ruby"], 0]],
    hots: ["How should your app behave when the internet drops while saving data?", "Users say your app drains the battery. How would you investigate?"],
  },
  "UI/UX Designer": {
    docs: ["Figma Help|https://help.figma.com", "Material Design|https://m3.material.io", "Nielsen Norman|https://www.nngroup.com/articles/"],
    practice: ["Daily UI|https://www.dailyui.co", "Figma Community|https://www.figma.com/community"],
    games: ["Can't Unsee|https://cantunsee.space", "Color Game|https://color.method.ac"],
    mcq: [["What is a wireframe?", ["A final product", "A basic layout sketch", "A database"], 1], ["What helps users with low vision most?", ["High contrast", "Tiny text", "Autoplay video"], 0]],
    hots: ["Users abandon your signup form halfway. How would you find out why and fix it?", "A client wants a design you think hurts usability. How do you respond?"],
  },
};

const Links = ({ title, items }) => (
  <div className="rounded-xl bg-slate-50 p-4">
    <p className="mb-2 font-bold text-slate-900">{title}</p>
    {items.map((item) => {
      const [name, url] = item.split("|");
      return (
        <a key={name} href={url} target="_blank" rel="noreferrer" className="block py-1 text-sm font-semibold text-indigo-600 hover:underline">
          {name} ↗
        </a>
      );
    })}
  </div>
);

function Mcq({ q }) {
  const [picked, setPicked] = useState(null);
  const [question, options, answer] = q;
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="mb-2 text-sm font-bold text-slate-900">{question}</p>
      {options.map((option, i) => (
        <button
          key={option}
          type="button"
          onClick={() => setPicked(i)}
          className={
            "mb-2 block w-full rounded-lg px-3 py-2 text-left text-sm " +
            (picked === i ? (i === answer ? "bg-green-600 text-white" : "bg-red-600 text-white") : "bg-white text-slate-800")
          }
        >
          {option} {picked === i ? (i === answer ? "✓" : "✗") : ""}
        </button>
      ))}
    </div>
  );
}

export default function SkillResources({ career, skill }) {
  const [open, setOpen] = useState(false);
  const data = DATA[career] || DATA["Full Stack Developer"];
  const youtube = ["English", "Hindi", "Tamil", "Kannada"].map(
    (language) =>
      language + "|https://www.youtube.com/results?search_query=" +
      encodeURIComponent(skill.name + " tutorial in " + language),
  );
  const docs = skill.resource ? ["About " + skill.name + "|" + skill.resource, ...data.docs] : data.docs;
  const hots = [
    "How would you use " + skill.name + " in a real project, and why is it a better choice than an alternative?",
    "Something built with " + skill.name + " suddenly stops working. How would you find the cause?",
  ];

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-600"
      >
        📚 Learn Resources {open ? "▲" : "▼"}
      </button>

      {open && (
        <div className="mt-3 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Links title="▶️ YouTube" items={youtube} />
            <Links title="📖 Documentation" items={docs} />
            <Links title="💻 Practice" items={data.practice} />
            <Links title="🎮 Games" items={data.games} />
          </div>

          <p className="font-bold text-slate-900">📝 {career} MCQs</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.mcq.map((q) => <Mcq key={q[0]} q={q} />)}
          </div>

          <p className="font-bold text-slate-900">🧠 HOTS Questions</p>
          <ol className="list-decimal space-y-2 rounded-xl bg-slate-50 py-3 pl-9 pr-4 text-sm text-slate-800">
            {hots.map((q) => <li key={q}>{q}</li>)}
          </ol>
        </div>
      )}
    </div>
  );
}
