require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = require("./src/app");
const ConnectDB = require("./src/database/db");

async function startServer() {
    try {
        await ConnectDB();
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log("Server running on " + PORT);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

startServer();