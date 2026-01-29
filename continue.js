console.log("file is running");
//Skip one number
for (let i = 1; i <= 5; i++) {
  if (i === 2) continue;
  console.log(i);
}

//skip even numbers
for (let i = 1; i <= 6; i++) {
  if (i % 2 === 0) continue;
  console.log(i);
}

//skip a word
let names = ["Tom", "Jerry", "Spike"];

for (let n of names) {
  if (n === "Jerry") continue;
  console.log(n);
}

//continue in while loop
let i = 0;

while (i < 5) {
  i++;
  if (i === 3) continue;
  console.log(i);
}

//skip failed marks
let marks = [60, 25, 80];

for (let m of marks) {
  if (m < 35) continue;
  console.log(m);
}

// skip negative numbers
let nums = [5, -1, 7];

for (let n of nums) {
  if (n < 0) continue;
  console.log(n);
}

//skip a color
let colors = ["red", "blue", "green"];

for (let c of colors) {
  if (c === "blue") continue;
  console.log(c);
}