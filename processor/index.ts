import {Kafka} from "kafkajs";
import { prisma } from "./utils/prismaClient";
const TOPIC_NAME = "zap-events"
const kafka = new Kafka({
    clientId: 'outbox-processor',
    brokers: ['localhost:9092']
})
async function main(){
    const producer=kafka.producer()
    await producer.connect()
    while(1){
        const pendingZaps=await prisma.zapRunOutbox.findMany({
            take:10
        })
        console.log(pendingZaps)
        producer.send({
            topic:TOPIC_NAME,
            messages:pendingZaps.map(x=>{
                return {
                    value:JSON.stringify({zapRunId:x.zapId,stage:0})
                }
            })
        })
        await prisma.zapRunOutbox.deleteMany({
            where:{
                id:{
                    in:pendingZaps.map(x=>x.id)
                }
            }
        })
        await new Promise(r=>setTimeout(r,3000))
    }
}
main()