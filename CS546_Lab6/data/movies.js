//Export the following functions using ES6 Syntax
import * as helpers from '../helpers.js';
import {movies} from '../config/mongoCollections.js';
import {ObjectId, ReturnDocument} from 'mongodb';

export const createMovie = async (
  title,
  plot,
  genres,
  rating,
  studio,
  director,
  castMembers,
  dateReleased,
  runtime
) => {
  
  //Check if all fields are defined
  if(typeof title === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof plot === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof genres === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof rating === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof studio === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof director === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof castMembers === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof dateReleased === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof runtime === 'undefined') throw new Error("All fields need to have valid values");

  //Checks if all fields that should be strings are strings
  if(typeof title !== 'string' || title.trim().length == 0) throw new Error("Title must string or non-empty");
  if(typeof plot !== 'string' || plot.trim().length == 0) throw new Error("Plot must string or non-empty");
  if(typeof rating !== 'string' || rating.trim().length == 0) throw new Error("Rating must string or non-empty");
  if(typeof studio !== 'string' || studio.trim().length == 0) throw new Error("Studio must string or non-empty");
  if(typeof director !== 'string' || director.trim().length == 0) throw new Error("Director must string or non-empty");
  if(typeof dateReleased !== 'string' || dateReleased.trim().length == 0) throw new Error("DateReleased must string or non-empty");
  if(typeof runtime !== 'string' || runtime.trim().length == 0) throw new Error("Runtime must string or non-empty");

  //Trims strings
  title = title.trim();
  plot = plot.trim();
  rating = rating.trim();
  studio = studio.trim();
  director = director.trim();
  dateReleased = dateReleased.trim();
  runtime = runtime.trim();

  //Title check
  if(title.length < 2) throw new Error("Title must have at least two characters");
  if(!(helpers.checkIfAlphaOrNumber(title))) throw new Error("Title must contain only letters or numbers");

  //Studio check
  if(studio.length < 5) throw new Error("Studio must have at least five characters");
  if(!helpers.checkIfAlpha(studio)) throw new Error("Studio must contain only letters");

  //Director check
  helpers.checkName(director, "Director");

  //Rating check
  const ratingArr = ['G', 'PG', 'PG-13', 'R', 'NC-17'];
  if(!ratingArr.includes(rating)) throw new Error("Rating must be one of the following: G, PG, PG-13, R, NC-17");

  //Genres check
  if(!Array.isArray(genres) || genres.length == 0) throw new Error("Genres must be an array that contains at least one string");
  for(let i = 0; i < genres.length; i++){
    if(typeof genres[i] !== 'string')throw new Error("All elements of genres must be valid strings");
    genres[i] = genres[i].trim();
    if(genres[i].length < 5 || !helpers.checkIfAlpha(genres[i])) throw new Error("Each element of genres must be at least 5 characters long and only contain letters");
  }

  //Cast Members check
  if(!Array.isArray(castMembers) || castMembers.length == 0) throw new Error("CastMembers must be an array that contains at least one string");
  for(let i = 0; i < castMembers.length; i++){
    if(typeof castMembers[i] !== 'string')throw new Error("All elements of CastMembers must be valid strings");
    castMembers[i] = castMembers[i].trim();
    helpers.checkName(castMembers[i], "castMember");
  }

  //Date Released check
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

  //Runtime check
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

  let newMovie = {
    title: title,
    plot: plot,
    genres: genres,
    rating: rating,
    studio: studio,
    director: director,
    castMembers: castMembers,
    dateReleased: dateReleased,
    runtime: runtime,
    reviews: [],
    overallRating: 0
  };
  const movieCollection = await movies();
  const insertInfo = await movieCollection.insertOne(newMovie);
  if (!insertInfo.acknowledged || !insertInfo.insertedId)
    throw new Error("Could not add movie");

  const newId = insertInfo.insertedId.toString();
  const movie = await getMovieById(newId);
  return movie;

};

export const getAllMovies = async () => {
  const movieCollection = await movies();
  let movieList = await movieCollection.find({}).toArray();
  if(!movieList) throw new Error("Could not get all movies");
  movieList = movieList.map((element) => {
    element._id = element._id.toString();
    return element;
  });
  return movieList
};

export const getMovieById = async (movieId) => {
  movieId = helpers.checkId(movieId);
  const movieCollection = await movies();
  const movie = await movieCollection.findOne({_id: new ObjectId(movieId)});
  if(movie === null) throw new Error("No movie exists with that id");
  movie._id = movie._id.toString();
  return movie;
};

