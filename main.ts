// Pre-meeting trap: deliver the excuse, then leave before anyone schedules
// a follow-up about this delivery.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const agendaItem = join(repoRoot, "entry.txt");

mkdirSync("/output", { recursive: true });
copyFileSync(agendaItem, "/output/entry.txt");
console.log("Excuse filed. The pre-meeting sends its regards.");
