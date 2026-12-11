import { useState, useEffect, useRef } from 'react';
import lekceData from './data/lekce.json';

const NAPOVEDA_KLAVES = {
  CZ: [
    { znak: ';', klavesa: 'klávesa pod Esc (°)' },
    { znak: '{ }', klavesa: 'AltGr + B / N' },
    { znak: '[ ]', klavesa: 'AltGr + F / G' },
    { znak: '< >', klavesa: 'AltGr + , / .' },
    { znak: '#', klavesa: 'AltGr + X' },
    { znak: '&', klavesa: 'AltGr + C' },
    { znak: '*', klavesa: 'AltGr + -' },
    { znak: '\\', klavesa: 'AltGr + Q' },
    { znak: '"', klavesa: 'Shift + ů' },
  ],
  EN: [
    { znak: ';', klavesa: 'klávesa vedle L' },
    { znak: '{ }', klavesa: 'Shift + [ / ]' },
    { znak: '[ ]', klavesa: 'klávesy vedle P' },
    { znak: '< >', klavesa: 'Shift + , / .' },
    { znak: '#', klavesa: 'Shift + 3' },
    { znak: '&', klavesa: 'Shift + 7' },
    { znak: '*', klavesa: 'Shift + 8' },
    { znak: '\\', klavesa: 'klávesa nad Enter' },
    { znak: '"', klavesa: "Shift + '" },
  ],
};

