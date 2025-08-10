const { DataTypes } = require("sequelize");
const sequelize = require("./_connection");

const ContractSessionChat = sequelize.define("ContractSessionChat", {
  sessionId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = ContractSessionChat;
