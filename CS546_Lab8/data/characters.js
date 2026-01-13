//import axios, md5
import axios from 'axios';
import md5 from 'blueimp-md5';

const publickey = 'a7d87f8f36ad633dd7f7e6df63d9b7d8'; 
const privatekey = 'bdc87da5d52d467bb95a16624045a4dcd47e7f53';
const ts = new Date().getTime();
const stringToHash = ts + privatekey + publickey;
const hash = md5(stringToHash);
const baseUrl = 'https://gateway.marvel.com:443/v1/public/characters';
const url = baseUrl + '?ts=' + ts + '&apikey=' + publickey + '&hash=' + hash;

export const searchCharactersByName = async (name) => {
  //Function to search the api and return up to 20 characters matching the name param
  const byNameUrl = url + '&nameStartsWith=' + name + '&limit=20';
  const characters = await axios.get(byNameUrl);
  return characters.data.data.results;
};

export const getCharacterById = async (id) => {
  //Function to fetch a character from the api matching the id
  const idUrl = baseUrl + '/' + id + '?ts=' + ts + '&apikey=' + publickey + '&hash=' + hash;
  const character = await axios.get(idUrl);
  return character.data.data.results[0];
};
