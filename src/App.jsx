// src/App.jsx
function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 to-purple-200 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-96 text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">To-Do List ✅</h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter a task..."
            className="border rounded-lg px-4 py-2 w-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            Add
          </button>
        </div>

        <ul className="text-left space-y-2">
          <li className="bg-gray-100 px-4 py-2 rounded">✨ Example Task</li>
        </ul>
      </div>
    </div>
  );
}

export default App;



