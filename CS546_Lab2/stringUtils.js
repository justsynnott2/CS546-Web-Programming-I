/* Todo: Implment the functions below and then export them
      using ES6 syntax. 
      DO NOT CHANGE THE FUNCTION NAMES
*/

export let camelCase = (str) => {

      //Error Checking
      if(typeof str === "undefined") throw 'String Does Not Exist';
      if(!(typeof str === "string")) throw "Input Must Be A String";
      if(str.length == 0) throw 'Length of String Must Be Greater Than 0';

      //Split String into Array
      const strArray = str.split(" ");
      let cC = "";
      
      //Set All Strings to Lower Case, Capitlize the First Letter, and Concanate them Together
      for(let i = 0; i < strArray.length; i++){
            strArray[i] = strArray[i].toLowerCase();
            if(i != 0) strArray[i] = strArray[i].charAt(0).toUpperCase() + strArray[i].slice(1);
            cC += strArray[i];
      }
      return cC;
};

export let replaceCharsAtIndexes = (str, idxArr) => {

      //Error Checking
      if(typeof str === "undefined") throw 'str Does Not Exist';
      if(!(typeof str === "string")) throw 'str Must A String';
      if(str.length == 0) throw 'str Must Have Length Greater Than 0';
      if(str.trim().length == 0) throw 'str Cannot Consist of Just Empty Spaces';

      if(!Array.isArray(idxArr)) throw 'idxArr Must Be An Array';
      for(let i = 0; i < idxArr.length; i++){
            if(!(typeof idxArr[i] === "number" && idxArr[i] > 0 && idxArr[i] <= str.length - 2))
                  throw 'Every Element In idxArr Must Be A Number Index Greater Than 0 And Less than The Strings Length Minus 2';
      }

      for(let i = 0; i < idxArr.length; i++){
            let left = str[idxArr[i] - 1];
            let right = str[idxArr[i] + 1];
            let char = str[idxArr[i]];
            let count = 0;
            for(let j = idxArr[i] + 1; j < str.length; j++){
                  if(str[j] == char && count % 2 == 0){
                        str = str.slice(0, j) + left + str.slice(j+1);
                        count++;
                  }
                  else if(str[j] == char && count % 2 == 1){
                        str = str.slice(0, j) + right + str.slice(j+1);
                        count++;
                  }
            }
      }

      return str;

};

export let compressString = (str) => {

      //Error Checking
      if(typeof str === "undefined") throw "String Must Exist";
      if(!(typeof str === "string") || str.trim().length == 0) throw "Input Must Be a Non-Empty String That Isnt Just Spaces";

      let compressed = "";
      for(let i = 0; i < str.length; i++){
            compressed += str[i];
            let count = 0;
            for(let j = i; j < str.length; j++){
                  if(str[i] === str[j])
                        count++;
                  else
                        break;
            }
            if(count > 1){
                  compressed += count;
                  i += count - 1;
            }
      }

      return compressed;

};
