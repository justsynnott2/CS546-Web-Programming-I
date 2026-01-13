//Export the following functions using ES6 Syntax
import axios from 'axios';

async function getPeople(){
    const { data } = await axios.get('https://gist.githubusercontent.com/graffixnyc/448017f5cb43e0d590adb744e676f4b5/raw/495e09557914db5d2f40141aaef60113eb19bb41/people.json')
    return data // this will be the array of people objects
}

async function getCompanies(){
    const { data } = await axios.get('https://gist.githubusercontent.com/graffixnyc/90b56a2abf10cfd88b2310b4a0ae3381/raw/f43962e103672e15f8ec2d5e19106e9d134e33c6/companies.json')
    return data // this will be the array of company objects
}

export const listEmployees = async (companyName) => {

    if(typeof companyName === "undefined") throw 'Parameter companyName Must Exist';
    if(!(typeof companyName === "string")) throw 'Parameter companyName Must Be A String';

    companyName = companyName.trim();
    if(companyName.length == 0) throw 'companyData Cannot Just Be A String of Empty Spaces';

    const companyData = await getCompanies();
    const peopleData = await getPeople();
    let company = {};
    const employees = [];

    //Loop through companies to find companyName
    for(let c = 0; c < companyData.length; c++){
        if(companyData[c].name.toUpperCase() === companyName.toUpperCase()){
            company = companyData[c];
            break;
        }
    }

    if(Object.keys(company).length == 0) throw 'No Company Found Named ' + companyName;

    //Loop through people adding employees to array
    for(let p = 0; p < peopleData.length; p++){
        if(company.id === peopleData[p].company_id)
            employees.push(peopleData[p].last_name + " " + peopleData[p].first_name);
    }

    employees.sort();

    //Switch each element from Last, First to First, Last (Name)
    for(let e = 0; e < employees.length; e++){
        let spaceIdx = employees[e].lastIndexOf(" ");
        employees[e] = employees[e].slice(spaceIdx+1) + " " + employees[e].slice(0, spaceIdx);
    }

    company.employees = employees;
    return company;

};

export const sameIndustry = async (industry) => {

    if(typeof industry === "undefined") throw 'Parameter industry Does Not Exist';
    if(!(typeof industry === "string")) throw 'Parameter industry Must Be A String';

    industry = industry.trim();
    if(industry.length == 0) throw 'Paramter industry Cannot Just Be A String of Empty Spaces';

    const companyData = await getCompanies();
    const companies = [];

    for(let c = 0; c < companyData.length; c++){
        if(companyData[c].industry.toUpperCase() === industry.toUpperCase())
            companies.push(companyData[c]);
    }

    if(companies.length == 0) throw 'No Companies In Provided industry';

    return companies;


};

export const getCompanyById = async (id) => {

    if(typeof id === "undefined") throw 'Parameter id Does Not Exist';
    if(!(typeof id === "string")) throw 'Parameter id Must Be A String';

    id = id.trim();
    if(id.length == 0) throw 'Parameter id Cannot Just Be A String Of Empty Spaces';

    const data = await getCompanies();

    for(let c = 0; c < data.length; c++){
        if(data[c].id === id)
            return data[c];
    }

    throw 'Company Not Found';

};
