import express from "express"
import http from "http"
import { Server } from "socket.io"

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(express.static("public"))

app.get("/", (req, res) => {
  res.sendFile(__dirname + 'index.html')
})
let roomscurrent = []
const activeSockets = {}
io.on("connection", (socket) => {
  let validcnt = 0
  let roomname =""
  socket.on("roomvalidate",(roomno)=>{
    for (let j = 0; j < roomscurrent.length; j++) {
      if (roomscurrent[j].roomno==roomno) {
        validcnt=validcnt+1
        roomname=roomscurrent[j].roomname
      }
    }
    if (validcnt==0) {
      socket.emit("valid",false)
    }
    else{
      socket.emit("valid",{"validstate":true,"roomname":roomname}) // give roomname too.. 
    }
  })

  socket.on("joinroom", ({username,roomno,roomname}) => {
    socket.join(roomno)
    activeSockets[socket.id] = {username:username,roomno:roomno}
    io.to(roomno).emit("newuser",username)
    // only one time push.. for who created.. 
    let cnt = 0
    for (let i = 0; i < roomscurrent.length; i++) {
      if (roomscurrent[i].roomno==roomno) {
        cnt=cnt+1
      }
    }
    if (cnt==0) {
      roomscurrent.push({roomno,roomname,username}) 
    }
    console.log(roomscurrent)
    console.log(socket.id,"or",username ,"joined room", roomno, "having roomname as ",roomname)
  })
  socket.on("disconnect",()=>{
    let user = activeSockets[socket.id]
    if (user) {
      io.to(user.roomno).emit("userleft",user.username)
      delete activeSockets[socket.id]
    }
  })
  // array or json in params... ?
  socket.on("chatmessage", ({roomno,username,msg}) => {
    io.to(roomno).emit("message", {username,msg})
  })

})

// io.on("connection", (socket) => {
//   socket.on("joinroom", (roomno) => {
//     socket.join(roomno)
//     roomscurrent.push()
//     console.log(socket.id, "joined room", roomno)
//   })

//   socket.on("chatmessage", ({ room, msg }) => {
//     io.to(room).emit("message", {room,msg})
//   })
// })



server.listen(3000, () => {
  console.log('server running at http://localhost:3000');
});