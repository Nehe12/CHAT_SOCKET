
var express = require('express');
var app = express();
var server = require('http').Server(app);
var cors = require('cors');
app.use(cors());
var io = require('socket.io')(server,{
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
      }
});
app.use(express.static('client'))


app.get('/',function(req,res){
    res.status(200).send({
        message:"Hello crazy"
    })
})

var messages = [{
    id:1,
    text:"welcome to chat private",
    nickname:"Bootsito"
}]

// require('dotenv').config();
 dotenv = require ('dotenv');
dotenv.config();
// skd
const ip = process.env.SOCKET_IP;
const port = process.env.SOCKET_PORT;
const socketUrl = `http://${ip}:${port}`;

io.on('connection',function(socket){
    console.log(`El equipo con ip ${socket.handshake.address} se ha conectado`);
    socket.emit('messages',messages);
    socket.emit('socketUrl',socketUrl);

    socket.on('add-message',function(data){
        messages.push(data);
        // socket.emit('messages',messages);
        io.emit('messages', messages);
    })


})


server.listen(6677,function(){
    console.log(`Servidor corriendo en http://localhost:6677`);
})

