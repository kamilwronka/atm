type ScreenTone = "amber" | "sky";

interface AtmScreenProps {
  label: string;
  value: string;
  tone?: ScreenTone;
}

const toneClassName: Record<ScreenTone, string> = {
  amber: "bg-[#ffe47a]",
  sky: "bg-[#83ddff]",
};

export function AtmScreen({ label, value, tone = "amber" }: AtmScreenProps) {
  return (
    <section
      className={`rounded-3xl border-4 border-black p-5 shadow-[7px_7px_0_0_#000] ${toneClassName[tone]}`}
    >
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/70">{label}</p>
      <p className="mt-3 break-all text-3xl font-black leading-tight text-black sm:text-4xl">
        {value}
      </p>
    </section>
  );
}
