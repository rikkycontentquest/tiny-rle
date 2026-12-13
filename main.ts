/**
 * tiny-rle: run-length encoding for the make.fun bounty
 * u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.
 *
 * Reads the first *.in file from /input. Line 1 is a count N; each of the
 * next N lines is compressed by collapsing every run of repeated characters
 * into "<count><char>". Results are written as N lines to the output
 * directory (/output, override with MAKEFUN_OUTPUT_DIR), preserving the
 * input file name with the .out extension.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const INPUT_DIR = "/input";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

/** Collapse each run of repeated characters into "<runLength><char>". */
const encodeLine = (line: string): string =>
  line.replace(/(.)\1*/g, (run) => run.length + run[0]);

const inputFile = readdirSync(INPUT_DIR)[0];
const lines = readFileSync(join(INPUT_DIR, inputFile), "utf8").split("\n");
const count = Number(lines[0]);

const encoded: string[] = [];
for (let i = 1; i <= count; i++) {
  encoded.push(encodeLine(lines[i]));
}

writeFileSync(
  join(OUTPUT_DIR, inputFile.replace(".in", ".out")),
  encoded.join("\n") + "\n",
);