export const removeMovie = async (movieId) => {
  movieId = helpers.checkId(movieId);
  const movieCollection = await movies();
  const deletionInfo = await movieCollection.findOneAndDelete({
    _id: new ObjectId(movieId)
  });

  if (!deletionInfo) {
    throw new Error(`Could not delete movie with id of ${movieId}`);
  }
  return `${deletionInfo.title} has been successfully deleted!`;
};

export const updateMovie = async (
  movieId,
  title,
  plot,
  genres,
  rating,
  studio,
  director,
  castMembers,
  dateReleased,
  runtime
) => {

  //Check if all fields are defined
  if(typeof title === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof plot === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof genres === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof rating === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof studio === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof director === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof castMembers === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof dateReleased === 'undefined') throw new Error("All fields need to have valid values");
  if(typeof runtime === 'undefined') throw new Error("All fields need to have valid values");

  //Checks if all fields that should be strings are strings
  if(typeof title !== 'string' || title.trim().length == 0) throw new Error("Title must string or non-empty");
  if(typeof plot !== 'string' || plot.trim().length == 0) throw new Error("Plot must string or non-empty");
  if(typeof rating !== 'string' || rating.trim().length == 0) throw new Error("Rating must string or non-empty");
  if(typeof studio !== 'string' || studio.trim().length == 0) throw new Error("Studio must string or non-empty");
  if(typeof director !== 'string' || director.trim().length == 0) throw new Error("Director must string or non-empty");
  if(typeof dateReleased !== 'string' || dateReleased.trim().length == 0) throw new Error("DateReleased must string or non-empty");
  if(typeof runtime !== 'string' || runtime.trim().length == 0) throw new Error("Runtime must string or non-empty");

  //Trims strings
  title = title.trim();
  plot = plot.trim();
  rating = rating.trim();
  studio = studio.trim();
  director = director.trim();
  dateReleased = dateReleased.trim();
  runtime = runtime.trim();

  //Title check
  if(title.length < 2) throw new Error("Title must have at least two characters");
  if(!(helpers.checkIfAlphaOrNumber(title))) throw new Error("Title must contain only letters or numbers");

  //Studio check
  if(studio.length < 5) throw new Error("Studio must have at least five characters");
  if(!helpers.checkIfAlpha(studio)) throw new Error("Studio must contain only letters");

  //Director check
  helpers.checkName(director, "Director");

  //Rating check
  const ratingArr = ['G', 'PG', 'PG-13', 'R', 'NC-17'];
  if(!ratingArr.includes(rating)) throw new Error("Rating must be one of the following: G, PG, PG-13, R, NC-17");

  //Genres check
  if(!Array.isArray(genres) || genres.length == 0) throw new Error("Genres must be an array that contains at least one string");
  for(let i = 0; i < genres.length; i++){
    if(typeof genres[i] !== 'string')throw new Error("All elements of genres must be valid strings");
    genres[i] = genres[i].trim();
    if(genres[i].length < 5 || !helpers.checkIfAlpha(genres[i])) throw new Error("Each element of genres must be at least 5 characters long and only contain letters");
  }

  //Cast Members check
  if(!Array.isArray(castMembers) || castMembers.length == 0) throw new Error("CastMembers must be an array that contains at least one string");
  for(let i = 0; i < castMembers.length; i++){
    if(typeof castMembers[i] !== 'string')throw new Error("All elements of CastMembers must be valid strings");
    castMembers[i] = castMembers[i].trim();
    helpers.checkName(castMembers[i], "castMember");
  }

  //Date Released check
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
  if(parseInt(dateArr[2]) < 1900 || parseInt(dateArr[2]) > new Date().getFullYear() + 2) throw new Error("Year must be between 1900 and two years later than today's year");//MAY FAIL

  //Runtime check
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

  const movieCollection = await movies();
  await movieCollection.updateOne({_id: new ObjectId(movieId)}, {$set: {
    title: title,
    plot: plot,
    genres: genres,
    rating: rating,
    studio: studio,
    director: director,
    castMembers: castMembers,
    dateReleased: dateReleased,
    runtime: runtime
  }});

  return await getMovieById(movieId);

};

const renameMovie = async (id, newName) => {
  //Not used for this lab
};
