const jwt = require('jsonwebtoken');


function authMiddleware(req , res , next){
    const token = req.cookies.token
    if(!token){
      return  res.status(401).json({
        message : "unauthorised access"
      })

        
    }
   try {
     const decoded = jwt.verify(token, process.env.JWT_SECRET);
     req.userId = decoded.id;
   } catch (err) {
     return res.status(401).json({ message: "unauthorized access" });
   }
   next();
}


module.exports = authMiddleware;