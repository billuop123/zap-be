import { Router } from "express"
import jwt from "jsonwebtoken"
import { authMiddleware } from "../middleware/authMiddleware"
import { signinInput, signupInput } from "../utils/config"
import { prisma } from "../utils/prismaClient"
export const router=Router()

router.post('/signup',async (req,res)=>{
    try{
        const body=req.body
        const parsedData=signupInput.safeParse(body)
        if (!parsedData.success){
            return res.status(411).json({
                message:"Incorrect inputs"
            })
        }
        const {email,password}=parsedData.data
        const existingUser=await prisma.user.findUnique({
            where:{
                email,
            }
        })
        if(existingUser){
            return res.status(409).json({
                message:"User already exists"
            })
        }
        await prisma.user.create({
            data:{
                email,
                password
            }
        })
        return res.status(201).json({
            message:"User successully Signed up"
        })
    }catch(e){
        return res.status(500).json({
            message:"Internal server error"
        })
    }
})

router.post('/signin',async (req,res)=>{
    try{
        const body=req.body
        const parsedData=signinInput.safeParse(body)
        if(!parsedData.success){
            return res.status(403).json({
                message:"invalid inputs"
            })
        }
        const {email,password}=parsedData.data
        const user=await prisma.user.findUnique({
            where:{
                email,
                password
            }
        })
        if(!user){
            return res.status(404).json({
                message:"Email and password donot match"
            })
        }
        const jwtToken=jwt.sign({userId:user.id},process.env.JWT_SECRET!)
        return res.status(201).json({
            message:"User successfully signed In",
            jwtToken
        })
    }catch(e){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
})
router.get('/',authMiddleware,(req,res)=>{
   
})