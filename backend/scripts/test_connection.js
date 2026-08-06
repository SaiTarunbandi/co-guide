const mongoose = require("mongoose");
require("dotenv").config();

console.log("Testing connection...");
const uri = process.env.MONGO_URI;
console.log("URI found:", !!uri);

if (!uri) process.exit(1);

mongoose.connect(uri)
    .then(() => {
        console.log("Connected!");
        process.exit(0);
    })
    .catch(err => {
        console.error("Connection failed:", err);
        process.exit(1);
    });
