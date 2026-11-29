import { useState, useRef, useEffect, useCallback } from 'react';
import { LESSONS_MODE_1 } from './data/characters';
import Keyboard from './components/Keyboard';

// Generuje řadu 25 znaků; problémové znaky mají větší váhu (objevují se častěji)
function generateSequence(chars, errorStats = {}, length = 25) {
  const pool = [];
  chars.forEach((ch) => {
    const weight = 1 + (errorStats[ch] || 0) * 2;
    for (let i = 0; i < weight; i++) pool.push(ch);
  });

  const result = [];
  for (let i = 0; i < length; i++) {
    let nextChar = pool[Math.floor(Math.random() * pool.length)];
    if (chars.length > 1 && i > 1 && result[i - 1] === nextChar && result[i - 2] === nextChar) {
      nextChar = chars.find((c) => c !== nextChar) || nextChar;
    }
    result.push(nextChar);
  }
  return result.join('');
}

export default function App() {
  const [layout, setLayout] = useState('cz');
  const [activeLesson, setActiveLesson] = useState(null);
  const [targetText, setTargetText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  // Statistiky a chyby
  const [errorsCount, setErrorsCount] = useState(0);
  const [charErrors, setCharErrors] = useState({});
  const [hasError, setHasError] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);

  // Logika mizení nápovědy (po 5 správných v řadě se ukáže až po 2s váhání)
  const [streak, setStreak] = useState(0);
  const [showHint, setShowHint] = useState(true);

  const inputRef = useRef(null);

  const startLesson = useCallback((lesson, customErrorStats = {}) => {
    setActiveLesson(lesson);
    setTargetText(generateSequence(lesson.chars, customErrorStats, 25));
    setCurrentIndex(0);
    setErrorsCount(0);
    setCharErrors({});
    setHasError(false);
    setStartTime(null);
    setEndTime(null);
    setStreak(0);
    setShowHint(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  useEffect(() => {
    if (!activeLesson || endTime) return;
    const handleClick = () => inputRef.current?.focus();
    window.addEventListener('click', handleClick);
    inputRef.current?.focus();
    return () => window.removeEventListener('click', handleClick);
  }, [activeLesson, endTime]);

  useEffect(() => {
    if (!activeLesson || endTime) return;

    if (streak < 5) {
      setShowHint(true);
      return;
    }

    setShowHint(false);
    const timer = setTimeout(() => {
      setShowHint(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [currentIndex, streak, activeLesson, endTime]);

  const handleInput = (e) => {
    const val = e.target.value;
    e.target.value = '';
    if (!val || endTime || currentIndex >= targetText.length) return;

    if (!startTime) setStartTime(Date.now());

    const char = val.slice(-1);
    const expectedChar = targetText[currentIndex];

    if (char === expectedChar) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setHasError(false);
      setStreak((s) => s + 1);

      if (nextIdx === targetText.length) {
        setEndTime(Date.now());
      }
    } else {
      setErrorsCount((prev) => prev + 1);
      setCharErrors((prev) => ({
        ...prev,
        [expectedChar]: (prev[expectedChar] || 0) + 1,
      }));
      setHasError(true);
      setStreak(0);
    }
  };

  if (!activeLesson) {
    return (
      <div className="min-h-screen flex flex-col items-center p-8 max-w-4xl mx-auto">
        <header className="w-full flex justify-between items-center mb-10 pb-4 border-b">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">C++ Trenér Znaků</h1>
            <p className="text-gray-500">Režim 1: Trénink všech 32 speciálních znaků</p>
          </div>

          <div className="flex items-center gap-2 bg-gray-200 p-1 rounded-xl">
            <button
              onClick={() => setLayout('cz')}
              className={`px-4 py-2 rounded-lg font-bold transition ${layout === 'cz' ? 'bg-white shadow text-blue-600' : 'text-gray-600'}`}
            >
              🇨🇿 CZ Klávesnice
            </button>
            <button
              onClick={() => setLayout('en')}
              className={`px-4 py-2 rounded-lg font-bold transition ${layout === 'en' ? 'bg-white shadow text-blue-600' : 'text-gray-600'}`}
            >
              🇺🇸 EN (US) Klávesnice
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {LESSONS_MODE_1.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => startLesson(lesson)}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-blue-500 hover:shadow-md transition text-left flex flex-col justify-between"
            >
              <span className="text-xl font-bold text-gray-800 mb-2">{lesson.title}</span>
              <span className="code-font text-lg text-blue-600 tracking-widest bg-blue-50 px-3 py-1 rounded-lg">
                {lesson.chars.join(' ')}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (endTime) {
    const durationSec = Math.max(1, (endTime - startTime) / 1000);
    const totalTyped = targetText.length + errorsCount;
    const cpm = Math.round((targetText.length / durationSec) * 60);
    const accuracy = Math.round((targetText.length / totalTyped) * 1000) / 10;
    const score = Math.round(cpm * Math.pow(accuracy / 100, 2));

    const problemChars = Object.entries(charErrors)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 max-w-2xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full text-center">
          <h2 className="text-3xl font-extrabold mb-2">Lekce dokončena!</h2>
          <p className="text-gray-500 mb-8">{activeLesson.title}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-xl">
              <div className="text-sm text-gray-500">Čas</div>
              <div className="text-2xl font-bold">{durationSec.toFixed(1)} s</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <div className="text-sm text-gray-500">Rychlost</div>
              <div className="text-2xl font-bold">{cpm} úh/m</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <div className="text-sm text-gray-500">Přesnost</div>
              <div className="text-2xl font-bold">{accuracy} %</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
              <div className="text-sm text-blue-600 font-semibold">Skóre</div>
              <div className="text-3xl font-extrabold text-blue-700">{score}</div>
            </div>
          </div>

          <div className="mb-8 text-left bg-red-50 p-5 rounded-xl border border-red-100">
            <h3 className="font-bold text-red-900 mb-3">Vaše problémové znaky:</h3>
            {problemChars.length === 0 ? (
              <p className="text-green-700 font-medium">Bez jediné chyby! Skvělá práce.</p>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-3">
                  {problemChars.map(([ch, count]) => (
                    <div key={ch} className="bg-white px-3 py-2 rounded-lg shadow-sm border border-red-200 text-center">
                      <div className="code-font text-2xl font-bold text-red-600">{ch}</div>
                      <div className="text-xs text-gray-500">{count}× chyba</div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() =>
                    startLesson(
                      { id: 'problemove', title: 'Procvičení problémových znaků', chars: problemChars.map((p) => p[0]) },
                      charErrors
                    )
                  }
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-3 rounded-xl shadow transition"
                >
                  Procvičit tyto znaky
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => startLesson(activeLesson, charErrors)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition"
            >
              Opakovat lekci
            </button>
            <button
              onClick={() => setActiveLesson(null)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold px-6 py-3 rounded-xl transition"
            >
              Zpět na výběr lekcí
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentExpectedChar = targetText[currentIndex];

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 max-w-5xl mx-auto">
      <div className="w-full flex justify-between items-center">
        <button
          onClick={() => setActiveLesson(null)}
          className="text-gray-500 hover:text-gray-900 font-semibold"
        >
          ← Zpět na lekce
        </button>
        <div className="font-bold text-lg">{activeLesson.title}</div>
        <div className="text-sm bg-gray-200 px-3 py-1 rounded-lg font-semibold">
          Klávesnice: {layout.toUpperCase()} | Série: {streak}
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-lg text-4xl sm:text-5xl code-font tracking-widest flex flex-wrap justify-center gap-y-2 my-6 border border-gray-100">
        {targetText.split('').map((char, index) => {
          let style = 'text-gray-300';
          if (index < currentIndex) {
            style = 'text-green-500';
          } else if (index === currentIndex) {
            style = hasError ? 'text-red-600 bg-red-100' : 'text-gray-900 bg-blue-200';
          }
          return (
            <span key={index} className={`${style} rounded px-1 transition-colors duration-75`}>
              {char}
            </span>
          );
        })}
      </div>

      <Keyboard targetChar={currentExpectedChar} layout={layout} visible={showHint} />

      <input
        ref={inputRef}
        type="text"
        className="absolute opacity-0 -z-10"
        onChange={handleInput}
        onPaste={(e) => e.preventDefault()}
        autoComplete="off"
        spellCheck="false"
      />
    </div>
  );
}