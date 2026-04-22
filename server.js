const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/mernApp")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
app.use("/todos", require("./routes/todo"));
app.use("/posts", require("./routes/post"));
app.use("/auth", require("./routes/auth"));

app.listen(5000, () => {
console.log("Server running on port 5000");
});
