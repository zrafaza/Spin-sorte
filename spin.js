const rng = () => {
  try {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0] / 2 ** 32;
  } catch {
    return Math.random();
  }
};

const SYMBOLS = [
  { icon: "🍒", weight: 40, payout: 2 }, 
  { icon: "🍋", weight: 30, payout: 3 },
  { icon: "🔔", weight: 20, payout: 5 },
  { icon: "⭐", weight: 8,  payout: 10 },
  { icon: "💎", weight: 2,  payout: 25 },
];

function pickSymbol() {
  const total = SYMBOLS.reduce((s, x) => s + x.weight, 0);
  let ticket = rng() * total;
  for (const s of SYMBOLS) {
    if ((ticket -= s.weight) <= 0) return s.icon;
  }
  return SYMBOLS[SYMBOLS.length - 1].icon;
}

function spin(bet = 1) {
  const reels = [pickSymbol(), pickSymbol(), pickSymbol()];
  const allEqual = reels.every((x) => x === reels[0]);
  const sym = SYMBOLS.find((s) => s.icon === reels[0]);
  const payout = allEqual ? sym.payout * bet : 0;
  return { reels, win: allEqual, payout };
}

const r = spin(1);
console.log(`Reels: ${r.reels.join(" | ")}, Win: ${r.win}, Payout: ${r.payout}`);