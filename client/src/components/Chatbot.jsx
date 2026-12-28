import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const welcome = {
  from: "bot",
  text: "Hi! I'm PathWise AI. Ask me about your career, skills or roadmap.",
};

const getToken = () => {
  const keys = [
    "pathwiseToken",
    "token",
    "authToken",
    "accessToken",
    "jwtToken",
    "pathwise_auth_token",
  ];
  const value = keys
    .map((k) => localStorage.getItem(k))
    .find((v) => v && v.trim());
  return value?.trim().replace(/^Bearer /, "");
};

// each account gets its own saved chats
const useChatKey = () => {
  const { user } = useAuth();
  return `pathwiseChats_${user?._id || user?.id || user?.email || "guest"}`;
};

const readChats = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

const writeChats = (key, chats) => {
  localStorage.setItem(key, JSON.stringify(chats));
  window.dispatchEvent(new Event("pathwiseChatsUpdated"));
};

const Bubble = ({ m }) => (
  <p
    className={`w-fit max-w-[85%] whitespace-pre-wrap rounded-xl px-3 py-2 text-sm ${
      m.from === "user"
        ? "ml-auto bg-indigo-600 text-white"
        : "bg-slate-100 text-slate-800"
    }`}
  >
    {m.text}
  </p>
);

export default function Chatbot() {
  const key = useChatKey();
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([welcome]);
  const chatId = useRef(0);
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const reset = () => {
    chatId.current += 1; // ignore replies that arrive for the old chat
    setMessages([welcome]);
    setInput("");
    setLoading(false);
    setAsking(false);
    setOpen(false);
  };

  const close = () => (messages.length > 1 ? setAsking(true) : reset());

  const save = () => {
    const chat = {
      id: Date.now(),
      date: new Date().toISOString(),
      messages: messages.slice(1),
    };
    writeChats(key, [chat, ...readChats(key)]);
    reset();
  };

  const send = async (event) => {
    event.preventDefault();
    const message = input.trim();
    if (!message || loading) return;

    const current = chatId.current;
    const add = (from, text) => {
      if (current === chatId.current)
        setMessages((list) => [...list, { from, text }]);
    };

    add("user", message);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ message }),
      });
      const data = await response.json();

      if (response.status === 401) add("bot", "Please log in again to chat.");
      else if (!response.ok)
        add("bot", data.message || "Something went wrong.");
      else add("bot", data.reply || "Sorry, I have no answer. Try rephrasing.");
    } catch (error) {
      console.error("Chat error:", error);
      add("bot", "Cannot reach the server. Is it running?");
    } finally {
      if (current === chatId.current) setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        aria-label="Open chat"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-2xl shadow-xl"
      >
        💬
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex h-[28rem] w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-96">
      <div className="flex items-center justify-between bg-indigo-600 px-4 py-3 font-bold text-white">
        <span>🤖 PathWise AI</span>
        <button
          type="button"
          aria-label="Close chat"
          onClick={close}
          className="text-xl"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {messages.map((m, i) => (
          <Bubble key={i} m={m} />
        ))}
        {loading && <p className="text-sm text-slate-400">Thinking...</p>}
        <div ref={end} />
      </div>

      {asking ? (
        <div className="border-t p-3 text-center">
          <p className="mb-2 text-sm font-bold text-slate-800">
            Do you want to save this chat?
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={save}
              className="flex-1 rounded-lg bg-indigo-600 py-2 text-sm font-bold text-white"
            >
              Yes, save
            </button>
            <button
              type="button"
              onClick={reset}
              className="flex-1 rounded-lg bg-slate-200 py-2 text-sm font-bold text-slate-700"
            >
              No, clear
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={send} className="flex gap-2 border-t p-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
          />
          <button
            disabled={loading}
            className="rounded-lg bg-indigo-600 px-4 text-sm font-bold text-white disabled:opacity-50"
          >
            Send
          </button>
        </form>
      )}
    </div>
  );
}

export function SavedChats() {
  const key = useChatKey();
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const load = () => setChats(readChats(key));
    load();
    window.addEventListener("pathwiseChatsUpdated", load);
    return () => window.removeEventListener("pathwiseChatsUpdated", load);
  }, [key]);

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-md">
      <h2 className="text-xl font-bold text-slate-900">📁 Saved Chats</h2>
      {chats.length === 0 && (
        <p className="mt-2 text-sm text-slate-500">No saved chats yet.</p>
      )}

      {chats.map((chat) => (
        <details key={chat.id} className="mt-3 rounded-xl bg-slate-50 p-3">
          <summary className="cursor-pointer text-sm font-bold text-slate-800">
            {new Date(chat.date).toLocaleString("en-IN")} ·{" "}
            {chat.messages[0]?.text.slice(0, 40)}
          </summary>
          <div className="mt-3 space-y-2">
            {chat.messages.map((m, i) => (
              <Bubble key={i} m={m} />
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              writeChats(
                key,
                chats.filter((c) => c.id !== chat.id),
              )
            }
            className="mt-3 text-xs font-bold text-red-600"
          >
            Delete
          </button>
        </details>
      ))}
    </section>
  );
}
