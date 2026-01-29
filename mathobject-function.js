console.log("file is running");
//math object+whileloop
// square root usin while
let m1 = 1;

while (m1 <= 5) {
  console.log("Sqrt:", Math.sqrt(m1));
  m1++;
}

//power using Math.pow
let m2 = 1;

while (m2 <= 4) {
  console.log("2 power", m2, "=", Math.pow(2, m2));
  m2++;
}

//Random Numbers
let m3 = 1;

while (m3 <= 5) {
  console.log(Math.floor(Math.random() * 50));
  m3++;
}

//Rounding values
let m4 = 1.3;

while (m4 <= 4.3) {
  console.log(
    Math.round(m4),
    Math.floor(m4),
    Math.ceil(m4)
  );
  m4++;
}

//Find max using Math.max
let nums1 = [12, 45, 78, 23];
let idx1 = 0;
let max1 = nums1[0];

while (idx1 < nums1.length) {
  max1 = Math.max(max1, nums1[idx1]);
  idx1++;
}

console.log("Max =", max1);

//object+Math(percentage)
let scores1 = {
  tamil: 75,
  english: 80,
  maths: 90
};

let vals1 = Object.values(scores1);
let s1 = 0;
let sum1 = 0;

while (s1 < vals1.length) {
  sum1 += vals1[s1];
  s1++;
}

let percent1 = Math.round((sum1 / 300) * 100);
console.log("Percentage =", percent1 + "%");

//Object+function+while
let cart1 = {
  item1: 200,
  item2: 150,
  item3: 100
};

function calculateTotal(obj) {
  let arr1 = Object.values(obj);
  let c1 = 0;
  let total2 = 0;

  while (c1 < arr1.length) {
    total2 += arr1[c1];
    c1++;
  }
  return total2;
}

console.log("Bill =", calculateTotal(cart1));