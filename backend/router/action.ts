import {Router} from "express"
import { prisma } from "../utils/prismaClient"
export const router=Router()
router.get('/availableactions',async(req,res)=>{
    try{
        const availableActions=await prisma.availableActions.findMany({})
        return res.status(200).json({
            availableActions
        })
    }catch(e){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
})