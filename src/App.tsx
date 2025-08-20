import { TreeContainer } from "./components/tree/TreeContainer";

function App() {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 md:p-8">
      {/* Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-indigo-400 drop-shadow-lg text-center">
        Visual B-Tree Explorer (Bisualizer)
      </h1>

      {/* Tree Container */}
      <div className="w-full flex justify-center px-2 sm:px-4">
        <div className="relative flex flex-col items-center w-full max-w-6xl">
          <TreeContainer />
        </div>
      </div>
    </main>
  );
}

export default App;