


// import jwt from 'jsonwebtoken';
// const protect = async (req,res,next) => {
 
//     const token = req.headers.authorization;
//     if(!token){
//         return res.status(401).json({message: "Unauthorized"})
//     }
//     // console.log(token)
//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET)
//         req.userId = decoded.userId
//         console.log(decoded)
//         next()
//     } catch (error) {
//         return res.status(401).json({message: "Unauthorized"})
//     }
// }
// export default protect;


import jwt from "jsonwebtoken";

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check header exists and starts correctly
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // Extract token
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.userId;
    next();

  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

export default protect;
