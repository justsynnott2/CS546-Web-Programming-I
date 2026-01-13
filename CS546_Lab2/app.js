/* TODO: Import the functions from your three modules here and write two test cases for each function.. You should have a total of 18 test cases. 
do not forget that you need to create the package.json and add the start command to run app.js as the starting script and the type module property*/
import * as arrayUtils from './arrayUtils.js';
import * as stringUtils from './stringUtils.js';
import * as objectUtils from './objectUtils.js';

//arrayStats
try{
    const one = arrayUtils.arrayStats([9,15,25.5, -5, 5, 7, 10, 5, 11, 30, 4,1,-20]);
    console.log("arrayStats passed successfully");
}
catch(e){
    console.error("arrayStats failed testcase");
}
try{
    const two = arrayUtils.arrayStats(["guitar", 1, 3, "apple"]);
    console.log("arrayStats did not error");
}
catch(e){
    console.error("arrayStats failed successfully");
}

//mergeCommonElements
try{
    const one = arrayUtils.mergeCommonElements([3, 4, 1, -2, -4], [3, 45, 1, 24, -4], [112, "-4", 0, 1, 3,]);
    console.log("mergeCommonElements passed successfully");
}
catch(e){
    console.error("mergeCommonElements failed testcase");
}
try{
    two = arrayUtils.mergeCommonElements([1, 2, 3], "string", [4, 5, 6]);
    console.log("mergeCommonElements did not error");
}
catch(e){
    console.error("mergeCommonElements failed successfully");
}

//numberOfOccurrences
try{
    const one = arrayUtils.numberOfOccurrences([1, 2, 3], [4,5,6,1], [2,5,6,3]);
    console.log("numberOfOccurrences passed successfully");
}
catch(e){
    console.error("numberOfOccurrences failed testcase");
}
try{
    const two = arrayUtils.numberOfOccurrences(["key", "value"], "not an array", ["key", "value"]);
    console.log("numberOfOccurrences did not error");
}
catch(e){
    console.error("numberOfOccurrences failed successfully");
}

//camelCase
try{
    const one = stringUtils.camelCase('my function rocks');
    console.log("camelCase passed successfully");
}
catch(e){
    console.error("camelCase failed testcase");
}
try{
    const two = stringUtils.camelCase(["Hello", "World"]);
    console.log("camelCase did not error");
}
catch(e){
    console.error("camelCase failed successfully");
}

//replaceCharsAtIndexes
try{
    const one = stringUtils.replaceCharsAtIndexes("mississippi", [1, 4, 7]);
    console.log("replaceCharsAtIndexes passed successfully");
}
catch(e){
    console.error("replaceCharsAtIndexes failed testcase");
}
try{
    const two = stringUtils.replaceCharsAtIndexes("string", [0, 6]);
    console.log("replaceCharsAtIndexes did not error");
}
catch(e){
    console.error("replaceCharsAtIndexes failed successfully");
}

//compressString
try{
    const one = stringUtils.compressString("aaabbccc");
    console.log("compressString passed successfully");
}
catch(e){
    console.error("compressString failed testcase");
}
try{
    const two = stringUtils.compressString("    ");
    console.log("compressString did not error");
}
catch(e){
    console.error("compressString failed successfully");
}

//deepEquailty
try{
    const first = {a: 2, b: 3};
    const second = {a: 2, b: 4};
    const one = objectUtils.deepEquality(first, second);
    console.log("deepEquailty passed successfully");
}
catch(e){
    console.error("deepEquailty failed testcase");
}
try{
    const two = objectUtils.deepEquality("foo", "bar");
    console.log("deepEquailty did not error");
}
catch(e){
    console.error("deepEquailty failed successfully");
}

//commonKeysValues
try{
    const first = {name: {first: "Patrick", last: "Hill"}, age: 46};
    const second = {school: "Stevens", name: {first: "Patrick", last: "Hill"}};
    const one = objectUtils.commonKeysValues(first, second);
    console.log("commonKeysValues passed successfully");
}
catch(e){
    console.error("commonKeysValues failed testcase");
}
try{
    const two = objectUtils.commonKeysValues("foo", "bar");
    console.log("commonKeysValues did not error");
}
catch(e){
    console.error("commonKeysValues failed successfully");
}

//calculateObject
try{
    const one = objectUtils.calculateObject({ a: 3, b: 7, c: 5 }, n => n * 2);
    console.log("calculateObject passed successfully");
}
catch(e){
    console.error("calculateObject failed testcase");
}
try{
    const two = objectUtils.calculateObject("foo", "bar");
    console.log("calculateObject did not error");
}
catch(e){
    console.error("calculateObject failed successfully");
}