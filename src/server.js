import express from "express";
import cors from "cors";
import http from "http";
import { sequlize } from "./config/database.js";
import { allRouter } from "./router/allRouter.js";
import { socketConnect } from "./service/SocketService.js";

const app = express();
const server = http.createServer(app);
app.use(cors());
app.use(express.json());

app.use("/api/v1/", allRouter);

const io = socketConnect(server);
app.set("io", io);

const startServer = async () => {
  try {
    await sequlize.authenticate();

    await sequlize.sync({ force: false });

    server.listen(process.env.PORT, () => {
      console.log("server started");
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();
