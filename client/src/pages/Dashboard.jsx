import { useMemo, useState } from "react";
import Header from "../components/Header";
import QuestionCard from "../components/QuestionCard";
import QuestionForm from "../components/QuestionForm";
import Modal from "../components/Modal";

const DIFF_RANK = { green: 1, yellow: 2, orange: 3, red: 4 };

export default function Dashboard() {
  const [questions, setQuestions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  // SORT
  const [sortBy, setSortBy] = useState("created_desc");

  // FILTERS
  const [filterDifficulty, setFilterDifficulty] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterTopic, setFilterTopic] = useState("all");

  // SEARCH
  const [search, setSearch] = useState("");

  // RANDOM MODE
  const [randomMode, setRandomMode] = useState(false);

  function addQuestion(q) {
    setQuestions((prev) => [
      ...prev,
      {
        ...q,
        id: Date.now(),
        createdAt: Date.now(),
        solvedAt: q.status === "Solved" ? Date.now() : null,
      },
    ]);
    closeForm();
  }

  function updateQuestion(updated) {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === updated.id
          ? {
              ...updated,
              createdAt: q.createdAt,
              solvedAt:
                updated.status === "Solved"
                  ? q.solvedAt || Date.now()
                  : null,
            }
          : q
      )
    );
    closeForm();
  }

  function deleteQuestion(id) {
    if (!window.confirm("Delete this question?")) return;
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  }

  function closeForm() {
    setShowForm(false);
    setEditingQuestion(null);
  }

  // 🔹 TOPIC LIST
  const allTopics = useMemo(() => {
    const set = new Set();
    questions.forEach((q) =>
      q.categories?.forEach((c) => set.add(c))
    );
    return Array.from(set).sort();
  }, [questions]);

  // 🔹 FILTER + SEARCH + SORT
  const filteredQuestions = useMemo(() => {
    let arr = [...questions];

    if (filterDifficulty !== "all") {
      arr = arr.filter((q) => q.difficulty === filterDifficulty);
    }

    if (filterStatus !== "all") {
      arr = arr.filter((q) => q.status === filterStatus);
    }

    if (filterTopic !== "all") {
      arr = arr.filter((q) => q.categories?.includes(filterTopic));
    }

    if (search.trim()) {
      const s = search.toLowerCase();
      arr = arr.filter(
        (q) =>
          q.title.toLowerCase().includes(s) ||
          q.hint?.toLowerCase().includes(s) ||
          q.categories?.some((c) => c.toLowerCase().includes(s))
      );
    }

    switch (sortBy) {
      case "created_asc":
        arr.sort((a, b) => a.createdAt - b.createdAt);
        break;
      case "created_desc":
        arr.sort((a, b) => b.createdAt - a.createdAt);
        break;
      case "solved_desc":
        arr.sort((a, b) => (b.solvedAt || 0) - (a.solvedAt || 0));
        break;
      case "difficulty_asc":
        arr.sort(
          (a, b) => DIFF_RANK[a.difficulty] - DIFF_RANK[b.difficulty]
        );
        break;
      case "difficulty_desc":
        arr.sort(
          (a, b) => DIFF_RANK[b.difficulty] - DIFF_RANK[a.difficulty]
        );
        break;
      default:
        break;
    }

    return arr;
  }, [
    questions,
    filterDifficulty,
    filterStatus,
    filterTopic,
    search,
    sortBy,
  ]);

  // 🎲 RANDOM 10 (from filtered set)
  const visibleQuestions = useMemo(() => {
    if (!randomMode) return filteredQuestions;

    const shuffled = [...filteredQuestions].sort(
      () => Math.random() - 0.5
    );
    return shuffled.slice(0, 10);
  }, [filteredQuestions, randomMode]);

  return (
    <>
      <Header />

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* TOP BAR */}
        <div className="flex flex-col gap-4 mb-6">
          <div className="flex flex-wrap justify-between gap-4">
            <h2 className="text-2xl font-semibold">Your Questions</h2>

            <div className="flex gap-3">
              <button
                onClick={() => setRandomMode((p) => !p)}
                className={`px-4 py-2 rounded-md text-sm border ${
                  randomMode
                    ? "bg-indigo-600 text-white"
                    : "bg-white"
                }`}
              >
                🎲 Random 10
              </button>

              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm"
              >
                + Add Question
              </button>
            </div>
          </div>

          {/* SEARCH */}
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, hint, or topic..."
            className="border rounded-md px-4 py-2 text-sm"
          />

          {/* FILTERS */}
          <div className="flex flex-wrap gap-3">
            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="all">All Difficulties</option>
              <option value="green">Easy</option>
              <option value="yellow">Medium</option>
              <option value="orange">Hard</option>
              <option value="red">Very Hard</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="all">All Status</option>
              <option>Solved</option>
              <option>Unsolved</option>
              <option>Revising</option>
            </select>

            <select
              value={filterTopic}
              onChange={(e) => setFilterTopic(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="all">All Topics</option>
              {allTopics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="created_desc">Newest Added</option>
              <option value="created_asc">Oldest Added</option>
              <option value="solved_desc">Recently Solved</option>
              <option value="difficulty_asc">Easy → Hard</option>
              <option value="difficulty_desc">Hard → Easy</option>
            </select>
          </div>
        </div>

        {/* CARDS */}
        <div className="grid gap-4">
          {visibleQuestions.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              onEdit={() => {
                setEditingQuestion(q);
                setShowForm(true);
              }}
              onDelete={() => deleteQuestion(q.id)}
            />
          ))}
        </div>
      </main>

      {/* MODAL */}
      {showForm && (
        <Modal onClose={closeForm}>
          <QuestionForm
            onAdd={addQuestion}
            onUpdate={updateQuestion}
            editingQuestion={editingQuestion}
            onClose={closeForm}
          />
        </Modal>
      )}
    </>
  );
}
