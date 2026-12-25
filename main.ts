import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + inputName, "utf8");
const lines = text.split("\n");
if (lines[lines.length - 1] === "") {
  lines.pop();
}
const reversedLines = lines.map((line) => [...line].reverse().join(""));
const answer = reversedLines.length === 0 ? "" : reversedLines.join("\n") + "\n";
writeFileSync(outputDirectory + "/" + inputName.replace(/\.in$/, ".out"), answer);
