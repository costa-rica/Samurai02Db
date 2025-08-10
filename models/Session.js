const { DataTypes } = require("sequelize");
const sequelize = require("./_connection");

const Session = sequelize.define("Session", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

});

module.exports = Session;
