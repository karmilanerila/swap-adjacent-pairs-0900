const fs = require("fs"), n = fs.readdirSync("/input")[0].slice(0, -2);
fs.writeFileSync("/output/" + n + "out", fs.readFileSync("/input/" + n + "in", "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
