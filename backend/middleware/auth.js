import User from '../models/User.js';
import jwt from 'jsonwebtoken';

export const protect = async (req, res , next) => {
    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1]; // Extract the token from the header
            const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify the token by decoding it using the secret key here we are comparing the token with the secret key and if it is valid then we will get the decoded payload which contains the user id
            req.user = await User.findById(decoded.id).select('-password'); // Find the user by id and attach it to the request object here we are finding the user by id which is present in the decoded payload and we are selecting all the fields except the password field
            next(); // Call the next middleware function

        } catch(error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }
    if(!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
}
export default protect;