console.log("file is running");
const arr=[];
const arr1=[1,2,3,4,5];
console.log(typeof(arr1))
console.log(arr1[0]);
console.log(arr1[1]);
console.log(arr1[2]);
console.log(arr1[3]);
console.log(arr1[4]);
console.log('arr1.length is ${arr1.length}');

arr1.push(6);
console.log(arr1)
console.log('arr1.length is ${arr1.length}');

arr1.pop();
console.log(arr1)
console.log('arr1.length is ${arr1.length}');

arr1.shift(6);
console.log(arr1)
console.log('arr1.length is ${arr1.length}');

arr1.unshift(6);
console.log(arr1)
console.log('arr1.length is ${arr1.length}');

let response=arr1.at(3)
console.log(response)
console.log(typeof(response))

let info=arr1.join("")
console.log(info)
console.log(typeof(info))

arr[0]=7;
console.log(arr1)
console.log('arr1.length is ${arr1.length}');

console.log(Array.isArray)

//for loop -array examples
let forArr1 = [];
for (let a = 1; a <= 5; a++) {
  forArr1.push(a);
}

let forArr2 = [];
for (let b = 2; b <= 10; b += 2) {
  forArr2.push(b);
}

let forArr3 = [];
for (let c = 1; c <= 9; c += 2) {
  forArr3.push(c);
}

let forArr4 = [];
for (let d = 1; d <= 5; d++) {
  forArr4.push(d * d);
}

let forArr5 = [];
for (let e = 5; e >= 1; e--) {
  forArr5.push(e);
}

let forArr6 = [];
for (let f = 1; f <= 10; f++) {
  forArr6.push(3 * f);
}

let forArr7 = [];
let text1 = "JS";
for (let g = 0; g < text1.length; g++) {
  forArr7.push(text1[g]);
}

//while-loop in array

let whileArr1 = [];
let h = 1;
while (h <= 5) {
  whileArr1.push(h);
  h++;
}

let whileArr2 = [];
let j = 2;
while (j <= 10) {
  whileArr2.push(j);
  j += 2;
}

let whileArr3 = [];
let k = 1;
while (k <= 9) {
  whileArr3.push(k);
  k += 2;
}

let whileArr4 = [];
let l = 1;
while (l <= 5) {
  whileArr4.push(l * l);
  l++;
}

let whileArr5 = [];
let m = 5;
while (m >= 1) {
  whileArr5.push(m);
  m--;
}

let whileArr6 = [];
let n = 1;
while (n <= 10) {
  whileArr6.push(4 * n);
  n++;
}

let whileArr7 = [];
let word1 = "CODE";
let p = 0;
while (p < word1.length) {
  whileArr7.push(word1[p]);
  p++;
}

//do-while loop in array

let doArr1 = [];
let q = 1;
do {
  doArr1.push(q);
  q++;
} while (q <= 5);

let doArr2 = [];
let r = 2;
do {
  doArr2.push(r);
  r += 2;
} while (r <= 10);

let doArr3 = [];
let s = 1;
do {
  doArr3.push(s);
  s += 2;
} while (s <= 9);

let doArr4 = [];
let t = 1;
do {
  doArr4.push(t * t);
  t++;
} while (t <= 5);

let doArr5 = [];
let u = 5;
do {
  doArr5.push(u);
  u--;
} while (u >= 1);

let doArr6 = [];
let v = 1;
do {
  doArr6.push(6 * v);
  v++;
} while (v <= 10);

let doArr7 = [];
let word2 = "JAVA";
let w = 0;
do {
  doArr7.push(word2[w]);
  w++;
} while (w < word2.length);

// array in functions

function createNumbersArray(limit) {
  let result = [];
  for (let a = 1; a <= limit; a++) {
    result.push(a);
  }
  return result;
}

createNumbersArray(5);

function createEvenArray(max) {
  let result = [];
  let b = 2;
  while (b <= max) {
    result.push(b);
    b += 2;
  }
  return result;
}

createEvenArray(10);

function createOddArray(max) {
  let result = [];
  let c = 1;
  do {
    result.push(c);
    c += 2;
  } while (c <= max);
  return result;
}

createOddArray(9);

function createSquaresArray(count) {
  let result = [];
  for (let d = 1; d <= count; d++) {
    result.push(d * d);
  }
  return result;
}

createSquaresArray(5);

function createCountdownArray(start) {
  let result = [];
  let e = start;
  while (e >= 1) {
    result.push(e);
    e--;
  }
  return result;
}

createCountdownArray(5);

function createTableArray(number) {
  let result = [];
  let f = 1;
  do {
    result.push(number * f);
    f++;
  } while (f <= 10);
  return result;
}

createTableArray(4);

function stringCharactersArray(word) {
  let result = [];
  for (let g = 0; g < word.length; g++) {
    result.push(word[g]);
  }
  return result;
}
stringCharactersArray("JAVA");