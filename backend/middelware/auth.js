const jwt = require("jsonwebtoken");

const auth = (req,res,next)=>{
    const token = req.header("authorization")?.split(" ")[1];
    if(!token) {
        return res.status(401).json({error:"access denied. No token provided."});
    }
    try{
        const decode = jwt.verify(token,process.env.JWT_ACCESS_SECRET);
        req.user = decode;
        next();
    }catch(error){
        res.status(401).json({error: "invalid token"});
    }
}

const roleCheck = (allowedRole) =>{
    return (req,res,next)=>{
        if(!req.user) {
            return res.status(401).json({error : "unauthorized"});
        }
        if(!allowedRole.includes(req.user.role)){
            return res.status(403).json({error : "Insufficient permission"});
        }
        next();
    }
}

module.exports = {auth,roleCheck};