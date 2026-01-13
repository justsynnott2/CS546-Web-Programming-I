//You can add and export any helper functions you want here. If you aren't using any, then you can just leave this file as is.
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

export const calculateOverallRating = (reviews) => {
    let sum = 0;
    for(let i = 0; i < reviews.length; i++)
        sum += reviews[i].rating;
    return sum / reviews.length;
}

export const validateString = (str, field) => {
    if(typeof str === 'undefined') throw new Error(field + " needs to have a valid value");
    if(typeof str !== 'string' || str.trim().length == 0) throw new Error(field + " must be a non-empty string");
    return str.trim();
}

export const validateArray = (arr, field) => {
    if(typeof arr === 'undefined') throw new Error(field + " needs to have a valid value");
    if(!Array.isArray(arr) || arr.length == 0) throw new Error(field + " must be an array that contains at least one string");
    for(let i = 0; i < arr.length; i++){
        if(typeof arr[i] !== 'string') throw new Error("All elements of " + field + " must be valid strings");
        arr[i] = arr[i].trim();
    }
    return arr;
}

export const validateDateReleased = (dateReleased) => {
    const monthArr = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
    const dayArr = ["31", "28", "31", "30", "31", "30", "31", "31", "30", "31", "30", "31"];
    const dateArr = dateReleased.split("/");
    if(dateArr.length != 3) throw new Error("DateReleased must follow format MM/DD/YYYY");
    if(dateArr[0].length != 2) throw new Error("Month must have two characters");
    //Month
    if(!monthArr.includes(dateArr[0])) throw new Error("Month must be between 1-12");
    //Day
    if(dateArr[1].length != 2) throw new Error("Day must have two characters");
    if(dayArr[1].charCodeAt(0) < 48 || dayArr[1].charCodeAt(0) > 51) throw new Error("Day must be between 1-31");
    if(dayArr[1].charCodeAt(1) < 48 || dayArr[1].charCodeAt(1) > 57) throw new Error("Day must be between 1-31");
    if(dayArr[1] === "00") throw new Error("Day cannot be 00");
    if(parseInt(dayArr[monthArr.indexOf(dateArr[0])]) < parseInt(dateArr[1])) throw new Error("Day does not fall into the given month");
    //Year
    if(dateArr[2].length != 4) throw new Error("Year must be four characters");
    for(let i = 0; i < dateArr[2].length; i++){
        if(dateArr[2].charCodeAt(i) < 48 || dateArr[2].charCodeAt(i) > 57) throw new Error("Year must consist of only numbers")
    }
    //In range check
    if(parseInt(dateArr[2]) < 1900 || parseInt(dateArr[2]) > new Date().getFullYear() + 2) throw new Error("Year must be between 1900 and two years later than today's year");
    return dateReleased;
}

export const validateRuntime = (runtime) => {
    if(!(runtime.length == 7 || runtime.length == 8)) throw new Error("Runtime must be in the format #h #min")
    const runtimeArr = runtime.split(" ")
    if(runtimeArr.length != 2) throw new Error("Runtime must be in the format #h #min");
    if(runtimeArr[0].length != 2) throw new Error("Runtime must be in the format #h #min");
    if(!(runtimeArr[1].length == 4 || runtimeArr[1].length == 5)) throw new Error("Runtime must be in the format #h #min");
    if(runtimeArr[0].charCodeAt(0) < 48 || runtimeArr[0].charCodeAt(0) > 57) throw new Error("Hour must be a number from 0-9");
    if(runtimeArr[0][1] !== "h") throw new Error("Hour must be formatted #h");
    if(runtimeArr[1].length == 5){
        if(runtimeArr[1].charCodeAt(0) < 49 || runtimeArr[1].charCodeAt(0) > 53) throw new Error("Tens place of minutes must be a number between 1 and 5");
        if(runtimeArr[1].charCodeAt(1) < 49 || runtimeArr[1].charCodeAt(1) > 57) throw new Error("Ones place of minutes must be a number between 1 and 9");
        if(runtimeArr[1].slice(2) !== "min") throw new Error("Minute must be formatted #min");
    }
    if(runtimeArr[1].length == 4){
        if(runtimeArr[1].charCodeAt(0) < 49 || runtimeArr[1].charCodeAt(0) > 57) throw new Error("Ones place of minutes must be a number between 1 and 9");
        if(runtimeArr[1].slice(1) !== "min") throw new Error("Minute must be formatted #min");
    }
    if(runtimeArr[0] === "0h"){
        let min = runtimeArr[1].slice(0, runtimeArr[1].length-1);
        if(parseInt(min) < 31) throw new Error("Runtime must be at least 31 minutes");
    }
    return runtime;
}

export const validateRating = (rating) => {
    if(typeof rating !== 'number') throw new Error("rating must be a number");
    if(rating < 1 || rating > 5) throw new Error("rating must be between 1 and 5");
    if(rating.toString().length === 1 || rating.toString().length === 3) throw new Error("rating must either be an integer or float with one decimal point");
    return rating;
}