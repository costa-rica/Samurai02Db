const { DataTypes } = require("sequelize");
const sequelize = require("./_connection");

const Message = sequelize.define("Message", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  content: {
    type: DataTypes.STRING,
    allowNull: false,
  },

});

module.exports = Message;
