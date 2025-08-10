const sequelize = require("./_connection");
const User = require("./User");
const Session = require("./Session");
const ContractSessionChat = require("./ContractSessionChat");

module.exports = {
  sequelize,
  User,
  Session,
  ContractSessionChat,
};
require("./_associations");
