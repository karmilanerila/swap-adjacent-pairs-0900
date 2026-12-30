let f=require("fs"),n=f.readdirSync("/input")[0].slice(0,-2)
f.writeFileSync("/output/"+n+"out",f.readFileSync("/input/"+n+"in","utf8").replace(/([^\n])([^\n])/gu,"$2$1"))
