/* Todo: Implment the functions below and then export them
      using ES6 syntax. 
      DO NOT CHANGE THE FUNCTION NAMES
*/

export let deepEquality = (obj1, obj2) => {

      //Error Checking
      if(typeof obj1 === "undefined" || typeof obj2 === "undefined") throw "One Or Both Of The Objects Do Not Exist";
      if( (!(typeof obj1 === "object") || Array.isArray(obj1)) || (!(typeof obj2 === "object") || Array.isArray(obj2)))
            throw "One or Both Of The Objects Are Not Objects";

      //Check Keys
      const keys1 = Object.keys(obj1);
      const keys2 = Object.keys(obj2);

      if(keys1.length != keys2.length)
            return false;

      for(let i = 0; i < keys1.length; i++){
            if(!keys2.includes(keys1[i]))
                  return false;
      
            //Check Key's Value
            const value1 = obj1[keys1[i]];
            const value2 = obj2[keys1[i]];

            if(typeof value1 === "object" && typeof value2 === "object"){
                  if(!deepEquality(value1, value2))
                        return false;
            }
            else if(value1 !== value2)
                  return false;
      }

      return true;

};

export let commonKeysValues = (obj1, obj2) => {

      //Error Checking
      if(typeof obj1 === "undefined" || typeof obj2 === "undefined") throw "One Or Both Of The Objects Do Not Exist";
      if( (!(typeof obj1 === "object") || Array.isArray(obj1)) || (!(typeof obj2 === "object") || Array.isArray(obj2)))
            throw "One or Both Of The Objects Are Not Objects";

      const common = {};

      //Get Keys and Check for Matches
      let findCommon = (obj1, obj2, common) => {
            
            const keys1 = Object.keys(obj1);
            const keys2 = Object.keys(obj2);

            for(let i = 0; i < keys1.length; i++){
                  if(keys2.includes(keys1[i])){
                        const value1 = obj1[keys1[i]];
                        const value2 = obj2[keys1[i]];

                        if(typeof value1 === "object" && typeof value2 === "object"){
                              common[keys1[i]] = {};
                              findCommon(value1, value2, common[keys1[i]]);
                              if(Object.keys(common[keys1[i]]).length == 0)
                                    delete common[keys1[i]];
                              else{
                                    const innerKeys = Object.keys(common[keys1[i]]);
                                    for(let j = 0; j < innerKeys.length; j++)
                                          common[innerKeys[j]] = common[keys1[i]][innerKeys[j]];
                              }
                        }
                        else if(value1 === value2)
                              common[keys1[i]] = value1;
                  }
            }
      }

      findCommon(obj1, obj2, common);
      return common;

};

export let calculateObject = (object, func) => {

      //Error Checking
      if(typeof object !== "object" || Array.isArray(object)) throw "object Is Not Of Type Object";
      if(typeof func !== "function") throw "func Is Not Of Type Function";
      const isNumber = (element) => typeof element === "number";
      if(!Object.values(object).every(isNumber)) throw "Every Element Of object Must Be A Number";

      const results = {};
      const keys = Object.keys(object);
      for(let i = 0; i < keys.length; i++){
            results[keys[i]] = Number(Math.sqrt(func(object[keys[i]])).toFixed(2));
      }

      return results;

};
