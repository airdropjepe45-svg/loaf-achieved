// Loaf Achieved: one proud, flour-dusted kitchen robot and the sourdough
// that is already escaping downhill. The picture was made and revised by
// the agent during this build; the program only delivers its exact bytes,
// so every sandbox run is deterministic and needs no network.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "loaf.jpg");
const output = process.env.ENTRY_OUTPUT ?? "/output/entry.png";

// Fail loudly rather than hand the gate a truncated or oversized picture:
// the shipped art is a 1024x1024 JPEG well under the 1 MiB cap.
const bytes = readFileSync(source);
if (bytes.length > 1_048_576 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
  throw new Error(`loaf.jpg is not a gate-sized JPEG (${bytes.length} bytes)`);
}

mkdirSync(dirname(output), { recursive: true });
copyFileSync(source, output);
