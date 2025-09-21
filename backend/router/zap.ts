import { Router } from "express"
import { authMiddleware } from "../middleware/authMiddleware"
import { zapCreateSchema } from "../utils/config"
import { prisma } from "../utils/prismaClient"
export const router=Router()
router.post('/',authMiddleware,async (req,res)=>{
    try{

        const body=req.body
        const parsedData=zapCreateSchema.safeParse(body)
        if(!parsedData.success){
            return res.status(409).json({
                message:"invalid input field"
            })
        }
        const zapId=await prisma.$transaction(async tx=>{
            const newZap=await tx.zap.create({
                data:{ 
                    userId:req.userId,
                    triggerId:"",
                    actions:{
                        create:parsedData.data.actions.map((x,index)=>({
                            availableActionId:x.availableActionId,
                            sortingOrder:index,
                            metadata:x.actionMetadata
                        }))
                    }
                }
            })
            const trigger=await tx.trigger.create({
                data:{
                    availableTriggerId:parsedData.data.availableTriggerId,
                    zapId:newZap.id,
                    metadata:parsedData.data.triggerMetaData
                }
            })
            const updatedZap=await tx.zap.update({
                where:{
                    id:newZap.id
                },
                data:{
                    triggerId:trigger.id
                }
            })
            return updatedZap.id
        })
       
        return res.status(201).json({
            message:"New zap successfully created",
            zapId
        })
    }catch(e){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
})
router.get('/',authMiddleware,async (req,res)=>{
 try{
    const userId=req.userId
    const zap=await prisma.zap.findMany({
        where :{
            userId
        },select:{
            actions:{
                include:{
                    type:true
                }
            },
            trigger:{
                include:{
                    type:true
                }
            }
        }
    })
    return res.status(200).json({
        zap
    })
 }catch(e){
    return res.status(500).json({
        message:"Internal server error"
    })
 }
})
router.get('/:zapId',authMiddleware,async(req,res)=>{
    try{
        const zapId=req.params.zapId
        const zap=await prisma.zap.findUnique({
            where:{
                id:zapId
            },select:{
                actions:{
                    include:{
                        type:true
                    }
                },
                trigger:{
                    include:{
                        type:true
                    }
                }
            },
            
        })
        return res.status(200).json({
            zap
        })
    }catch(e){
        return res.status(500).json({
            message:"Internal server error"
        })
    }
})