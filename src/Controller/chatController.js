import Chat from "../models/chats.js";

export const registerChat = async (data, socket) => {
  try {
    const { senderId, receiverId, message, messageType } = data;
    const result = await Chat.create({
      senderId,
      receiverId,
      message,
      messageType,
    });
    if (!result) {
      socket.emit("chat_error", { message: "chat error" });
    }

    socket.emit("create_chat", {
      message: "data received",
    });
  } catch (error) {
    console.log(error);
    socket.emit("chat_error", {
      error: "error for create",
    });
  }
};

export const getChats = async (data, socket) => {
  try {
    const { senderId, receiverId } = data;
    const Chats = await Chat.findAll({
      where: {
        senderId: senderId,
        receiverId: receiverId,
      },
      order: [["createdAt", "ASC"]],
    });
    socket.emit("chat_list", {
      data: Chats,
    });
  } catch (error) {
    console.log(error);

    socket.emit("chat_error", {
      error: "fail to chat",
    });
  }
};
