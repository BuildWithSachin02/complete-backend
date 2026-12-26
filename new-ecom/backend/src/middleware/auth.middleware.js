/*
A. authMiddleware — Authentication check
Iska kaam hai check karna ki request bhejne wale ke paas valid JWT token hai ya nahi.


Yahan kya ho raha hai?
- jwt.verify() token verify karega.
- Check karega ki token valid hai ya nahi.
- Expiry check karega.
- Token ke andar jo information hai, woh decode karega.
- req.user mein decoded information save karega.
- next() se next middleware ya controller par jayega.
Example:
req.user = {
    id: "201",
    name: "Shop Admin",
    email: "admin@shop.com",
    role: "admin"
};
 */
require('dotenv').config()
const jwt = require('jsonwebtoken')

async function authMiddlerware(req, res, next) {
    try {
        //1.AUTHORIZATION HEADERS LO PEHLE
        const authHeader = req.headers.authorization
        if (!authHeader) {
            return res.status(401).json({
                status: false,
                message: 'Authorization  is required!'
            })
        }
        //2.Bearer token se actual token niklo
        const token = authHeader.split(' ')[1]//yeh kyy kregaa jab hme req mese ahme (token:!@#$%^&) esa milta h oth iske bich mese space todne ke liye mene split use kiya h 
        if (!authHeader.startsWith('Bearer ') || !token) {
            return res.status(401).json({
                status: false,
                message: 'token is required'
            })
        }
        //abb uss token ko decode kro ki boh hmne jo screte code diya kyy yeh usse bna hua jo hmen diya hua boh 
        const decode = jwt.verify(token, process.env.SCRETE_CODE)
        //4. User ki information request me save kro kro
        req.user = decode
        //5. Agle controller pe jao.
        next()

    } catch (err) {
        res.status(401).json({
            status: false,
            message: 'Invalid token or expired',
            err: err.message
        })
    }
}


function adminMiddleware(req, res, next) {
    if (req.user.role !== 'admin') {
        return res.status(403).json({
            status: false,
            message: 'Access denied! Admin only.'
        });
    }

    next();
}

// module.exports = adminMiddleware;


module.exports = {authMiddlerware, adminMiddleware}