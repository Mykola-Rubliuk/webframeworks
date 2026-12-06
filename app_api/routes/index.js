const express = require('express');
const router = express.Router();

const ctrlMovies = require('../controllers/movies');
const {ensureApiAuthenticated} = require('../../app_server/middleware/auth');

router
    .route('/movies')
    .get(ctrlMovies.moviesList)
    .post(ensureApiAuthenticated, ctrlMovies.moviesCreate);

router
    .route('/movies/:movieid')
    .get(ctrlMovies.moviesReadOne);

module.exports = router;