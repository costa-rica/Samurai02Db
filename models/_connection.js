const { Sequelize } = require("sequelize");
const path = require("path");
console.log("---- in _connection.js ----");
console.log(process.env.PATH_DATABASE);
console.log(process.env.NAME_DB);

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(process.env.PATH_DATABASE, process.env.NAME_DB), // Database file location
  logging: false, // Disable logging
});

console.log(
  `database location: ${path.join(
    process.env.PATH_DATABASE,
    process.env.NAME_DB
  )}`
);
module.exports = sequelize;
