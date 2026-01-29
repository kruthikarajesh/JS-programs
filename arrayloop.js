let arr5 = Array.from("HELLO");

let w1 = 0;

while (w1 < arr2.length) {
  console.log(arr2[w1]);
  w1++;
}


let d1 = 0;

do {
  console.log(arr3[d1]);
  d1++;
} while (d1 < arr3.length);


for (let value1 of arr4) {
  console.log(value1);
}


for (let index1 in arr5) {
  console.log(arr5[index1]);
}


let nums = [5, 10, 15];


let a2 = 0;
while (a2 < nums.length) {
  console.log(nums[a2]);
  a2++;
}


let a3 = 0;
do {
  console.log(nums[a3]);
  a3++;
} while (a3 < nums.length);


for (let a4 of nums) {
  console.log(a4);
}


for (let a5 in nums) {
  console.log(nums[a5]);
}