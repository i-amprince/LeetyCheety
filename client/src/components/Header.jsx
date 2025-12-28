export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold text-slate-800">
          LeetCode Tracker
        </h1>

        <span className="text-sm text-slate-500">
          Personal Study Dashboard
        </span>
      </div>
    </header>
  );
}
