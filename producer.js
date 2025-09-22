const amqp = require("amqplib");

async function sendMail(params) {
    try{
        const connection = await amqp.connect("amqp://localhost"); // This line connect to the RabbitMQ --> Just for make Connection  // in other this cames from env
        const channel = await connection.createChannel();

        const exchange = "mail_exchange"; // this is just giving a name of the exchange
        const routingKey = "send_mail";

        const routingkeyForSubUser = "send_mail_to_subscribed_users";
        const routingKeyForNormalUser = "send_mail_to_users";

        const message = {
            to: "abc@gamil.com",
            form: "harish@gmail.com",
            subject: "Thank You Sir !",
            body: "Hello, John Dohe !!"
        }

        await channel.assertExchange(exchange,"direct",{durable : false}); // this line create an exchange  // (durable false) means if server is top and the data present in the queue is gona removed (if true ) data save into disk
        
        //await channel.assertQueue("mail_queue", {durable: false}); // this line create a queue
        await channel.assertQueue("subscribed_users_mail_queue", {durable: false}); // this line create a queue name subscribed_users_mail_queue
        await channel.assertQueue("users_mail_queue", {durable : false  }); // this is create an queue name users_mail_queue
        
        // now both the exchage and queue is sucessfully created 

        // now i do is binding 

        //await channel.bindQueue("mail_queue",exchange,routingKey);

        await channel.bindQueue("subscribed_users_mail_queue",exchange,routingkeyForSubUser);
        await channel.unbindQueue("users_mail_queue",exchange,routingKeyForNormalUser);
        

        // now we can send the data

        channel.publish(exchange,routingKey,Buffer.from(JSON.stringify(message)));

        console.log("Mail data was send : ",message);


        // now close the connection 

        setTimeout(()=>{
            connection.close();
        },500)

    } catch(error){
        console.log(error);
    }
}



sendMail();