const amqp = require("amqplib");

async function recvMail(params) {
    try {
        const connection = await amqp.connect("amqp://localhost"); // in other this cames from env
        const channel = await connection.createChannel();

        await channel.assertQueue("mail_queue",{durable: false}); // connect  to the queue


        // now by using consume method we consume the data from the queue
        channel.consume("mail_queue",(msg) =>{
            if( msg != null ){
                console.log("Recived Message Whole data : ",msg);
                console.log("Recived Message Only : ",JSON.parse(msg.content));
                channel.ack(msg);
            }
        })
        
    } catch (error) {
        console.log(error);
    }
}

recvMail();