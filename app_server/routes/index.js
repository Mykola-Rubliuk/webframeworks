const express = require('express');
const passport = require('passport');
const Account = require('../../app_api/models/users');
const router = express.Router();
const { ensureAuthenticated } = require('../middleware/auth');


const ctrlAuth = require('../controllers/auth');
const ctrlMovies = require('../controllers/movies');
const ctrlOthers = require('../controllers/about');

router.get('/login', ctrlAuth.loginPage);
router.get('/register', ctrlAuth.registerPage);

router.post('/login', ctrlAuth.doLogin);
router.post('/register', ctrlAuth.doRegister);

router.get('/', ctrlMovies.movieList);
router.get('/movies', ctrlMovies.movieList);
router.post('/movies/add', ctrlMovies.doAddMovie);

router.get('/about', ctrlOthers.about);

router.post('/movies/add', ensureAuthenticated, ctrlMovies.doAddMovie);
router.get('/logout', ctrlAuth.logout);

module.exports = router;