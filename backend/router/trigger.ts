import { Router } from "express"
import { prisma } from "../utils/prismaClient"
export const router=Router()
router.get("/availabletriggers",async(req,res)=>{
    try{
        const availabletriggers=await prisma.availableTrigger.findMany({})
        return res.status(200).json({
            availabletriggers
        })
    }   catch(e){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    } 
})
