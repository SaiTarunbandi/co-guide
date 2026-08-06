const axios = require("axios");

async function testLogin() {
    try {
        console.log("Testing ping...");
        const ping = await axios.post("http://localhost:5000/api/ping");
        console.log("Ping response:", ping.data);

        console.log("Testing login with dummy data...");
        const response = await axios.post("http://localhost:5000/api/auth/login", {
            email: "test@example.com",
            password: "password123"
        });
        console.log("Login response:", response.data);
    } catch (err) {
        if (err.response) {
            console.log("Login failed with status:", err.response.status);
            console.log("Error data:", err.response.data);
        } else {
            console.log("Error message:", err.message);
        }
    }
}

testLogin();
