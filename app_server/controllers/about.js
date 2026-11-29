/* GET 'about' page */

const about = function(req, res) {
    res.render('generic-text', {
        title: 'About CineDex',
        content: 'CineDex is a place to catalog and discover movies: browse trending titles, search by name or genre, and keep track of what you want to watch next.\n\nBuilt as a learning project to explore Node.js/Express on the backend and Angular on the frontend, backed by MongoDB.'
    });
};

module.exports = { about };