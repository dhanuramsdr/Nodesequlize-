import { Server } from "socket.io";
import { socketChatRouter } from "../router/chatRouter.js";

let io;

export const socketConnect = (server) => {
  try {
    io = new Server(server, {
      cors: {
        origin: "*",
      },
    });

    socketChatRouter(io);
    return io;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getIo = () => {
  return io;
};
