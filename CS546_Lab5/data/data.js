/*Here, you can export the data functions
to get the stocks, people, getStockById, getPersonById.  You will import these functions into your routing files and call the relevant function depending on the route. 
*/
import axios from 'axios';

export const getStocks = async () => {
    const { data } = await axios.get('https://gist.githubusercontent.com/graffixnyc/8c363d85e61863ac044097c0d199dbcc/raw/7d79752a9342ac97e4953bce23db0388a39642bf/stocks.json')
    return data;
};

export const getPeople = async () => {
    const { data } = await axios.get('https://gist.githubusercontent.com/graffixnyc/a1196cbf008e85a8e808dc60d4db7261/raw/9fd0d1a4d7846b19e52ab3551339c5b0b37cac71/people.json')
    return data;
};

export const getStockById = async (id) => {
    if(!id) throw 'Parameter id Does Not Exist';
    if(typeof id !== "string") throw 'Parameter id Must Be A String';
    if(id.trim().length === 0) throw 'Parameter id Cannot Just Be An Empty String';

    id = id.trim();
    const data = await getStocks();
    let stock = {};

    for(let s = 0; s < data.length; s++){
        if(data[s].id === id)
            stock = data[s];
    }

    if(Object.keys(stock).length === 0) throw 'Stock Not Found!';

    return stock;
};

export const getPersonById = async (id) => {
    if(!id) throw 'Parameter id Does Not Exist';
    if(typeof id !== "string") throw 'Parameter id Must Be A String';
    if(id.trim().length === 0) throw 'Parameter id Cannot Just Be An Empty String';

    id = id.trim();
    const data = await getPeople();
    let person = {};

    for(let p = 0; p < data.length; p++){
        if(data[p].id === id)
            person = data[p];
    }

    if(Object.keys(person).length === 0) throw 'Person Not Found!';

    return person;
};
