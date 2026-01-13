/* Todo: Implment the functions below and then export them
      using ES6 syntax. 
      DO NOT CHANGE THE FUNCTION NAMES
*/

export let arrayStats = (array) => {

  //Error Checking
  if(typeof array === "undefined") throw 'Array Does Not Exist';
  if(!Array.isArray(array)) throw 'Array Must Be An Array';
  if(array.length == 0) throw 'Array Cannot Be Empty';

  const isNumber = (element) => typeof element === "number";
  if(!array.every(isNumber)) throw "All Array Elements Must Be Numbers";

  //Sort
  for(let i = 0; i < array.length-1; i++){
    let min = array[i];
    for(let j = i+1; j < array.length; j++){
      if(array[j] < min){
        min = array[j];
        let hold = array[i];
        array[i] = array[j];
        array[j] = hold;
      }
    }
  }

  //Mean Function
  let arrayMean = (array) => {
    let mean = 0;
    for(let i = 0; i < array.length; i++)
      mean += array[i];
    return mean / array.length;
  };

  //Median Function
  let arrayMedian = (array) => {
    let mIndex = Math.floor((array.length - 1) / 2);
    let median = array[mIndex];

    if(array.length % 2 == 0){
      median = (array[mIndex] + array[mIndex+1]) / 2;
    }

    return median;
  };

  //Mode Function
  let arrayMode = (array) => {
    let maxCount = 0;
    let mode = [];
    for(let i = 0; i < array.length-1; i++){
      let currCount = 0;
      for(let j = i+1; j < array.length; j++){
        if(array[i] == array[j])
          currCount++;
      }

      if(currCount > maxCount){
        mode = [array[i]];
        maxCount = currCount
      }
      else if(currCount != 0 && currCount == maxCount)
        mode.push(array[i]);

    }

    if(mode.length == 0)
      return 0;
    else if(mode.length == 1)
      return mode[0];
    else return mode;

  };

  //Sum Function
  let arraySum = (array) => {
    let sum = 0;
    for(let i = 0; i < array.length; i++)
      sum += array[i];
    return sum;
  };

  const stats = {
    mean: arrayMean(array),
    median: arrayMedian(array),
    mode: arrayMode(array),
    range: array[array.length-1] - array[0],
    minimum: array[0],
    maximum: array[array.length-1],
    count: array.length,
    sum: arraySum(array)
  };

  return stats;

};

export let mergeCommonElements = (...arrays) => {
  //this function takes in a variable number of arrays that's what the ...arrays signifies

  //Error Checking (3)
  if(arrays.length < 2) throw 'Must Provide At Least Two Arrays';
  if(!arrays.every(Array.isArray)) throw 'Every Element Must Be An Array';
  const notEmpty = (array) => array.length > 0;
  if(!arrays.every(notEmpty)) throw 'Every Array Must Contain At Least One Element';

  //Flatten Nested Arrays
  let flatten = (array) => {
    if(!Array.isArray(array[0]))
      return array;
    while(Array.isArray(array[0][0]))
      array[0] = array[0][0];
    return array[0];
  };

  //Search for Nested Arrays
  const copy = [];
  for(let i = 0; i < arrays.length; i++){
    let copyChild = [];
    for(let j = 0; j < arrays[i].length; j++){
      if(Array.isArray(arrays[i][j]))
        copyChild = copyChild.concat(flatten(arrays[i][j]));
      else copyChild.push(arrays[i][j]);
    }
    copy.push(copyChild);
  }

  //Error Checking (1)
  const isNumberOrString = (element) => typeof element === "number" || typeof element === "string";
  for(let i = 0; i < copy.length; i++){
    if(!copy[i].every(isNumberOrString)) throw 'Every Array Element Must Be Either A Number Or String';
  }
  
  //Sort
  for(let i = 0; i < copy.length; i++){
    const nums = [];
    const strings = [];
    for(let j = 0; j < copy[i].length; j++){
      if(typeof copy[i][j] === "number")
        nums.push(copy[i][j]);
      else strings.push(copy[i][j]);
    }
    nums.sort(function(x,y){return x-y});
    strings.sort();
    copy[i] = nums.concat(strings);
  }

  const commonElements = [];
  //Find Common Elements
  for(let first = 0; first < copy[0].length; first++){
    for(let rest = 1; rest < copy.length; rest++){
      if(!copy[rest].includes(copy[0][first]))
        break;
      if(rest === copy.length - 1){
        if(!commonElements.includes(copy[0][first]))
          commonElements.push(copy[0][first]);
      }
    }
  }

  return commonElements;

};

export let numberOfOccurrences = (...arrays) => {
  //this function takes in a variable number of arrays that's what the ...arrays signifies

  //Error Checking (2)
  if(arrays.length == 0) throw "Must Provide At Least One Array";
  if(!arrays.every(Array.isArray)) throw 'Every Element Must Be An Array';

  //Flatten Array for Easy Counting
  let flattened = arrays.flat();
  
  //Error Checking (3)
  const isNumberOrString = (element) => typeof element === "number" || typeof element === "string";
  if(!flattened.every(isNumberOrString)) throw 'Every Array Element Must Either Be A Number Or String';

  for(let i = 0; i < flattened.length; i++){
    if(typeof flattened[i] === "string"){
      for(let j = 0; j < flattened[i].length; j++){
        if( !( (flattened[i].charCodeAt(j) >= 65 && flattened[i].charCodeAt(j) <= 90)
            || (flattened[i].charCodeAt(j) >= 97 && flattened[i].charCodeAt(j) <= 122) ) )
            throw "Every String Element Must Only Consist Of Letters";
      }
    }
  }

  const notEmpty = (array) => array.length > 0;
  if(!arrays.every(notEmpty)) throw 'Every Array Must Contain At Least One Element that Is Either A Number Or String Of Letters';


  //Sort
  const nums = [];
  const strings = [];
  for(let i = 0; i < flattened.length; i++){
    if(typeof flattened[i] === "number")
      nums.push(flattened[i]);
    else strings.push(flattened[i]);
  }
  nums.sort(function(x,y){return x-y});
  strings.sort();
  flattened = nums.concat(strings);

  //Create Key/Value Pairs
  const elementCount = new Map();
  for(let i = 0; i < flattened.length; i++){
    if(!elementCount.has(flattened[i].toString()))
      elementCount.set(flattened[i].toString(), 1);
    else{
      elementCount.set(flattened[i].toString(), elementCount.get(flattened[i].toString()) + 1);
    }
  }

  return Object.fromEntries(elementCount);

};
