require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT;
require("./config/db.config")

app.use(express.json());
app.use("/api", require("./routes/index"))



app.listen(PORT,(err) => {
    if (err) {
        console.log("err ", err);
        return false;
    }
    console.log("server is started");
    
})