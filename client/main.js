

const socket = io();  
var socketConnection ;
socket.on('socketUrl', function(socketUrl) {
    console.log('URL del socket recibida:', socketUrl);
    
     socketConnection = io.connect(socketUrl, {'forceNew': true});

    socketConnection.on('messages', function(data) {
        render(data);  
    });
   
});

function add_message(e){
    var data = {
        nickname:document.getElementById('nickname').value,
        text:document.getElementById('text').value
    }
    console.log("Add message");

    document.getElementById('nickname').style.display = 'none';
    
    socket.emit('add-message',data);
    return false;

}

function render(data) {
    
    var html = data.map(function(message, index) {
        console.log(message);
        return (
            `<div class="message">
                <strong>${message.nickname}</strong> dice:
                <span>${message.text}</span>
            </div>`
        );
    }).join(' ');

    var div = document.getElementById('messages');
    div.innerHTML = html;
    div.scrollTop = div.scrollHeight;  
}


/*var socket = io.connect("http://172.16.105.194:6677",{'forceNew':true});

socket.on('messages',function(data){
   
    render(data)
})

function render(data){
   
    var html = data.map(function(message,index){
        console.log(message);
        return (
            `<div class="message">
                <strong>${message.nickname}</strong> dice:
                <span>${message.text}</span>
            </div>`
        );
    }).join(' ');
   var div = document.getElementById('messages')
    div.innerHTML = html;
    div.scrollTop = div.scrollHeight;
}

function add_message(e){
    var data = {
        nickname:document.getElementById('nickname').value,
        text:document.getElementById('text').value
    }

    document.getElementById('nickname').style.display = 'none';
    
    socket.emit('add-message',data);
    return false;

}*/