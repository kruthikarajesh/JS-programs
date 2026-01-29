console.log("file is running");
let i = 2;

while (i <= 10) {
  console.log(i);
  i += 2;
}

//sum of numbers
let num = 1;
let sum = 0;

while (num <= 5) {
  sum += num;
  num++;
}

console.log("Sum:", sum);

//loop through an array
let fruits = ["Apple", "Banana", "Mango"];
let num1 = 0;

while (num1 < fruits.length) {
  console.log(fruits[num1]);
  num1++;
}

//stop when condition is met
let count = 3;

while (true) {
  console.log(count);
  if (count === 3) {
    break;
  }
  count++;
}

//password retry(stop on success)
let success = false;
let tries = 0;

while (!success && tries < 3) {
  console.log("Trying password...");
  tries++;
  success = true; 
}

//print first 5 multiples of 4
let count1 = 1;

while (count1 <= 5) {
  console.log(4 * count1);
  count1++;
}

//find factorial
let num2 = 5;
let fact = 1;

while (num2 > 0) {
  fact = fact * num2;
  num2--;
}
console.log(fact);