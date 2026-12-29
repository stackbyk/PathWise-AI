import Navbar from "../components/Navbar";
import Articles from "../components/Articles";

export default function ArticlesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Articles />
      </main>
    </div>
  );
}
