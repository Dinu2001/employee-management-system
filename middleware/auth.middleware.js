import jwt from "jsonwebtoken";

// async function verificationToken(req, res, next) {
//     try {
//         const authHeader = req.headers.authorization;
//         if (!authHeader || !authHeader.startsWith("Bearer ")) {
//             return res.status(401).json({
//                 message: "No token provided"
//             });
//         }
//         const token = authHeader.split(" ")[1];
//
//         if (!token) {
//             return res.status(401).json({
//                 message: "No token provided"
//             });
//         }
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.employee = decoded;
//
//         next();
//
//     } catch (err) {
//         return res.status(401).json({
//             message: "Token is invalid",
//             error: err.message
//         });
//     }
// }


async function verificationToken(req, res, next) {
    try{

       const authHeader = req.headers.authorization || req.headers.Authorization;
       if(!authHeader || !authHeader.startsWith('Bearer ')) {
           res.status(401).json(
               {message:"token not found"});
       }
       const token = authHeader.split(' ')[1];
       if(!token) {
           res.status(401).json(
               {message:"token not found"});
       }
       const decode = await jwt.verify(token, process.env.JWT_SECRET);
       req.employee = decode;
       next();

    }catch(err){
        console.log(err);
        res.status(401).json(
            {message:"Not authorized"});
    }
}

export default verificationToken;