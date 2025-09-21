import express from "express"
import { router as userRouter } from "./router/user"
import { router as zapRouter} from "./router/zap"
import { router as triggerRouter} from "./router/trigger"
import { router as actionRouter } from "./router/action"
const app=express()
app.use(express.json())
app.use("/api/v1/user",userRouter)
app.use("/api/v1/zap",zapRouter)
app.use('/api/v1/trigger',triggerRouter)
app.use('/api/v1/action',actionRouter)
app.listen(process.env.PORT,()=>{
    console.log(`server is running on port ${process.env.PORT}`)
})