let params = new URLSearchParams(window.location.search)
let roomno = params.get("roomno")
let roomname = params.get("roomname")
// while validate give the roomname tooo in url 
let inpname = localStorage.getItem("yourname")
let textins = document.getElementById("textins")
let chatshere = document.getElementById("chatshere")
let roomnamehere = document.getElementById("roomnamehere").innerText=roomname
let roomnoshow=document.getElementById("roomnohere").innerText=roomno
console.log(roomno,inpname)
let timewhat
const socket = io()
socket.emit("joinroom",{
    username:inpname,
    roomno:roomno,
    roomname:roomname
})
socket.on("newuser",(username)=>{
    chatshere.innerHTML += `<div class="capsule">
      <div class="userjoin">${username} Joined</div>
  </div>`;
  scrollToBottom()
})
socket.on("userleft",(username)=>{
    chatshere.innerHTML += `<div class="capsule">
      <div class="userleave">${username} Left</div>
  </div>`
  scrollToBottom()
})
// for all user not just the current or joined ones..??
// chatshere.innerHTML=chatshere.innerHTML+`<div class="capsule">
//                 <div class="userjoin">${inpname} Joined</div>
//             </div>`

function sendmessage() {
    socket.emit("chatmessage",{
        roomno:roomno,
        username:inpname,
        msg:textins.value
    })
    textins.value=""
}
// function scrollToBottom() {
//     const chatContainer = document.querySelector('.cont'); 
//     chatContainer.scrollTo({
//         top: chatContainer.scrollHeight,
//         behavior: 'smooth' 
//     });
// }

function scrollToBottom() {
    setTimeout(() => { 
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
        const chatContainer = document.querySelector('.cont');
        if (chatContainer) {
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }
    }, 10);
}
// http://localhost:3000/chat.html?username=Prajwal%20Dongare&roomno=123456&roomname=humans_room
// use unique roomno while create room which does not match the present in currentroom means validate ..too

socket.on("message", ({username,msg}) => {
    // console.log(username,msg)
    timewhat = new Date().toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit', 
    hour12: true 
});
    // if username equals to inpname then its ougoining else incomming...
    if (username==inpname) {
        chatshere.innerHTML=chatshere.innerHTML+`<div class="outgoing">
                <div class="chat">
                    <div class="sendername">You</div>
                    <div class="chatcontent">${msg}</div>
                    <div class="timeout">${timewhat}</div>
                </div>
            </div>`
    }
    else{
        chatshere.innerHTML=chatshere.innerHTML+`<div class="incoming">
                <div class="chat">
                    <div class="sendername">${username}</div>
                    <div class="chatcontent">${msg}</div>
                    <div class="time">${timewhat}</div>
                </div>
            </div>`
    }

    scrollToBottom();
    
})


