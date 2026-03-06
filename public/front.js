let inputs = document.querySelectorAll(".codeinp")
let display = document.getElementById("display")
let yourname = localStorage.getItem("yourname")
let roomno

const socket = io()

let create = document.getElementById("create")
create.addEventListener("click", () => {
    window.location.href = `/create.html`
})

inputs.forEach((input, index) => {
    input.addEventListener("input", (e) => {

        if (index == inputs.length - 1 && input.value) {
            roomno = Array.from(inputs).map(input => input.value).join("")
            console.log(roomno)
            // how do i add a room name when user just connect to room created by anothoer person

            socket.emit("roomvalidate", roomno)
            socket.on("valid", ({validstate,roomname}) => {
                if (validstate == true) {
                    console.log("Room exists !")
                    if (yourname == null || yourname == undefined || yourname == "") {
                        window.location.href = `/name.html?roomno=${roomno}&roomname=${roomname}`
                    }
                    else {
                        // window.location.href = `/chat.html?room=${roomno}`
                        window.location.href = `/chat.html?roomno=${roomno}&name=${yourname}&roomname=${roomname}`
                    }

                }
                else {
                    console.log("Room dne")
                    display.innerText="Room Does Not Exists !"
                }
            })

            console.log(yourname)



            // socket.emit("joinroom", roomno)
            // socket.emit("chatmessage", {
            //     room: roomno,
            //     msg: "Hello socket user here"
            // })



        }
        if (e.target.value && index < inputs.length - 1) {
            inputs[index + 1].focus()
        }
    })

    input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !input.value && index > 0) {
            inputs[index - 1].focus()
        }
    })
})


socket.on("message", ({ room, msg }) => {
    display.innerHTML = display.innerHTML + `${msg} from room no ${room}`
})