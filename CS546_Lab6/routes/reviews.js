//require express and express router as shown in lecture code
import {Router} from 'express';
const router = Router();
import {movies} from '../config/mongoCollections.js';
import {movieData} from '../data/index.js';
import {reviewData} from '../data/index.js';
import * as helpers from '../helpers.js';

router
  .route('/:movieId')
  .get(async (req, res) => {
    //code here for GET
    try{
      req.params.movieId = helpers.checkId(req.params.movieId);
    } catch (e) {
      return res.status(400).json({error: e});
    }
    const reviews = await reviewData.getAllReviews(req.params.movieId);
    if(reviews.length === 0)
      return res
        .status(404)
        .json({error: 'No reviews with given movieId'});
    try{
      const movie = await movieData.getMovieById(req.params.movieId);
      return res.status(200).json(reviews);
    } catch (e) {
      return res.status(404).json({error: e});
    }
  })
  .post(async (req, res) => {
    //code here for POST
    const reviewPostData = req.body;
    if(!reviewPostData || Object.keys(reviewPostData).length !== 4){
      return res
        .status(400)
        .json({error: 'You are missing fields in the request body'});
    }
    try{
      reviewPostData.reviewTitle = helpers.validateString(reviewPostData.reviewTitle, "ReviewTitle");
      reviewPostData.reviewerName = helpers.validateString(reviewPostData.reviwerName, "ReviewerName");
      reviewPostData.review = helpers.validateString(reviewPostData.review, "Review");
      reviewPostData.rating = helpers.validateRating(reviewPostData.rating);
    } catch (e) {
      return res.status(400).json({error: e});
    }
    try{
      req.params.movieId = helpers.checkId(req.params.movieId);
    } catch (e) {
      return res.status(400).json({error: e});
    }
    const movie = {};
    try{
      movie = await movieData.getMovieById(req.params.movieId);
    } catch (e) {
      return res.status(404).json({error: e});
    }

    try{
      const {reviewTitle, reviewerName, review, rating} = reviewPostData;
      const currentDate = new Date();
      const reviewDate = (currentDate.getMonth() + 1).toString() + "/" + currentDate.getDate().toString() + "/" + currentDate.getFullYear().toString();
      const newReview = await reviewData.createReview(reviewTitle, reviewerName, review, rating, reviewDate);
      const updatedOverallRating = helpers.calculateOverallRating(movie.reviews);

      const movieCollection = await movie();
      await movieCollection.updateOne({_id: new Object(movieId)}, {$addToSet: {reviews: newReview}});
      await movieCollection.updateOne({_id: new Object(movieId)}, {$set: {overallRating: updatedOverallRating}});

      return res.status(200).json(newReview);
    } catch (e) {
      return res.status(400).json({error: e});
    }
  });

router
  .route('/review/:reviewId')
  .get(async (req, res) => {
    //code here for GET
    try{
      req.params.reviewId = helpers.checkId(req.params.reviewId);
    } catch (e) {
      return res.status(400).json({error: e});
    }
    try{
      const review = await reviewData.getReview(req.params.reviewId);
      return res.status(200).json(review);
    } catch (e) {
      return res.status(404).json({error: e});
    }
  })
  .delete(async (req, res) => {
    //code here for DELETE
    try{
      req.params.reviewId = helpers.checkId(req.params.reviewId);
    } catch (e) {
      return res.status(400).json({error: e});
    }
    try{
      const movie = await reviewData.removeReview(res.params.reviewId);
      return res.status(200).json(movie);
    } catch (e) {
      return res.status(404).json({error: e});
    }
  });

  export default router;
