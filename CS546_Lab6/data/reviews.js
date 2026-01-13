//Export the following functions using ES6 Syntax
import * as helpers from '../helpers.js';
import {movies} from '../config/mongoCollections.js';
import {getMovieById} from './movies.js';
import {ObjectId, ReturnDocument} from 'mongodb';

export const createReview = async (
  movieId,
  reviewTitle,
  reviewerName,
  review,
  rating
) => {
  //Check if all fields are defined
  if(!movieId) throw new Error("All fields need to have valid values");
  if(!reviewTitle) throw new Error("All fields need to have valid values");
  if(!reviewerName) throw new Error("All fields need to have valid values");
  if(!review) throw new Error("All fields need to have valid values");
  if(!rating) throw new Error("All fields need to have valid values");

  //Check if fields that should be proper strings are so
  if(typeof movieId !== 'string' || movieId.trim().length === 0) throw new Error("movieId must be a non-empty string");
  if(typeof reviewTitle !== 'string' || reviewTitle.trim().length === 0) throw new Error("reviewTitle must be a non-empty string");
  if(typeof reviewerName !== 'string' || reviewerName.trim().length === 0) throw new Error("reviewerName must be a non-empty string");
  if(typeof review !== 'string' || review.trim().length === 0) throw new Error("review must be a non-empty string"); 

  movieId = movieId.trim();
  reviewTitle = reviewTitle.trim();
  reviewerName = reviewerName.trim();
  review = review.trim();

  //movieId check
  if(!ObjectId.isValid(movieId)) throw new Error("movieId is not a valid ObjectId");

  //Check if movie exists
  const movie = await getMovieById(movieId);

  //Check rating
  if(typeof rating !== 'number') throw new Error("rating must be a number");
  if(rating < 1 || rating > 5) throw new Error("rating must be between 1 and 5");
  if(rating.toString().length !== 1 && rating.toString().length !== 3) throw new Error("rating must either be an integer or float with one decimal point");

  //Instantiate reviewDate using current date
  const currentDate = new Date();
  const reviewDate = (currentDate.getMonth() + 1).toString() + "/" + currentDate.getDate().toString() + "/" + currentDate.getFullYear().toString();

  //Create review object
  const newReview = {
    _id: new ObjectId(),
    reviewTitle: reviewTitle,
    reviewerName: reviewerName,
    review: review,
    rating: rating,
    reviewDate: reviewDate
  };

  const updatedReviews = movie.reviews;
  updatedReviews.push(newReview);
  const updatedOverallRating = helpers.calculateOverallRating(updatedReviews);

  const movieCollection = await movies();
  await movieCollection.updateOne({_id: new ObjectId(movie._id)}, {$addToSet: {reviews: newReview}});
  await movieCollection.updateOne({_id: new ObjectId(movie._id)}, {$set: {overallRating: updatedOverallRating}});
  return newReview;

};

export const getAllReviews = async (movieId) => {

  if(!movieId) throw new Error("movieId is not provided");

  if(typeof movieId !== 'string' || movieId.trim().length === 0) throw new Error("movieId must be a non-empty string");

  if(!ObjectId.isValid(movieId)) throw new Error("movieId is not a valid ObjectId");

  const movie = await getMovieById(movieId);
  return movie.reviews;

};

export const getReview = async (reviewId) => {

  if(!reviewId) throw new Error("reviewId is not provided");

  if(typeof reviewId !== 'string' || reviewId.trim().length === 0) throw new Error("reviewId must be a non-empty string");

  if(!ObjectId.isValid(reviewId)) throw new Error("reviewId is not a valid ObjectId");

  const movieCollection = await movies();
  const movie = await movieCollection.findOne({'reviews._id': new ObjectId(reviewId)});
  
  if(!movie) throw new Error("No review exists with given reviewId");

  for(let i = 0; i < movie.reviews.length; i++){
    if(movie.reviews[i]._id.toString() === reviewId) return movie.reviews[i];
  }

};

export const removeReview = async (reviewId) => {

  if(!reviewId) throw new Error("reviewId is not provided");

  if(typeof reviewId !== 'string' || reviewId.trim().length === 0) throw new Error("reviewId must be a non-empty string");

  if(!ObjectId.isValid(reviewId)) throw new Error("reviewId is not a valid ObjectId");

  const movieCollection = await movies();
  const movie = await movieCollection.findOne({'reviews._id': new ObjectId(reviewId)});

  if(!movie) throw new Error("No review exists with given reviewId");

  const reviewList = [];
  for(let i = 0; i < movie.reviews.length; i++){
    if(movie.reviews[i]._id.toString() !== reviewId) reviewList.push(movie.reviews[i]);
  }

  const overallRating = helpers.calculateOverallRating(reviewList);

  await movieCollection.updateOne({_id: new ObjectId(movie._id)}, {$pull: {reviews: {_id: new ObjectId(reviewId)}}});
  await movieCollection.updateOne({_id: new ObjectId(movie._id)}, {$set: {overallRating: overallRating}});
  return getMovieById(movie._id.toString());

};

//module.exports = {};
