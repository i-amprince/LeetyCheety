import { useState } from "react";

const styles = {
  green: "border-green-500 bg-green-50",
  yellow: "border-yellow-400 bg-yellow-50",
  orange: "border-orange-500 bg-orange-50",
  red: "border-red-500 bg-red-50",
};

export default function QuestionCard({ question, onEdit, onDelete }) {
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div
      className={`border-l-4 p-5 rounded-lg shadow-sm ${styles[question.difficulty]}`}
    >
      {/* Header */}
      <div className="flex justify-between items-start">
        <div
          className="cursor-pointer"
          onClick={onEdit}
        >
          <h3 className="text-lg font-semibold text-slate-800">
            {question.title}
          </h3>
          <p className="text-sm text-slate-600">
            Status: {question.status}
          </p>
        </div>

        {/* Actions */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="text-sm text-red-500 hover:text-red-700"
        >
          Delete
        </button>
      </div>

      {/* Hint */}
      {question.hint && (
        <p className="mt-3 text-sm text-slate-700">
          <span className="font-medium">Hint:</span> {question.hint}
        </p>
      )}

      {/* Solution */}
      {question.solution && (
        <div className="mt-4">
          <button
            onClick={() => setShowSolution((p) => !p)}
            className="text-sm text-indigo-600 hover:underline"
          >
            {showSolution ? "Hide Solution" : "Show Solution"}
          </button>

          {showSolution && (
            <pre className="mt-3 bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
              {question.solution}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