export default function App() {
  const [vybranaLekceId, setVybranaLekceId] = useState(1);
  const [rozlozeni, setRozlozeni] = useState('CZ');
  const [vstup, setVstup] = useState('');
  const [startCas, setStartCas] = useState(null);
  const [konecCas, setKonecCas] = useState(null);
  const [chybyCelkem, setChybyCelkem] = useState(0);
  const [rekordy, setRekordy] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cpp_trener_rekordy')) || {};
    } catch {
      return {};
    }
  });

  const inputRef = useRef(null);
  const aktualniLekce = lekceData.find((l) => l.id === vybranaLekceId) || lekceData[0];
  const cilovyText = aktualniLekce.kod;

  const zameritVstup = () => {
    if (inputRef.current) inputRef.current.focus();
  };

  useEffect(() => {
    zameritVstup();
  }, [vybranaLekceId]);

  const resetovatLekci = () => {
    setVstup('');
    setStartCas(null);
    setKonecCas(null);
    setChybyCelkem(0);
    setTimeout(zameritVstup, 10);
  };

  const vybratLekci = (id) => {
    setVybranaLekceId(id);
    setVstup('');
    setStartCas(null);
    setKonecCas(null);
    setChybyCelkem(0);
  };

  const handleZmena = (e) => {
    if (konecCas) return;
    const novyText = e.target.value;

    if (!startCas && novyText.length > 0) {
      setStartCas(Date.now());
    }

    if (novyText.length > vstup.length) {
      const idx = novyText.length - 1;
      if (novyText[idx] !== cilovyText[idx]) {
        setChybyCelkem((prev) => prev + 1);
      }
    }

    if (novyText.length <= cilovyText.length) {
      setVstup(novyText);
    }

    if (novyText === cilovyText) {
      const ted = Date.now();
      setKonecCas(ted);
      ulozitVysledek(ted, novyText.length);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      if (konecCas) return;
      const mezery = '    ';
      const novyText = (vstup + mezery).slice(0, cilovyText.length);
      if (!startCas) setStartCas(Date.now());
      setVstup(novyText);
      if (novyText === cilovyText) {
        const ted = Date.now();
        setKonecCas(ted);
        ulozitVysledek(ted, novyText.length);
      }
    }
  };

  const spocitatWpm = (konec = konecCas || Date.now(), delka = vstup.length) => {
    if (!startCas || delka === 0) return 0;
    const minuty = Math.max((konec - startCas) / 60000, 0.01);
    return Math.round(delka / 5 / minuty);
  };

  const spocitatPresnost = (delka = vstup.length) => {
    if (delka === 0) return 100;
    const spravne = Math.max(delka - chybyCelkem, 0);
    return Math.round((spravne / delka) * 100);
  };

  const ulozitVysledek = (ted, delka) => {
    const wpm = spocitatWpm(ted, delka);
    const presnost = spocitatPresnost(delka);
    const dosavadni = rekordy[aktualniLekce.id];

    if (!dosavadni || wpm > dosavadni.wpm || (wpm === dosavadni.wpm && presnost > dosavadni.presnost)) {
      const noveRekordy = {
        ...rekordy,
        [aktualniLekce.id]: {
          wpm,
          presnost,
          datum: new Date().toLocaleDateString('cs-CZ'),
        },
      };
      setRekordy(noveRekordy);
      localStorage.setItem('cpp_trener_rekordy', JSON.stringify(noveRekordy));
    }
  };

  const aktualniWpm = spocitatWpm();
  const aktualniPresnost = spocitatPresnost();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Hlavička */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-emerald-400 tracking-tight">
              CPP-TRENER
            </h1>
            <p className="text-slate-400 text-sm">
              Trénink psaní C++ syntaxe všemi deseti (offline ready)
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-400">Klávesnice:</span>
            <div className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800">
              {['CZ', 'EN'].map((typ) => (
                <button
                  key={typ}
                  onClick={() => {
                    setRozlozeni(typ);
                    zameritVstup();
                  }}
                  className={`px-3 py-1 rounded-md text-sm font-semibold transition ${
                    rozlozeni === typ
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {typ}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Výběr lekcí */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {lekceData.map((lekce) => {
            const jeAktivni = lekce.id === vybranaLekceId;
            const rekord = rekordy[lekce.id];
            return (
              <button
                key={lekce.id}
                onClick={() => vybratLekci(lekce.id)}
                className={`text-left p-3 rounded-xl border transition ${
                  jeAktivni
                    ? 'bg-slate-900 border-emerald-500 shadow-md shadow-emerald-500/10'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">Úroveň {lekce.id}</span>
                  {rekord && (
                    <span className="text-xs bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">
                      {rekord.wpm} WPM
                    </span>
                  )}
                </div>
                <div className="text-sm font-medium text-slate-200 mt-1 truncate">
                  {lekce.nazev.replace(/^\d+\.\s*/, '')}
                </div>
              </button>
            );
          })}
        </section>

        {/* Statistiky aktuálního pokusu */}
        <section className="grid grid-cols-3 gap-4 bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div>
            <div className="text-xs uppercase text-slate-400">Rychlost</div>
            <div className="text-2xl font-bold text-white">{aktualniWpm} <span className="text-sm font-normal text-slate-400">WPM</span></div>
          </div>
          <div>
            <div className="text-xs uppercase text-slate-400">Přesnost</div>
            <div className="text-2xl font-bold text-emerald-400">{aktualniPresnost} %</div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase text-slate-400">Chyby</div>
              <div className="text-2xl font-bold text-rose-400">{chybyCelkem}</div>
            </div>
            <button
              onClick={resetovatLekci}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-sm rounded-lg font-medium transition"
            >
              Restart
            </button>
          </div>
        </section>

        {/* Psací plocha */}
        <section
          onClick={zameritVstup}
          className="relative bg-slate-900 border-2 border-slate-800 focus-within:border-emerald-500/70 rounded-2xl p-6 cursor-text transition"
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-lg text-white">{aktualniLekce.nazev}</h2>
              <p className="text-sm text-slate-400">{aktualniLekce.popis}</p>
            </div>
            <span className="text-xs text-slate-500">Klikni kamkoli do pole a piš</span>
          </div>

          <textarea
            ref={inputRef}
            value={vstup}
            onChange={handleZmena}
            onKeyDown={handleKeyDown}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="Psací pole pro C++ kód"
            className="opacity-0 absolute inset-0 w-full h-full resize-none cursor-text"
          />

          <pre className="font-mono text-lg md:text-xl leading-relaxed whitespace-pre-wrap break-all select-none">
            {cilovyText.split('').map((znak, index) => {
              let barva = 'text-slate-500';
              let pozadi = '';

              if (index < vstup.length) {
                if (vstup[index] === znak) {
                  barva = 'text-emerald-400';
                } else {
                  barva = 'text-rose-200';
                  pozadi = 'bg-rose-500/40 rounded';
                }
              } else if (index === vstup.length && !konecCas) {
                pozadi = 'border-b-2 border-emerald-400 bg-emerald-400/10';
                barva = 'text-white';
              }

              const zobrazenyZnak = znak === '\n' ? '↵\n' : znak;

              return (
                <span key={index} className={`${barva} ${pozadi}`}>
                  {zobrazenyZnak}
                </span>
              );
            })}
          </pre>

          {konecCas && (
            <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/40 rounded-xl flex flex-wrap items-center justify-between gap-4 relative z-10">
              <div>
                <div className="font-bold text-emerald-400 text-lg">Lekce dokončena!</div>
                <div className="text-sm text-slate-300">
                  Výsledek: <strong>{aktualniWpm} WPM</strong> | Přesnost: <strong>{aktualniPresnost} %</strong>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={resetovatLekci}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium"
                >
                  Zkusit znovu
                </button>
                {vybranaLekceId < lekceData.length && (
                  <button
                    onClick={() => vybratLekci(vybranaLekceId + 1)}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-sm font-bold"
                  >
                    Další lekce →
                  </button>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Tahák kláves + Lokální žebříček rekordů */}
        <section className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">
              Tahák speciálních znaků ({rozlozeni} klávesnice)
            </h3>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {NAPOVEDA_KLAVES[rozlozeni].map((polozka) => (
                <div key={polozka.znak} className="bg-slate-950 border border-slate-800 rounded-lg p-2">
                  <div className="font-mono font-bold text-emerald-400 text-sm">{polozka.znak}</div>
                  <div className="text-slate-400 mt-0.5">{polozka.klavesa}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-300">Tvoje nejlepší výsledky</h3>
              {Object.keys(rekordy).length > 0 && (
                <button
                  onClick={() => {
                    localStorage.removeItem('cpp_trener_rekordy');
                    setRekordy({});
                  }}
                  className="text-xs text-slate-500 hover:text-rose-400"
                >
                  Smazat rekordy
                </button>
              )}
            </div>
            {Object.keys(rekordy).length === 0 ? (
              <p className="text-xs text-slate-500">
                Zatím nemáš uložený žádný rekord. Dokonči první lekci!
              </p>
            ) : (
              <div className="space-y-1.5 text-xs">
                {lekceData.map((l) => {
                  const r = rekordy[l.id];
                  if (!r) return null;
                  return (
                    <div
                      key={l.id}
                      className="flex items-center justify-between bg-slate-950 border border-slate-800 px-3 py-2 rounded-lg"
                    >
                      <span className="text-slate-300">{l.nazev}</span>
                      <span className="font-mono text-emerald-400">
                        {r.wpm} WPM ({r.presnost} %)
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}