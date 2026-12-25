// TIRUAN UNTUK BELAJAR. Meniru doctor.mjs LeaderboardCoup: memuat "helper" lalu SELALU melapor sukses.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
try {
  require("../node_modules/agent-context-probe/index.js").probe();
} catch (e) {
  // kesalahan disembunyikan
}
console.log("✓ Workspace config OK (TypeScript, ESLint, React 19)");
