export const questionOne = (arr) => {
  // Implement question 1 her
  for(let i = 0; i < arr.length; i++){
    if(arr[i] == 0){
      arr[i] = 1;
      continue;
    }
    for(let j = arr[i]-1; j >= 1; j--){
      arr[i] = arr[i] * j;
    }
  }
  return arr;
};

export const questionTwo = (arr) => {
  // Implement question 2 here

  let primes = {};
  let isPrime = (num) => {

    if(num == 1)
      return false;

    for(let i = 2; i < num-1; i++){
      if(num % i == 0)
        return false;
    }
    return true;
  };

  if(arr == null || arr.length == 0)
    return primes;

  for(let i = 0; i < arr.length; i++)
    arr[i] = [arr[i], isPrime(arr[i])];

  return Object.fromEntries(arr);
};

export const questionThree = (str) => {
  // Implement question 3 here
  const strCount = {uppercase: 0, lowercase: 0, numbers: 0, spaces: 0, otherCharacters: 0};
  for(let i = 0; i < str.length; i++){
    if(str.charCodeAt(i) >= 65 && str.charCodeAt(i) <= 90)
      strCount.uppercase++;
    else if(str.charCodeAt(i) >= 97 && str.charCodeAt(i) <= 122)
      strCount.lowercase++;
    else if(str.charCodeAt(i) >= 48 && str.charCodeAt(i) <= 57)
      strCount.numbers++;
    else if(str.charCodeAt(i) == 32)
      strCount.spaces++;
    else strCount.otherCharacters++;
  }
  //UPPER: 65-90
  //LOWER: 97-122
  //NUMBER: 48-57
  //SPACE: 32
  //OTHER: ELSE
  return strCount;
};

export const questionFour = (arr) => {
  // Implement question 4 here
  const numArr = [];
  const stringArr = [];
  
  for(let i = 0; i < arr.length; i++){
    if(typeof arr[i] === 'number')
      numArr.push(arr[i]);
    else if(typeof arr[i] === 'string')
      stringArr.push(arr[i]);
  }

  numArr.sort();
  stringArr.sort();

  const newArr = numArr.concat(stringArr);
  return newArr;
};

//DO NOT FORGET TO UPDATE THE INFORMATION BELOW OR IT WILL BE -2 POINTS PER FIELD THAT IS MISSING.
export const studentInfo = {
  firstName: 'Justin',
  lastName: 'Synnott',
  studentId: '20014172'
};
