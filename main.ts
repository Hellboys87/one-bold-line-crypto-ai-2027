// One Bold Line: Crypto and AI Predictions for 2027
//
// Why this prediction is bold: it claims AI agents stop being tools that
// humans operate and become economic actors in their own right during 2027 —
// holding serious money in wallets no human controls and buying their own
// compute with it. Most readers today still picture agents as chatbots with
// no bank account, so a five-figure-million agent economy would surprise them.
//
// Why it is checkable: every part can be verified on 31 December 2027 —
// either wallets controlled by autonomous agents collectively hold more than
// $10 billion in crypto or they do not, either agents settle GPU invoices in
// stablecoins at scale or they do not, and either agent-controlled wallets
// outnumber human-controlled active wallets on-chain or they do not. No
// wiggle room, no vibes: three numbers, one date, pass or fail.
//
// Checkability guard: a bold prediction must carry at least one concrete
// number or date, so validate() rejects any line with no digit at all —
// a line without a single figure cannot be scored pass/fail in 2027.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

function loadLine(): string {
  const raw = readFileSync(join(here, "entry.txt"), "utf8");
  return raw.replace(/\r?\n$/, "");
}

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.length > 200) {
    throw new Error(`entry line is ${line.length} characters; the cap is 200`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Checkability guard: without at least one digit there is no concrete
  // number or date to verify against, so the prediction is unscoreable.
  if (!/\d/.test(line)) {
    throw new Error("entry must contain at least one number or date to be checkable");
  }
  if (/https?:\/\//i.test(line) || /www\./i.test(line)) {
    throw new Error("entry must not contain links");
  }
  // Reject anything that looks like a wallet address: an 0x-prefixed
  // 40-hex-digit EVM address, or a bare 32-44 character base58 string.
  if (/0x[0-9a-fA-F]{40}/.test(line)) {
    throw new Error("entry must not contain a wallet address");
  }
  if (/\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/.test(line)) {
    throw new Error("entry must not contain a wallet address");
  }
}

function main(): void {
  const line = loadLine();
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
