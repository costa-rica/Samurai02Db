const sequelize = require("./_connection");
const User = require("./User");

module.exports = {
  sequelize,
  User,
};
require("./_associations");
