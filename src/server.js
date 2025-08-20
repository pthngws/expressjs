const express = require("express");
const bodyParser = require("body-parser");
const viewEngine = require("../src/config/viewEngine.js");
const initWebRoutes = require("../src/routers/web.js");
const connectDB = require("./config/configdb.js");

require('dotenv').config();

let app = express();


app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

viewEngine(app);
initWebRoutes(app);

connectDB();

let port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log("Backend Nodejs is runing on the port : " + port)
})