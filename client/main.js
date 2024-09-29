var socket = io.connect('http://172.16.105.194:6677',{'forceNew':true});

socket.on('messages',function(data){
    // console.log(data);
    render(data)
})

function render(data){
    // console.log(data);
    // data.forEach(element => {
    //     console.log(element);
    //    var html =  `<div class="message>
    //             <strong>${element.nickname}</strong>
    //             <span>${element.text}</span>
    //     </div>`
    //     document.getElementById('messages').innerHTML = html;
    // });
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

}