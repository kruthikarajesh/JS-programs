console.log("file is running");
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    break;
  }
  console.log(i);
}

//stop loop when target is reached
for (let count = 1; count <= 10; count++) {
  if (count === 7) {
    break;
  }
  console.log(count);
}

//exit loop on first match
let names = ["Ram", "Sita", "krishna", "radhe"];

for (let name of names) {
  if (name === "Sita") {
    console.log("Found Sita");
    break;
  }
}

//break when condition is becomes false
let speed = [40, 50, 120, 60];

for (let s of speed) {
  if (s > 100) {
    console.log("Overspeed detected");
    break;
  }
}

//stop checking marks once failed
let marks = [80, 75, 30, 90];

for (let m of marks) {
  if (m < 35) {
    console.log("Student failed");
    break;
  }
}

//stop checking condition is met
let age = [12, 15, 18, 20];

for (let a of age) {
  if (a >= 18) {
    console.log("Eligible");
    break;
  }
}

//break in switch statement
let color = "blue";

switch (color) {
  case "red":
    console.log("Red color");
    break;
  case "blue":
    console.log("Blue color");
    break;
}