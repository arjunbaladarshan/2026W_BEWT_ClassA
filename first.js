const path = require("path");

const p = "./abcd/xyz/abc.txt";

const ansDir = path.dirname(path.resolve(p));
const ansBase = path.basename(p);
const ansExt = path.extname(p);

console.log("Dir: ", ansDir);
console.log("Base: ", ansBase);
console.log("Ext: ", ansExt);
