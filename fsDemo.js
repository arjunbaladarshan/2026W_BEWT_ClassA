const fs = require("fs");

// async way of exists
// fs.exists("./arjunnew.txt", (ans) => {
//   console.log(ans);
// });

// // sync way of exists
// const ans = fs.existsSync("./arjun.txt");
// console.log(ans);

// fs.stat("./arjun.txt", (err, ans) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log(ans);
//   }
// });

// fs.readFile("./arjun.txt", (err, data) => {
//   if (err) {
//     console.log("Error = ", err);
//   } else {
//     console.log(data.toString());
//   }
// });

// const ans = fs.readFileSync("./arjun.txt");
// console.log(ans.toString());

// fs.writeFile("./arjun.txt", "this is new content for the file", (err, data) => {
//   if (err) {
//     console.log(err);
//   }
// });

// fs.renameSync("./arjun.txt", "demo.txt");

fs.unlinkSync("./demo.txt");
