/*

1. Create a Movie of your choice.
2. Log the newly created Movie. (Just that movie, not all movies)
3. Create another movie of your choice.
4. Query all movies, and log them all
5. Create the 3rd movie of your choice.
6. Log the newly created 3rd movie. (Just that movie, not all movies)
7. Rename the first movie
8. Log the first movie with the updated name. 
9. Remove the second movie you created.
10. Query all movies, and log them all
11. Try to create a movie with bad input parameters to make sure it throws errors.
12. Try to remove a movie that does not exist to make sure it throws errors.
13. Try to rename a movie that does not exist to make sure it throws errors.
14. Try to rename a movie passing in invalid data for the newName parameter to make sure it throws errors.
15. Try getting a movie by ID that does not exist to make sure it throws errors.

*/

import * as movies from "./data/movies.js";
import {dbConnection, closeConnection} from './config/mongoConnection.js';

async function main() {

    const db = await dbConnection();
    await db.dropDatabase();

    let first = undefined;
    let second = undefined;
    let secondId = undefined;
    let third = undefined;
    let allMovies = undefined;

    //Create and Log First Movie
    try {
        first = await movies.createMovie("Hackers", "Hackers are blamed for making a virus that will capsize five oil tankers.", ["Crime", "Drama", "Romance"], "PG-13", "United Artists", "Iain Softley", ["Jonny Miller", "Angelina Jolie", "Matthew Lillard", "Fisher Stevens"], "09/15/1995", "1h 45min");
        console.log("The movie 'Hackers' was added!\n");
        console.log(first);
        console.log("")
    } catch (e) {
        console.log(e)
    }

    //Create Second Movie
    try {
        second = await movies.createMovie("42", "In 1947, Jackie Robinson becomes the first African-American to play in Major League Baseball in the modern era when he was signed by the Brooklyn Dodgers and faces considerable racism in the process.", ["Biography", "Drama", "Sport"], "PG-13", "Warner Brothers", "Brian Helgeland", ["Chadwick Boseman", "Harrison Ford", "Nicole Beharie", "Christopher Meloni"], "04/09/2013", "2h 8min");
        secondId = second._id;
        console.log("The movie '42' was added!\n");
    } catch (e) {
        console.log(e)
    }

    //Query all movies and log them
    try {
        allMovies = await movies.getAllMovies();
        console.log("All Movies:")
        for(let i = 0; i < allMovies.length; i++)
            console.log(allMovies[i]);
        console.log("");
    } catch (e) {
        console.log(e)
    }

    //Create and Log Third Movie
    try {
        third = await movies.createMovie("The Breakfast Club", "Five high school students meet in Saturday detention and discover how they have a lot more in common than they thought.", ["Comedy", "Drama"], "R", "Universal Pictures", "John Hughes", ["Judd Nelson", "Molly Ringwald", "Ally Sheedy", "Anthony Hall", "Emilio Estevez"], "02/07/1985", "1h 37min");
        console.log("The movie 'The Breakfast Club' was added!\n");
        console.log(third);
        console.log("")
    } catch (e) {
        console.log(e)
    }

    //Rename and Log First Movie
    try{
        console.log("Movie '" + first.title + "' being renamed...")
        first = await movies.renameMovie(first._id, "The Hackers");
        console.log("Renamed to '" + first.title + "'\n");
        console.log(first);
        console.log("")
    } catch (e) {
        console.log(e);
    }

    //Remove the second movie
    try {
        console.log("Movie " + await movies.removeMovie(secondId) + "\n");
    } catch (e) {
        console.log(e);
    }

    //Query all movies and log them
    try {
        allMovies = await movies.getAllMovies();
        console.log("All Movies:")
        for(let i = 0; i < allMovies.length; i++)
            console.log(allMovies[i]);
        console.log("");
    } catch (e) {
        console.log(e)
    }

    //Try to create a movie with bad input
    try {
        second = await movies.createMovie("The Breakfast Club", "Five high school students meet in Saturday detention and discover how they have a lot more in common than they thought111.", ["Comedy", "Drama"], "R", "Universal Pictures", "John Hughes", ["Judd Nelson", "Molly Ringwald", "Ally Sheedy", "Anthony Hall", "Emilio Estevez"], "12/28/1990", "1h 59min");

    } catch (e) {
        console.log(e);
    }

    
    //Try to remove a movie that does not exist
    try {
        console.log("Movie " + await movies.removeMovie(secondId) + "\n");
    } catch (e) {
        console.log(e);
    }

    //Try to rename a movie that does not exist
    try {
        second = await movies.renameMovie(secondId, "FAILURE");
    } catch (e) {
        console.log(e);
    }

    //Try to rename a movie that with an invalid newName
    try {
        second = await movies.renameMovie(first._id, "   ");
    } catch (e) {
        console.log(e);
    }

    //Try getting a movie that does not exist by id
    try {
        second = await movies.getMovieById(secondId);
    } catch (e) {
        console.log(e);
    }
}

main();