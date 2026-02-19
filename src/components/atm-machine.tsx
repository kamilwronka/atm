import { useState } from "react";
import { formatMoney } from "../lib/format-money";
import { AtmKeypad } from "./atm-keypad";
import { AtmScreen } from "./atm-screen";

const INITIAL_BALANCE = 3200;
const INPUT_LIMIT = 6;

type NoticeTone = "idle" | "success" | "error";

interface NoticeState {
  tone: NoticeTone;
  text: string;
}

const defaultNotice: NoticeState = {
  tone: "idle",
  text: "Enter an amount on the keypad and choose an action.",
};

const noticeToneClassName: Record<NoticeTone, string> = {
  idle: "bg-[#ffeebc]",
  success: "bg-[#baff9e]",
  error: "bg-[#ff9e9e]",
};

function parseInputAmount(rawValue: string) {
  if (rawValue.length === 0) {
    return 0;
  }

  const parsedValue = Number.parseInt(rawValue, 10);
  if (Number.isNaN(parsedValue) || parsedValue <= 0) {
    return 0;
  }

  return parsedValue;
}

export function AtmMachine() {
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [amountInput, setAmountInput] = useState("");
  const [notice, setNotice] = useState<NoticeState>(defaultNotice);

  const amount = parseInputAmount(amountInput);
  const amountDisplayValue = formatMoney(amount);
  const balanceDisplayValue = formatMoney(balance);

  const handleDigit = (digit: string) => {
    setAmountInput((currentInput) => {
      if (currentInput.length >= INPUT_LIMIT) {
        return currentInput;
      }
      if (currentInput === "0") {
        return digit;
      }
      return `${currentInput}${digit}`;
    });
    setNotice(defaultNotice);
  };

  const handleClear = () => {
    setAmountInput("");
    setNotice(defaultNotice);
  };

  const handleDeposit = () => {
    if (amount <= 0) {
      setNotice({
        tone: "error",
        text: "Enter a valid amount to deposit.",
      });
      return;
    }

    setBalance((currentBalance) => currentBalance + amount);
    setAmountInput("");
    setNotice({
      tone: "success",
      text: `Deposited ${formatMoney(amount)}.`,
    });
  };

  const handleWithdraw = () => {
    if (amount <= 0) {
      setNotice({
        tone: "error",
        text: "Enter a valid amount to withdraw.",
      });
      return;
    }

    if (amount > balance) {
      setNotice({
        tone: "error",
        text: "Insufficient funds for this withdrawal.",
      });
      return;
    }

    setBalance((currentBalance) => currentBalance - amount);
    setAmountInput("");
    setNotice({
      tone: "success",
      text: `Withdrew ${formatMoney(amount)}.`,
    });
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-8">
      <div className="w-full max-w-5xl rounded-4xl border-4 border-black bg-[#fff7e6] p-5 shadow-[14px_14px_0_0_#000] sm:p-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tight text-black sm:text-5xl">
              Account operations
            </h1>
          </div>
          <p className="rounded-xl border-4 border-black bg-[#89e5ff] px-4 py-2 text-sm font-black uppercase tracking-[0.16em] text-black shadow-[5px_5px_0_0_#000]">
            24 / 7
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="space-y-5">
            <AtmScreen
              label="Transaction amount"
              value={amountDisplayValue}
              tone="amber"
            />
            <AtmScreen
              label="Account balance"
              value={balanceDisplayValue}
              tone="sky"
            />

            <div
              className={`rounded-2xl border-4 border-black px-4 py-3 text-sm font-bold text-black shadow-[6px_6px_0_0_#000] sm:text-base ${noticeToneClassName[notice.tone]}`}
              role="status"
            >
              {notice.text}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDeposit}
                className="rounded-2xl border-4 border-black bg-[#98ff73] px-4 py-4 text-lg font-black uppercase tracking-[0.08em] text-black shadow-[7px_7px_0_0_#000] transition-transform hover:-translate-y-1 hover:translate-x-0.5 hover:shadow-[9px_9px_0_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-[3px_3px_0_0_#000]"
              >
                Deposit
              </button>
              <button
                type="button"
                onClick={handleWithdraw}
                className="rounded-2xl border-4 border-black bg-[#ffb55f] px-4 py-4 text-lg font-black uppercase tracking-[0.08em] text-black shadow-[7px_7px_0_0_#000] transition-transform hover:-translate-y-1 hover:translate-x-0.5 hover:shadow-[9px_9px_0_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-[3px_3px_0_0_#000]"
              >
                Withdraw
              </button>
            </div>
          </section>

          <AtmKeypad onDigit={handleDigit} onClear={handleClear} />
        </div>
      </div>
    </main>
  );
}
