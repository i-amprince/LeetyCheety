import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import QuestionCard from "../components/QuestionCard";
import QuestionForm from "../components/QuestionForm";
import Modal from "../components/Modal";

import {
  createQuestion,
  getQuestions,
  updateQuestion as apiUpdate,
  deleteQuestion as apiDelete,
} from "../api/questions";

const DIFF_RANK = { green: 1, yellow: 2, orange: 3, red: 4 };

export default function Dashboard() {
  const [questions, setQuestions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  // SORT / FILTER / SEARCH
  const [sortBy, setSortBy] = useState("created_desc");
  const [filterDifficulty, setFilterDifficulty] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterTopic, setFilterTopic] = useState("all");
  const [search, setSearch] = useState("");
  const [randomMode, setRandomMode] = useState(false);

  // 🔹 LOAD QUESTIONS
  useEffect(() => {
    loadQuestions();
  }, []);

  async function loadQuestions() {
    const res = await getQuestions();
    setQuestions(res.data);
  }

  // 🔹 ADD
  async function addQuestion(q) {
    const res = await createQuestion(q);
    setQuestions((prev) => [res.data, ...prev]);
    closeForm();
  }

  // 🔹 UPDATE
  async function updateQuestion(updated) {
    const res = await apiUpdate(updated._id, updated);
    setQuestions((prev) =>
      prev.map((q) => (q._id === res.data._id ? res.data : q))
    );
    closeForm();
  }

  // 🔹 DELETE
  async function deleteQuestion(id) {
    if (!window.confirm("Delete this question?")) return;
    await apiDelete(id);
    setQuestions((prev) => prev.filter((q) => q._id !== id));
  }

  function closeForm() {
    setShowForm(false);
    setEditingQuestion(null);
  }

  // 🔹 TOPICS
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

    if (filterDifficulty !== "all")
      arr = arr.filter((q) => q.difficulty === filterDifficulty);

    if (filterStatus !== "all")
      arr = arr.filter((q) => q.status === filterStatus);

    if (filterTopic !== "all")
      arr = arr.filter((q) => q.categories?.includes(filterTopic));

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
        arr.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case "created_desc":
        arr.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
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

  // 🎲 RANDOM 10
  const visibleQuestions = useMemo(() => {
    if (!randomMode) return filteredQuestions;
    return [...filteredQuestions]
      .sort(() => Math.random() - 0.5)
      .slice(0, 10);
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
                className={`px-4 py-2 border rounded-md text-sm ${
                  randomMode ? "bg-indigo-600 text-white" : ""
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
              <option value="difficulty_asc">Easy → Hard</option>
              <option value="difficulty_desc">Hard → Easy</option>
            </select>
          </div>
        </div>

        {/* CARDS */}
        <div className="grid gap-4">
          {visibleQuestions.map((q) => (
            <QuestionCard
              key={q._id}
              question={q}
              onEdit={() => {
                setEditingQuestion(q);
                setShowForm(true);
              }}
              onDelete={() => deleteQuestion(q._id)}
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
