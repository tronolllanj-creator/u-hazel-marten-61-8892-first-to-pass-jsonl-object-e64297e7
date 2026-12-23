const fs = require("fs");

const entries = fs.readdirSync("/input");
const inputName = entries[0];
const data = fs.readFileSync("/input/" + inputName);

const parts = [];
const lf = Buffer.from([10]);

let start = 0;
while (start < data.length) {
  const idx = data.indexOf(10, start);
  const end = idx === -1 ? data.length : idx;
  const line = data.subarray(start, end);

  let i = 0;
  while (i < line.length) {
    const b = line[i];
    if (b === 0x20 || b === 0x09 || b === 0x0D) {
      i++;
    } else {
      break;
    }
  }

  let keep = false;
  if (i < line.length && line[i] === 123) {
    try {
      const v = JSON.parse(line.toString("utf8"));
      keep = v !== null && typeof v === "object" && !Array.isArray(v);
    } catch (e) {}
  }

  if (keep) {
    parts.push(line, lf);
  }

  if (idx === -1) break;
  start = idx + 1;
}

const outName = inputName.slice(0, -2) + "out";
fs.writeFileSync("/output/" + outName, Buffer.concat(parts));
