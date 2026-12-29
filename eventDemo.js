const events = require("events");

class MyClass extends events {
  startTicks() {
    setInterval(() => {
      this.emit("tick");
    }, 1000);
  }
}

const obj = new MyClass();

obj.startTicks();

obj.on("tick", () => {
  console.log("Second thai evu emit thayu");
});
