console.log("file is running");
//print numbers
for (let i = 1; i <= 3; i++) {
  console.log(i);
}

//print a word 3times
for (let i = 1; i <= 3; i++) {
  console.log("Hello");
}let sum = 0;

//add numbers
for (let i = 1; i <= 5; i++) {
  sum = sum + i;
}
console.log(sum);

//print even numbers
for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}

//same name inside &outside
let x = 5;

for (let x = 1; x <= 3; x++) {
  console.log(x);
}

console.log(x);

//let inside if block
for (let i = 1; i <= 4; i++) {
  if (i > 2) {
    let msg = "Big number";
    console.log(i, msg);
  }
}

//loop through array
let colors = ["Red", "Blue", "Green"];

for (let i = 0; i < colors.length; i++) {
  console.log(colors[i]);
}