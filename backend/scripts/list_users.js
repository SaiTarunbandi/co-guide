const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

async function listUsers() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");
        const users = await User.find({}, 'email firstName password');
        console.log("Users found:", users.length);
        users.forEach(u => {
            console.log(`Email: ${u.email}, Password set: ${!!u.password}`);
        });
        process.exit(0);
    } catch (err) {
        console.error("Error:", err);
        process.exit(1);
    }
}

listUsers();
