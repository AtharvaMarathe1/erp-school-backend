require("dotenv").config();
require("colors");

const http = require("http");
const app = require("./app/app");
require("./config/dbConnect");

const port = process.env.PORT || 3001;

const server = http.createServer(app);

server.listen(port, () => {
  console.log(`server is running on port : ${port}`.black.bgGreen.bold);
});