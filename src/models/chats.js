import { DataTypes } from "sequelize";
import { sequlize } from "../config/database.js";

const Chat = sequlize.define(
  "Chat",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    senderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    receiverId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    messageType: {
      type: DataTypes.STRING,
      defaultValue: "text",
    },
    readAt: {
      type: DataTypes.DATE,
      allowNull: true,
      default: DataTypes.NOW(),
    },
  },
  {
    tableName: "chats",
    indexes: [
      {
        fields: ["senderId", "receiverId"],
      },
      {
        fields: ["createdAt"],
      },
    ],
  }
);

export default Chat;
