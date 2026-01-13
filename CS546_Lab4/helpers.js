//You can add and export any helper functions you want here. If you aren't using any, then you can just leave this file as is.
import {ObjectId} from 'mongodb';

export const checkIfAlpha = (string) => {
    for(let i = 0; i < string.length; i++){
        if(!( (string.charCodeAt(i) >= 65 && string.charCodeAt(i) <= 90) || (string.charCodeAt(i) >= 97 && string.charCodeAt(i) <= 122) || (string.charCodeAt(i) == 32)))
            return false;
    }
    return true;
}

export const checkIfAlphaOrNumber = (string) => {
    for(let i = 0; i < string.length; i++){
        if(!( (string.charCodeAt(i) >= 65 && string.charCodeAt(i) <= 90)
        || (string.charCodeAt(i) >= 97 && string.charCodeAt(i) <= 122)
        || (string.charCodeAt(i) >= 48 && string.charCodeAt(i) <= 57)
        || (string.charCodeAt(i) == 32)))
            return false;
    }
    return true;
}

export const checkArray = (arr, len) => {
    if(!Array.isArray(genres) || genres.length == 0)
        return 1;
    for(let i = 0; i < arr.length; i++){
        if(typeof arr[i] !== 'string')
            return 2;
    }
    return 0;
}

export const checkName = (name, key) => {
    const stringArr = name.split(" ");
    if(stringArr.length != 2) throw new Error(key + " must follow format: FirstName Space LastName");
    if(stringArr[0].length < 3) throw new Error(key + "'s first name must contain at least three letters");
    if(!checkIfAlpha(stringArr[0])) throw new Error(key + "'s first name must contain only letters");
    if(stringArr[1].length < 3) throw new Error(key + "s last name must contain at least three letters");
    if(!checkIfAlpha(stringArr[1])) throw new Error(key + "'s last name must contain only letters");
    return;
}

export const checkId = (id) => {
    if(!id) throw new Error("Id was not provided");
    if(typeof id !== 'string' || id.trim().length == 0) throw new Error("Id must be a non-empty string");
    id = id.trim();
    if(!ObjectId.isValid(id)) throw new Error("Provided id is not valid");
    return id;
}