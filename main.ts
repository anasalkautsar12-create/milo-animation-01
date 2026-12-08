import { mkdirSync, writeFileSync } from "node:fs";

// Scene-Locked: The Milo Animation Formula.
// Writes the formula to /output/entry.txt: 993 ASCII characters,
// inside the gate's 1-1000 character window. Deterministic: the same
// constant text on every run, no randomness, no clock, no model calls.
const ENTRY = `MILO THE ORANGE CAT AND THE RAIN LANTERN -- SCENE-LOCKED FORMULA
LOCK (paste into every scene, unchanged): Milo, small orange tabby, white chest/paws, green eyes, red scarf; head:body 1:1.2; Pixar-style 3D render, teal-orange grade.
SOUND LOCK: rain loop -18dB + lantern hum 60Hz; music: solo piano, 72 BPM, D minor, same motif every scene; no dialogue, soft purrs only.
WORKFLOW: 1) Midjourney v6.1 --ar 16:9 --seed 7: lock frame. 2) Runway Gen-4, 24fps, 5s, camera locked, motion 3/10, seed 7. 3) Topaz Video AI: 2x upscale, denoise 20. 4) DaVinci: teal-orange LUT, grain 12. 5) Check frames vs LOCK; if a shot drifts, regenerate, seed 7.
SCENES: S1 Rainy street: Milo under an awning, wide shot, slow dolly-in. S2 Follows the glow: low angle, glow ahead, piano motif swells. S3 Finds the lantern: close-up, Milo's paw touches the lantern, hum rises. S4 Lantern's glow: warm light floods the street, rain softens, crane-up, motif resolves.
RULE: never change LOCK, seed, grade, or sound bed.`;

// The gate accepts 1-1000 characters: refuse to write anything outside it.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
