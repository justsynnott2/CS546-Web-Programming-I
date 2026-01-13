//import express and express router as shown in lecture code and worked in previous labs.  Import your data functions from /data/characters.js that you will call in your routes below
import {Router} from 'express';
const router = Router();
import {searchCharactersByName, getCharacterById} from '../data/characters.js'

router.route('/').get(async (req, res) => {
  //code here for GET will render the home handlebars file
  res.render('home', {
    title: "Marvel Universe Character Search",
    heading1: "Marvel Universe Character Search"
  });
});

router.route('/searchmarveluniverse').post(async (req, res) => {
  //code here for POST this is where your form will be submitting searchCharacterByName and then call your data function passing in the searchCharacterByName and then rendering the search results of up to 20 characters.
  let characterName = req.body.searchByCharactersName;
  if(!characterName || characterName.trim().length === 0){
    res.status(400).render('error', {
      title: "ERROR",
      heading1: "ERROR",
      error: "Input must be a nonempty word!"
    });
    return;
  };

  characterName = characterName.trim()

  const charactersFound = await searchCharactersByName(characterName);

  if(!charactersFound || charactersFound.length === 0){
    res.render('characterSearchResults', {
      title: "No Results Found",
      heading1: "No Results Found",
      heading2: characterName,
      none: true
    });
    return;
  };

  res.render('characterSearchResults', {
    title: "Characters Found",
    heading1: "Characters Found",
    heading2: characterName,
    characters: charactersFound.slice(0,20)
  });

});

router.route('/character/:id').get(async (req, res) => {
  //code here for GET a single character
  const character = await getCharacterById(req.params.id);

  if(!character){
    res.status(404).render('error', {
      title: "ERROR",
      heading1: "ERROR",
      error: "Character does not exist with given id!"
    });
    return;
  };

  res.render('characterById', {
    title: character.name,
    character
  });

});

export default router
