// Boost X entry program (Node 22+, standard library only).
// The entry itself is the quote posts listed in POSTS.json; this program
// prints them with the play code and writes out/posts.json, unchanged.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "out");

const entry = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8")) as {
  posts: string[];
  playCode: string;
  xHandle?: string;
};

const result = {
  posts: entry.posts,
  playCode: entry.playCode,
  xHandle: entry.xHandle ?? null,
};

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "posts.json"), JSON.stringify(result, null, 2) + "\n");
console.log(JSON.stringify(result));
