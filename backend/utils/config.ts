import {z} from "zod"
export const signinInput=z.object({
    email:z.email(),
    password:z.string()
})
export const signupInput=z.object({
    email:z.email(),
    password:z.string().min(5)
})
export const zapCreateSchema=z.object({
    availableTriggerId:z.string(),
    actions:z.array(z.object({
        availableActionId:z.string(),
        actionMetadata:z.any().optional()
    })),
    triggerMetaData:z.any().optional()
})