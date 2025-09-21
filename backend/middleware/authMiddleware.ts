import type { NextFunction, Request, Response } from "express"
import jwt, { type JwtPayload } from "jsonwebtoken"
export const authMiddleware=function(req:Request,res:Response,next:NextFunction){
    const token=req.headers.authorization
    if(!token){
        return res.status(401).json({
            message:"No token found"
        })
    }
    try{
        const payload=jwt.verify(token,process.env.JWT_SECRET!)  as JwtPayload
        if(payload.userId ){
            req.userId=payload.userId
            next()
        }
        else{
            return res.status(401).json({
                message:"Invalid token provided"
            })
        }
    }catch(e){
        return res.status(401).json({
            message:"Token is invalid"
        })
    }
}