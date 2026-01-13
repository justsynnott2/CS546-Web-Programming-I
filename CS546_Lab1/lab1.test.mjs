import * as lab1 from './lab1.mjs';

//TODO: Write and call each function in lab1.js 5 times each, passing in different input

//Question 1
console.log(lab1.questionOne([5, 0, 3])); // returns and then outputs: [120, 1, 6]
console.log(lab1.questionOne([4, 2, 7])); // returns and then outputs: [24, 2, 5040]
console.log(lab1.questionOne([3, 8, 9])); // returns and then outputs: [6, 40320, 362880]
console.log(lab1.questionOne([4])); // returns and then outputs: [24]
console.log(lab1.questionOne([1, 2, 3, 4])); // returns and then outputs: [1, 2, 6, 24]

//Question 2
console.log(lab1.questionTwo([5, 3, 10])); // returns and then outputs: {5:true, 3: true, 10: false} 
console.log(lab1.questionTwo([2])); // returns and then outputs: {2: true}
console.log(lab1.questionTwo([5, 10, 9])); // returns and then outputs: {5: true, 10: false, 9: false}
console.log(lab1.questionTwo([2, 7, 9, 1013])); // returns and then outputs: {2: true, 7: true, 9: false, 1013: true}
console.log(lab1.questionTwo([])); // returns and then outputs: {}
console.log(lab1.questionTwo()); // returns and then outputs: {}

//Question 3
console.log(lab1.questionThree("Hello World  123!")); // returns and then outputs: {uppercase: 2, lowercase: 8, numbers: 3, spaces: 3, otherCharacters: 1}
console.log(lab1.questionThree("1234 ABcd ef!")); // returns and then outputs {uppercase: 2, lowercase: 4, numbers: 4, spaces: 2, otherCharacters: 1}
console.log(lab1.questionThree("")); // returns and then outputs {uppercase: 0, lowercase: 0, numbers: 0, spaces: 0, otherCharacters: 0}
console.log(lab1.questionThree("     ")); // returns and then outputs {uppercase: 0, lowercase: 0, numbers: 0, spaces: 5, otherCharacters: 0}
console.log(lab1.questionThree("AbCdEfGhIjKlMnOp1!2@3# ")); // returns and then outputs {uppercase: 8, lowercase: 8, numbers: 3, spaces: 1, otherCharacters: 3}

//Question 4
console.log(lab1.questionFour([3, "guitar", 1, "bass", -10])); //would return and then output [-10, 1, 3, "bass", "guitar"]
console.log(lab1.questionFour([0, "Patrick", 100, "Hill", -50])); //would return and then output [-50, 0, 100, "Hill", "Patrick"]
console.log(lab1.questionFour([123, "Web Programming", 500, "Programming"])); //would return and then output [123, 500, "Programming", "Web Programming"]
console.log(lab1.questionFour(["Aa", "aA", "aaa", "AAA", "AA", "aa"])); //would return and then output ['AA', 'AAA', 'Aa', 'aA', 'aa', 'aaa']
console.log(lab1.questionFour([100, 10, 1, "1", "10", "100"])); //would return and then output [1, 10, 100, '1', '10', '100']