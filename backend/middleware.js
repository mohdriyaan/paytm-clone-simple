const {JWT_SECRET} = require("./config")
const jwt = require("jsonwebtoken")

function authMiddleware(req,res,next){
  try {
    const authHeader = req.headers.authorization

    if(!authHeader || !authHeader.startsWith("Bearer ")){
      return res.status(403).json({
        message : "Authorization header missing or malformed"
      })
    }

    const token = authHeader.split(" ")[1]
    const user = jwt.verify(token,JWT_SECRET)
    
    req.userId = user.userId
    req.token = token
    return next()  
  } catch (error) {
    return res.status(403).json({
      message : "Invalid or expired token"
    })
  }
  
}

module.exports = authMiddleware