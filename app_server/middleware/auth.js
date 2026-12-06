const ensureAuthenticated = function (req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }
    return res.redirect('/login');
};

const ensureApiAuthenticated = function (req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }
    return res.status(401).json({message: 'Authentication required'});
};

module.exports = {ensureAuthenticated, ensureApiAuthenticated};