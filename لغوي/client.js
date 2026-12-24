const socket = io();
let activeRoom = null;

function joinRoom(roomId) {
  activeRoom = roomId;
  document.getElementById("history").replaceChildren();
  socket.emit("join", roomId);
}

function addMessage(text) {
  const message = document.createElement("div");
  message.className = "msg";
  message.textContent = text;

  const history = document.getElementById("history");
  history.appendChild(message);
  history.scrollTop = history.scrollHeight;
}

socket.on("connect", () => {
  if (activeRoom) socket.emit("join", activeRoom);
});

socket.on("message", ({ text }) => {
  addMessage(text);
});

document.getElementById("sendForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const input = document.getElementById("message");
    const text = input.value.trim();

    if (!text || !activeRoom || !socket.connected) return;

    socket.emit("message", {
      room: activeRoom,
      text
    });

    input.value = "";
  });