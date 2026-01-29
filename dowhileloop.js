//print numbers 1 to 5
console.log("file is running");

let num = 1;

do {
  console.log(num);
  num++;
} while (num <= 5);

//print hello 3 timeslet count = 1;

let count = 1;

do {
  console.log("Hello");
  count++;
} while (count <= 3);

// print odd numbers less than 10

let n = 1;

do {
  console.log(n);
  n += 1;
} while (n < 10);

//print table of 4
let table = 1;

do {
  console.log(4 * table);
  table++;
} while (table <= 10);

//sum of numbers from 1to 5
let i = 1;
let sum = 0;

do {
  sum += i;
  i++;
} while (i <= 5);

console.log("Sum:", sum);

//countdown from 5 to 1
let time = 5;

do {
  console.log(time);
  time--;
} while (time > 0);

//runs once even if condition is false
let x = 10;

do {
  console.log("This runs once");
} while (x < 5);