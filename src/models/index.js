import sequelize from "../config/database.js";
import User from "./User.js";
import Chat from "./Chat.js";

// Define associations
User.hasMany(Chat, {
  foreignKey: "senderId",
  as: "sentMessages",
});

User.hasMany(Chat, {
  foreignKey: "receiverId",
  as: "receivedMessages",
});

Chat.belongsTo(User, {
  foreignKey: "senderId",
  as: "sender",
});

Chat.belongsTo(User, {
  foreignKey: "receiverId",
  as: "receiver",
});

const models = {
  User,
  Chat,
  sequelize,
};

export { sequelize, models };
export default models;
