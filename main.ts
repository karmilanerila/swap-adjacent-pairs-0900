const fs = require("fs"), name = fs.readdirSync("/input")[0].slice(0, -2);
fs.writeFileSync("/output/" + name + "out", fs.readFileSync("/input/" + name + "in", "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
