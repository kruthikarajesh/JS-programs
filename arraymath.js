let arr1 = [1, 2, 3, 4];

arr1.forEach(function(val) {
  console.log(val * 2);
});


let arr2 = [10, 20, 30];

let newArr = arr2.map(function(val) {
  return val + 5;
});

console.log(newArr);


let arr3 = [5, 12, 18, 3, 20];

let resultArr = arr3.filter(function(val) {
  return val >= 10;
});

console.log(resultArr);



let arr4 = [40, 5, 100, 20];

arr4.sort(function(a, b) {
  return a - b;
});

console.log(arr4);


let arr5 = [10, 50, 30];

arr5.sort(function(a, b) {
  return b - a;
});

console.log(arr5);


let arr6 = [10, 20, 30];

let total = arr6.reduce(function(sum, val) {
  return sum + val;
}, 0);

console.log(total);


let passed = students.filter(function(stu) {
  return stu.marks >= 50;
});

console.log(passed);
