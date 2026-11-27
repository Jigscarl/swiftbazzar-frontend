import ThemeToggle from "./components/common/ThemeToggle";

function App(){
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white transition-colors">
      <div className="flex items-center justify-between p-6">
        <h1 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">SwiftBazaar</h1>
        <ThemeToggle/>
      </div>
      <h2 className="text-xl font-semibold">Commerce made closer</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-300">Welcome to SwiftBazaar</p>
    </div>
  );
}

export default App;