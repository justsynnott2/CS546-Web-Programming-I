//require express and express router as shown in lecture code
import {Router} from 'express';
const router = Router();
import {movies} from '../config/mongoCollections.js';
import {movieData} from '../data/index.js';
import * as helpers from '../helpers.js';

router
  .route('/')
  .get(async (req, res) => {
    //code here for GET
    try{
      const movieCollection = await movies();
      const movieList = await movieCollection
        .find({})
        .project({_id: 1, title: 1})
        .toArray();
      return res.json(movieList);
    } catch (e) {
      return res.status(500).json({error: e});
    }
  })
  .post(async (req, res) => {
    //code here for POST
    const moviePostData = req.body;
    if(!moviePostData || Object.keys(moviePostData).length !== 9){
      return res
        .status(400)
        .json({error: 'You are missing fields in the request body'});
    }
    try{
      moviePostData.title = helpers.validateString(moviePostData.title, 'Title');
      moviePostData.plot = helpers.validateString(moviePostData.plot, 'Plot');
      moviePostData.genres = helpers.validateArray(moviePostData.genres, 'Genres');
      moviePostData.ratings = helpers.validateString(moviePostData.ratings, 'Ratings');
      moviePostData.studio = helpers.validateString(moviePostData.studio, 'Studio');
      moviePostData.director = helpers.validateString(moviePostData.director, 'Director');
      moviePostData.castMembers = helpers.validateArray(moviePostData.castMembers, 'CastMembers');
      moviePostData.dateReleased = helpers.validateString(moviePostData.dateReleased, 'DateReleased');
      moviePostData.dateReleased = helpers.validateDateReleased(moviePostData.dateReleased);
      moviePostData.runtime = helpers.validateString(moviePostData.runtime, 'Runtime');
      moviePostData.runtime = helpers.validateRuntime(moviePostData.runtime);
    } catch (e) {
      return res.status(400).json({error: e});
    }
    try{
      const {title, plot, genres, ratings, studio, director, castMembers, dateReleased, runtime} = moviePostData;
      const reviews = [];
      const overallRating = 0;
      const newMovie = await movieData.createMovie(title, plot, genres, ratings, studio, director, castMembers, dateReleased, runtime, reviews, overallRating);
      return res.status(200).json(newMovie);
    } catch (e) {
      return res.status(500).json({error: e});
    }
  });

router
  .route('/:movieId')
  .get(async (req, res) => {
    //code here for GET
    try{
      req.params.movieId = helpers.checkId(req.params.movieId);
    } catch (e) {
      return res.status(400).json({error: e});
    }
    try{
      const movie = await movieData.getMovieById(req.params.movieId);
      return res.status(200).json(movie);
    } catch (e) {
      return res.status(404).json({error: e});
    }
  })
  .delete(async (req, res) => {
    //code here for DELETE
    try{
      req.params.movieId = helpers.checkId(req.params.movieId);
    } catch (e) {
      return res.status(400).json({error: e});
    }
    try{
      let deletedMovie = await movieData.removeMovie(req.params.movieId);
      const deleteInfo = {movieId: deletedMovie._id, deleted: true};
      return res.status(200).json(deleteInfo);
    } catch (e) {
      return res.status(404).json({error: e});
    }
  })
  .put(async (req, res) => {
    //code here for PUT
    try{
      req.params.movieId = helpers.checkId(req.params.movieId);
    } catch (e) {
      return res.status(400).json({error: e});
    }
    try{
      const movie = await movieData.getMovieById(req.params);
    } catch (e) {
      return res.status(404).json({error: 'No Movie found with id'});
    }
    let moviePostData = req.body;
    if(!moviePostData || Object.keys(moviePostData).length !== 9){
      return res
        .status(400)
        .json({error: 'You are missing fields in the request body'});
    }
    try{
      moviePostData.title = helpers.validateString(moviePostData.title, 'Title');
      moviePostData.plot = helpers.validateString(moviePostData.plot, 'Plot');
      moviePostData.genres = helpers.validateArray(moviePostData.genres, 'Genres');
      moviePostData.ratings = helpers.validateString(moviePostData.ratings, 'Ratings');
      moviePostData.studio = helpers.validateString(moviePostData.studio, 'Studio');
      moviePostData.director = helpers.validateString(moviePostData.director, 'Director');
      moviePostData.castMembers = helpers.validateArray(moviePostData.castMembers, 'CastMembers');
      moviePostData.dateReleased = helpers.validateString(moviePostData.dateReleased, 'DateReleased');
      moviePostData.dateReleased = helpers.validateDateReleased(moviePostData.dateReleased);
      moviePostData.runtime = helpers.validateString(moviePostData.runtime, 'Runtime');
      moviePostData.runtime = helpers.validateRuntime(moviePostData.runtime);
    } catch (e) {
      return res.status(400).json({error: e});
    }

    try{
      const updatedMovie = await movieData.updateMovie(
        req.params.id,
        moviePostData.title,
        moviePostData.plot,
        moviePostData.genres,
        moviePostData.ratings,
        moviePostData.studio,
        moviePostData.director,
        moviePostData.castMembers,
        moviePostData.dateReleased,
        moviePostData.runtime
      );
      return res.status(200).json(updatedMovie);
    } catch (e) {
      return res.status(404).json({error: e});
    }
  });

  export default router;