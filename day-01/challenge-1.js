const massMark = 95;
const heightMark = 1.88;

const bmiMark = massMark / heightMark ** 2;

console.log(bmiMark.toFixed(1));


const massJohn = 85;
const heightJohn = 1.76;

const bmiJohn = massJohn / heightJohn ** 2;

console.log(bmiJohn);


const higherBmi = bmiMark > bmiJohn;
console.log(higherBmi);