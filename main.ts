import { readFileSync, readdirSync, writeFileSync } from "fs";
const name = readdirSync("/input")[0].slice(0, -2);
const inputText = readFileSync("/input/" + name + "in", "utf8");
writeFileSync("/output/" + name + "out", inputText.replace(/([^\n])([^\n])/gu, "$2$1"));
