import Headers from './components/Header';
import Quiz from './components/Quiz';
import './App.css';

function App() {
  return (
    <div className="min-h-screen w-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-indigo-900 text-white flex flex-col items-center">
      <Headers />
      <main className="w-full flex justify-center mt-6 px-4">
        <Quiz />
      </main>
    </div>
  );
}

export default App;
