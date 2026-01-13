import {dbConnection, closeConnection} from './config/mongoConnection.js';
import * as movies from './data/movies.js';
import * as reviews from './data/reviews.js';

const db = await dbConnection();
await db.dropDatabase();

let Hackers = await movies.createMovie("Hackers", "Hackers are blamed for making a virus that will capsize five oil tankers.", ["Crime", "Drama", "Romance"], "PG-13", "United Artists", "Iain Softley", ["Jonny Miller", "Angelina Jolie", "Matthew Lillard", "Fisher Stevens"], "09/15/1995", "1h 5min");
const hid = Hackers._id.toString();
const FortyTwo = await movies.createMovie("42", "In 1947, Jackie Robinson becomes the first African-American to play in Major League Baseball in the modern era when he was signed by the Brooklyn Dodgers and faces considerable racism in the process.", ["Biography", "Drama", "Sport"], "PG-13", "Warner Brothers", "Brian Helgeland", ["Chadwick Boseman", "Harrison Ford", "Nicole Beharie", "Christopher Meloni"], "04/09/2013", "2h 8min");
const fid = FortyTwo._id.toString();
const pReview = await reviews.createReview(hid, "Meh...", "Patrick Hill", "This movie was good. It was entertaining, but as someone who works in IT, it was not very realistic", 3.5);
await reviews.createReview(hid, "LOVE IT", "Justin S", "Loved everything about this movie", 5);
await reviews.createReview(fid, "Amazing", "Hubert Jones", "Yes yes yes", 4.5);
const rid = pReview._id.toString();
Hackers = await movies.updateMovie(hid, "HACKA", "Idk", ["Horror"], "PG", "StudioStudio", "Joe Smith", ["Peter Poptart"], "04/12/2005", "1h 33min");
await movies.removeMovie(fid);
await reviews.removeReview(rid);

console.log('Done seeding database');

await closeConnection();
