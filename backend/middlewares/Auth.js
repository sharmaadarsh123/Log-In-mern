const jwt =require('jsonwebtoken');

const ensureAuthenticated = (req,res,next)=> {
    const auth = req.headers['authorization'];
    console.log('---- auth header ----', auth);
    if(!auth) {
        return res.status(403)
            .json({ message: 'Unauthorized, JWT token is require'});
    }
    try {
        console.log('---- verifying jwt token ----');
        const decoded = jwt.verify(auth, process.env.JWT_SECRET);
        console.log('---- decoded jwt payload ----', decoded);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403)
            .json({ message: 'Unauthorized, JWT token wrong or expired' });
    }
} 

module.exports = ensureAuthenticated; 