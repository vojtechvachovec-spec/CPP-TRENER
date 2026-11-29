import { CHAR_MAP } from '../data/characters';

const ROWS = [
  [
    { id: ';', top: '°', bottom: ';' },
    { id: '+', top: '1', bottom: '+' },
    { id: '2', top: '2', bottom: 'ě' },
    { id: '3', top: '3', bottom: 'š' },
    { id: '4', top: '4', bottom: 'č' },
    { id: '5', top: '5', bottom: 'ř' },
    { id: '6', top: '6', bottom: 'ž' },
    { id: '7', top: '7', bottom: 'ý' },
    { id: '8', top: '8', bottom: 'á' },
    { id: '9', top: '9', bottom: 'í' },
    { id: '0', top: '0', bottom: 'é' },
    { id: '=', top: '%', bottom: '=' },
    { id: '´', top: 'ˇ', bottom: '´' },
  ],
  [
    { id: 'Q', label: 'Q' }, { id: 'W', label: 'W' }, { id: 'E', label: 'E' },
    { id: 'R', label: 'R' }, { id: 'T', label: 'T' }, { id: 'Z', label: 'Z' },
    { id: 'U', label: 'U' }, { id: 'I', label: 'I' }, { id: 'O', label: 'O' },
    { id: 'P', label: 'P' },
    { id: 'Ú', top: '/', bottom: 'ú' },
    { id: ')', top: '(', bottom: ')' },
    { id: '¨', top: "'", bottom: '¨' },
  ],
  [
    { id: 'A', label: 'A' }, { id: 'S', label: 'S' }, { id: 'D', label: 'D' },
    { id: 'F', label: 'F' }, { id: 'G', label: 'G' }, { id: 'H', label: 'H' },
    { id: 'J', label: 'J' }, { id: 'K', label: 'K' }, { id: 'L', label: 'L' },
    { id: 'Ů', top: '"', bottom: 'ů' },
    { id: '§', top: '!', bottom: '§' },
  ],
  [
    { id: 'Shift', label: '⇧ Shift', wide: 'w-24' },
    { id: 'Y', label: 'Y' }, { id: 'X', label: 'X' }, { id: 'C', label: 'C' },
    { id: 'V', label: 'V' }, { id: 'B', label: 'B' }, { id: 'N', label: 'N' },
    { id: 'M', label: 'M' },
    { id: ',', top: '?', bottom: ',' },
    { id: '.', top: ':', bottom: '.' },
    { id: '-', top: '_', bottom: '-' },
    { id: 'Shift', label: '⇧ Shift', wide: 'w-24' },
  ],
  [
    { id: 'Space', label: 'Mezerník', wide: 'w-64' },
    { id: 'AltGr', label: 'AltGr (pravý Alt)', wide: 'w-36' },
  ]
];

export default function Keyboard({ targetChar, layout, visible }) {
  if (!visible) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-400 italic border-2 border-dashed border-gray-200 rounded-xl w-full max-w-4xl">
        Nápověda skryta (ukáže se po 2 sekundách váhání)...
      </div>
    );
  }

  const info = CHAR_MAP[targetChar]?.[layout];
  const activeKeys = info?.keys || [];

  return (
    <div className="bg-gray-800 p-4 rounded-2xl shadow-xl w-full max-w-4xl select-none">
      {/* Textová nápověda nad klávesnicí */}
      <div className="text-center mb-4">
        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full font-semibold text-lg shadow">
          {info ? info.label : `Napiš: ${targetChar}`}
        </span>
      </div>

      {/* Řady kláves */}
      <div className="flex flex-col gap-1.5 items-center">
        {ROWS.map((row, rIdx) => (
          <div key={rIdx} className="flex gap-1.5 justify-center w-full">
            {row.map((k, kIdx) => {
              const isHighlighted = activeKeys.includes(k.id);
              const isSpaceStep = k.id === 'Space' && isHighlighted;

              return (
                <div
                  key={`${rIdx}-${kIdx}`}
                  className={`h-12 ${k.wide || 'w-12'} rounded-lg flex flex-col items-center justify-center text-xs font-bold transition-all duration-150 border-b-4
                    ${isSpaceStep
                      ? 'bg-amber-400 text-gray-900 border-amber-600 scale-105 shadow-lg shadow-amber-500/40'
                      : isHighlighted
                        ? 'bg-blue-500 text-white border-blue-700 scale-105 shadow-lg shadow-blue-500/40'
                        : 'bg-gray-700 text-gray-200 border-gray-900'
                    }`}
                >
                  {k.label ? (
                    <span className="text-sm">{k.label}</span>
                  ) : (
                    <>
                      <span className="text-[10px] opacity-75">{k.top}</span>
                      <span className="text-sm">{k.bottom}</span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}