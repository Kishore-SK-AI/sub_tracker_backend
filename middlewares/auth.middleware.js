import { JWT_SECRET } from "../config/env.js";
import jwt from 'jsonwebtoken';
import User from "../models/user.model.js";

const Authorize = async (req, res, next)=>{
    try{
        let token;

        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
            token = req.headers.authorization.split(' ')[1];
        }
        
        if(!token) return res.status(401).json({message:'Unauthorized'});

        const decoded = jwt.verify(token, JWT_SECRET );

        const user = await User.findById(decoded.userId);

        if(!user) return res.status(401).json({message:'Unauthorized'});

        req.user = user;  //This is user to attatch the user to the req (it is used in the subscription.controller.js while creating the subscription)
        next();

    }catch(error){
        // unauthorized staus code = 401
        res.status(401).json({message:'Unauthorized', error:error.message});
    }
}

export default Authorize;

