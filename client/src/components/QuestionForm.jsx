import { useEffect, useState } from "react";

const difficulties = [
  { value: "green", label: "Easy", style: "bg-green-500 text-white" },
  { value: "yellow", label: "Medium", style: "bg-yellow-400 text-white" },
  { value: "orange", label: "Hard", style: "bg-orange-500 text-white" },
  { value: "red", label: "Very Hard", style: "bg-red-500 text-white" },
];

export default function QuestionForm({
  onAdd,
  onUpdate,
  editingQuestion,
  onClose,
}) {
  const [form, setForm] = useState({
    title: "",
    link: "",
    difficulty: "green",
    status: "Unsolved",
    hint: "",
    solution: "",
    categories: [],
  });

  const [categoryInput, setCategoryInput] = useState("");

  useEffect(() => {
    if (editingQuestion) setForm(editingQuestion);
  }, [editingQuestion]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function addCategory(e) {
    if (e.key === "Enter" && categoryInput.trim()) {
      e.preventDefault();
      if (form.categories.includes(categoryInput.trim())) return;

      setForm((prev) => ({
        ...prev,
        categories: [...prev.categories, categoryInput.trim()],
      }));
      setCategoryInput("");
    }
  }

  function removeCategory(cat) {
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c !== cat),
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.link) return;

    editingQuestion
      ? onUpdate({ ...form, id: editingQuestion.id })
      : onAdd(form);
  }

  return (
    <div className="relative bg-white rounded-2xl shadow-xl p-8 max-h-[90vh] overflow-y-auto">
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-xl text-slate-400 hover:text-slate-700"
      >
        ×
      </button>

      <h3 className="text-2xl font-semibold mb-6">
        {editingQuestion ? "Edit Question" : "Add New Question"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Question title"
          className="w-full border rounded-xl px-4 py-3"
        />

        <input
          name="link"
          value={form.link}
          onChange={handleChange}
          placeholder="LeetCode link"
          className="w-full border rounded-xl px-4 py-3"
        />

        {/* Categories */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Categories / Topics
          </label>

          <div className="flex flex-wrap gap-2 mb-2">
            {form.categories.map((cat) => (
              <span
                key={cat}
                className="flex items-center gap-2 bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm"
              >
                {cat}
                <button
                  type="button"
                  onClick={() => removeCategory(cat)}
                  className="text-indigo-500 hover:text-indigo-700"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <input
            value={categoryInput}
            onChange={(e) => setCategoryInput(e.target.value)}
            onKeyDown={addCategory}
            placeholder="Type category and press Enter (e.g. Binary Search)"
            className="w-full border rounded-xl px-4 py-2 text-sm"
          />
        </div>

        {/* Difficulty */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {difficulties.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => setForm({ ...form, difficulty: d.value })}
              className={`rounded-xl py-3 text-sm font-medium border ${
                form.difficulty === d.value
                  ? d.style
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        >
          <option>Unsolved</option>
          <option>Solved</option>
          <option>Revising</option>
        </select>

        <textarea
          name="hint"
          value={form.hint}
          onChange={handleChange}
          rows={3}
          placeholder="Hint / what you missed"
          className="w-full border rounded-xl px-4 py-3"
        />

        <textarea
          name="solution"
          value={form.solution}
          onChange={handleChange}
          rows={6}
          placeholder="Paste your solution code"
          className="w-full border rounded-xl px-4 py-3 font-mono bg-slate-900 text-slate-100"
        />

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 border rounded-xl"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl"
          >
            {editingQuestion ? "Update" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
