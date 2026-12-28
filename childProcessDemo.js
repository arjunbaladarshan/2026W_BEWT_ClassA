const child_process = require("child_process");

child_process.exec("python demo.py", (err, stdout, stderr) => {
  if (err) {
    console.log("Error = ", err);
  } else {
    console.log(stdout);
  }
});
