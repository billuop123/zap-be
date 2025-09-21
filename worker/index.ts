
import { Kafka } from "kafkajs";
import { PrismaClient } from "./generated/prisma";
const prisma=new PrismaClient()
const prismaClient=new PrismaClient()
const TOPIC_NAME="zap-events"
const kafka = new Kafka({
    clientId: 'outbox-processor-2',
    brokers: ['localhost:9092']
})

async function main(){
    const consumer = kafka.consumer({ groupId: 'main-worker-2' });
    await consumer.connect();
    const producer =  kafka.producer();
    await producer.connect();
    await consumer.subscribe({ topic: TOPIC_NAME, fromBeginning: true })
    await consumer.run({
        autoCommit:false,
        eachMessage:async({topic,partition,message})=>{
            // console.log({
            //     partition,
            //     offset:message.offset,
            //     value:message?.value?.toString()
            // })
            if(!message?.value){
                return 
            }
            const parsedData=JSON.parse(message?.value.toString())
            const zapRunId=parsedData.zapRunId
            const zapRunDetails=await prisma.zapRun.findUnique({
                where:{
                    id:zapRunId
                },
                include:{
                    zap:{
                        include:{
                            actions:{
                                include:{
                                    type:true
                                }
                            }
                        }
                    }
                }
            })
            const currentAction=zapRunDetails?.zap.actions.find(x=>x.sortingOrder==parsedData.stage)
            if(!currentAction){
                console.log("Current action not found")
                return 
            }
            const zapRunMetadata=zapRunDetails?.metadata
            if(currentAction.type.name=="email"){
                // const body = parse((currentAction.metadata as JsonObject)?.body as string, zapRunMetadata);
                // const to = parse((currentAction.metadata as JsonObject)?.email as string, zapRunMetadata);
                // console.log("Email processing have started",body,to)
                // console.log("Sending out email")
                console.log("metadata")
                console.log("Current actions metadata",currentAction.metadata)
                console.log(zapRunMetadata)
            }
            if(currentAction.type.name=="sol"){
            // const amount = parse((currentAction.metadata as JsonObject)?.amount as string, zapRunMetadata);
            // const address = parse((currentAction.metadata as JsonObject)?.address as string, zapRunMetadata);
            // console.log(`Sending out SOL of ${amount} to address ${address}`);

            //     console.log("Sending solana process have started")
            console.log("current actions metadata for sol",currentAction.metadata)
            console.log("zapRun meta data",zapRunMetadata)
            }
            const lastStage=(zapRunDetails?.zap.actions?.length  || 1)-1
            if(lastStage!==parsedData.stage){
                await producer.send({
                    topic:TOPIC_NAME,
                    messages:[{
                        value:JSON.stringify({
                            stage:parsedData.stage+1,
                            zapRunId
                        })
                    }]
                })
            }
            await consumer.commitOffsets([{
                topic: TOPIC_NAME,
                partition: partition,
                offset: (parseInt(message.offset) + 1).toString() // 5
              }])
        }
    })


}
main()