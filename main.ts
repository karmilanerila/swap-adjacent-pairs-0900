import { readFileSync, writeFileSync, readdirSync } from "fs";
const name = readdirSync("/input")[0].slice(0, -2);
const text = readFileSync("/input/" + name + "in", "utf8");
writeFileSync("/output/" + name + "out", text.replace(/([^\n])([^\n])/gu, "$2$1"));
