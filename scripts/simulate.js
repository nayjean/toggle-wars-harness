// Simulates fake visitors. Usage: node --env-file=.env scripts/simulate.js [count]
// Every visitor gets the same persona probabilities in BOTH views (no rigging).
// All events are tagged source: "simulated".
import { createFlagsmithInstance } from "@flagsmith/flagsmith/isomorphic";

const COUNT = Number(process.argv[2] || 300);
const KEY = process.env.VITE_FLAGSMITH_ENV_KEY;
if (!KEY) throw new Error("Set VITE_FLAGSMITH_ENV_KEY (run with --env-file=.env)");

// Persona chances: [follow_up, thumbs_up, thumbs_down, show_code (only B)]
const personas = [
  { name: "engaged", share: 0.3, p: [0.6, 0.3, 0.05, 0.5] },
  { name: "casual", share: 0.4, p: [0.3, 0.2, 0.1, 0.3] },
  { name: "lurker", share: 0.3, p: [0.05, 0.05, 0.05, 0.1] },
];
const pick = () => {
  let r = Math.random();
  for (const x of personas) if ((r -= x.share) < 0) return x;
  return personas[0];
};
const chance = (p) => Math.random() < p;

async function visitor(i) {
  const fs = createFlagsmithInstance();
  await fs.init({ environmentID: KEY, enableEvents: true });
  await fs.identify(`sim_${Date.now()}_${i}`);
  const view = fs.getExperimentFlag("agent_view")?.value === "chat_first" ? "B" : "A";
  const persona = pick();
  const props = { view, source: "simulated", persona: persona.name };
  const [fu, up, down, code] = persona.p;
  if (view === "B" && chance(code)) fs.trackEvent("show_code_clicked", props);
  if (chance(up)) fs.trackEvent("thumbs_up", props);
  else if (chance(down)) fs.trackEvent("thumbs_down", props);
  if (chance(fu)) fs.trackEvent("follow_up_sent", props);
  await fs.flushEvents();
  return view;
}

const counts = { A: 0, B: 0 };
for (let i = 0; i < COUNT; i += 10) {
  const batch = await Promise.all(
    Array.from({ length: Math.min(10, COUNT - i) }, (_, j) => visitor(i + j))
  );
  batch.forEach((v) => counts[v]++);
}
console.log("Simulated visitors:", COUNT, counts);
process.exit(0);
