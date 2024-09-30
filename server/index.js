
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
    text:"BIENVENIDO AL CHAT",
    nickname:"ANONIMOS"
}]

dotenv = require ('dotenv');
dotenv.config();

// require('dotenv').config();
const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'http';
const ip = process.env.SOCKET_IP || 'localhost';
const port = process.env.SOCKET_PORT || 80;
const socketUrl = `${protocol}://${ip}:${port}`;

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

setInterval(function() {
    console.log("Restableciendo el chat...");

    messages = [{
        id: 1,
        text: "El chat ha sido restablecido.",
        nickname: "Sistema"
    }];

    io.emit('messages', messages);

}, 86400000);


server.listen(6677,function(){
    console.log(`Servidor corriendo en ${socketUrl}`);
})

