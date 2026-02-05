import { getChats, registerChat } from "../Controller/chatController.js";

export const socketChatRouter = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Move all socket events inside the connection callback
    socket.on("create_chat", async (data) => {
      await registerChat(data, socket);
    });

    socket.on("get_chat", async (data) => {
      await getChats(data, socket);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};
