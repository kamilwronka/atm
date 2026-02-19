interface AtmKeypadProps {
  onDigit: (digit: string) => void;
  onClear: () => void;
}

const digitKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function AtmKeypad({ onDigit, onClear }: AtmKeypadProps) {
  return (
    <section className="rounded-3xl border-4 border-black bg-[#fff5df] p-5 shadow-[9px_9px_0_0_#000]">
      <p className="text-sm font-black uppercase tracking-[0.2em] text-black">Keypad</p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {digitKeys.map((digit) => (
          <button
            key={digit}
            type="button"
            onClick={() => onDigit(digit)}
            className="rounded-2xl border-4 border-black bg-[#fffde7] px-4 py-3 text-2xl font-black text-black shadow-[4px_4px_0_0_#000] transition-transform hover:-translate-y-1 hover:translate-x-0.5 hover:shadow-[6px_6px_0_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#000]"
          >
            {digit}
          </button>
        ))}
        <button
          type="button"
          onClick={onClear}
          className="rounded-2xl border-4 border-black bg-[#ff8a8a] px-4 py-3 text-lg font-black uppercase text-black shadow-[4px_4px_0_0_#000] transition-transform hover:-translate-y-1 hover:translate-x-0.5 hover:shadow-[6px_6px_0_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#000]"
        >
          C
        </button>
        <button
          type="button"
          onClick={() => onDigit("0")}
          className="col-span-2 rounded-2xl border-4 border-black bg-[#fffde7] px-4 py-3 text-2xl font-black text-black shadow-[4px_4px_0_0_#000] transition-transform hover:-translate-y-1 hover:translate-x-0.5 hover:shadow-[6px_6px_0_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#000]"
        >
          0
        </button>
      </div>
    </section>
  );
}
