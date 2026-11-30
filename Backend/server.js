const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const routes = require("./routes");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/userDB")
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.log("MongoDB error:", err));

app.use("/", routes);

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
