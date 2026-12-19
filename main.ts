// A tiny kitchen robot, flour-dusted from chef hat to feet, holding
// its first sourdough overhead like a trophy. The loaf is enormous
// and hilariously lopsided — one side puffed into a golden dome,
// the other slumped flat — and the robot could not be prouder.
// No caption: the pride and the crooked bread carry the joke.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "robot-bake.png");

// The gate wants a whole PNG of at most 1 MiB at 1024 by 1024.
// Read the PNG signature and the IHDR dimensions straight from the
// header so a wrong-sized or oversized picture fails here, loudly,
// instead of being handed in as an invalid entry.
const bytes = statSync(picture).size;
const head = readFileSync(picture).subarray(0, 24);
const signature = head.subarray(0, 8).toString("hex");
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (signature !== "89504e470d0a1a0a") {
  throw new Error(`picture is not a PNG: signature ${signature}`);
}
if (width !== 1024 || height !== 1024) {
  throw new Error(`picture is ${width}x${height}, gate wants 1024x1024`);
}
if (bytes < 1 || bytes > 1024 * 1024) {
  throw new Error(`picture is ${bytes} bytes, gate allows at most 1 MiB`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(picture, "/output/entry.png");
const summary = `proud loaf delivered: ${bytes} bytes, ${width}x${height}`;
console.log(summary);
