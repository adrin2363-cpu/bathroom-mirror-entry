const LINE = "Morning, gorgeous — friendly reminder that the blue toothbrush is mine, and it would like to keep our relationship exclusive.";
const fs = require("fs");
const path = require("path");
const BYTES = Buffer.from(LINE, "utf8");

function writeTo(directory) {
  const target = path.join(directory, "entry.txt");
  try {
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(target, BYTES);
    return true;
  } catch (_) {
    try {
      if (fs.readFileSync(target).equals(BYTES)) return true;
    } catch (_) {
      // The requested file is unavailable or contains different bytes.
    }
    console.error(`Unable to write ${target}`);
    return false;
  }
}

const repoOutput = path.join(__dirname, "output");
const graderOutput = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const repoOk = writeTo(repoOutput);
const graderOk = writeTo(graderOutput);
console.log(Array.from(LINE).length);
if (!repoOk || !graderOk) process.exitCode = 1;
