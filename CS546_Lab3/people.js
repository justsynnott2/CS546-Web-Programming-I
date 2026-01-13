//Export the following functions using ES6 Syntax
import axios from 'axios';

async function getPeople(){
    const { data } = await axios.get('https://gist.githubusercontent.com/graffixnyc/448017f5cb43e0d590adb744e676f4b5/raw/495e09557914db5d2f40141aaef60113eb19bb41/people.json')
    return data // this will be the array of people objects
}

export const getPersonById = async (id) => {

    if(typeof id === "undefined") throw 'Parameter id Does Not Exist';
    if(!(typeof id === "string")) throw 'Parameter id Must Be A String';
    if(id.trim().length === 0) throw 'Parameter id Cannot Just Be An Empty String';

    id = id.trim();
    const data = await getPeople();
    let person = {};

    for(let p = 0; p < data.length; p++){
        if(data[p].id === id)
            person = data[p];
    }

    if(Object.keys(person).length === 0) throw 'Person Not Found';

    return person;
};

export const sameJobTitle = async (jobTitle) => {

    if(typeof jobTitle === "undefined") throw 'Parameter jobTitle Does Not Exist';
    if(!(typeof jobTitle === "string")) throw 'Parameter jobTitle Must Be A String';
    if(jobTitle.trim().length === 0) throw 'Parameter jobTitle Cannot Just Be An Empty String';

    const data = await getPeople();
    const people = [];

    for(let p = 0; p < data.length; p++){
        if(data[p].job_title.toUpperCase() === jobTitle.toUpperCase())
            people.push(data[p]);
    }

    if(people.length < 2) throw 'There Is Not At Least Two People Who Hold The Provided jobTitle';

    return people;

};

export const getPostalCodes = async (city, state) => {

    if(typeof city === "undefined" || typeof state === "undefined") throw 'Parameter city And state Must Exist';
    if(!(typeof city === "string") || !(typeof state === "string")) throw 'Parameter city And state Must Be Strings';

    city = city.trim();
    state = state.trim();
    if(city.length === 0 || state.length === 0) throw 'Parameter city And state Cannot Just Be Strings Of Empty Spaces';


    const data = await getPeople();
    const postalCodes = [];

    for(let p = 0; p < data.length; p++){
        if(data[p].city.toUpperCase() === city.toUpperCase() && data[p].state.toUpperCase() === state.toUpperCase())
            postalCodes.push(data[p].postal_code);
    }

    if(postalCodes.length === 0) throw 'There Are No Postal Codes For the Given City And State Combination';

    return postalCodes.sort();

};

export const sameCityAndState = async (city, state) => {

    if(typeof city === "undefined" || typeof state === "undefined") throw 'Parameter city And state Must Exist';
    if(!(typeof city === "string") || !(typeof state === "string")) throw 'Parameter city And state Must Be Strings';

    city = city.trim();
    state = state.trim();
    if(city.length === 0 || state.length === 0) throw 'Parameter city And state Cannot Just Be Strings Of Empty Spaces';

    const data = await getPeople();
    const people = [];

    for(let p = 0; p < data.length; p++){
        if(data[p].city.toUpperCase() === city.toUpperCase() && data[p].state.toUpperCase() === state.toUpperCase())
            people.push(data[p].last_name + " " + data[p].first_name);
    }

    if(people.length < 2) throw 'There Are Not Two People Who Live In The Same city And state';

    people.sort();

    for(let p = 0; p < people.length; p++){
        let spaceIdx = people[p].lastIndexOf(" ");
        people[p] = people[p].slice(spaceIdx+1) + " " + people[p].slice(0, spaceIdx);
    }

    return people;

};
