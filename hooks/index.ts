import express from "express"
import { prisma } from "./utils/prismaClient"
const app=express()
app.use(express.json())
app.post("/api/v1/hooks/catch/:userId/:zapId",async(req,res)=>{
    try{
        const userId=req.params.userId
        const zapId=req.params.zapId
        const body=req.body
        await prisma.$transaction(async tx=>{
            const zapRun=await tx.zapRun.create({
                data:{
                    zapId:zapId as string,
                    userId:userId as string,
                    metadata:body
                }
            })
            await tx.zapRunOutbox.create({
                data:{
                    zapId:zapRun.id
                }
            })
        })
    return res.status(200).json({
        message:"Webhook Recieved"
    })
       
    }catch(e){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
})
app.listen(3001,()=>{
    console.log("Server is Listening on port 3001")
})