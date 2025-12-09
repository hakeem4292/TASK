module.exports = function(req, res, next) {
    if (req.session.user) {
        console.log("User authenticated:", req.session.user.email);
        next(); 
    } else {
        console.log("User not authenticated");
        res.status(401).json({ 
            success: false, 
            message: "Unauthorized. Please login first." 
        });
    }
};