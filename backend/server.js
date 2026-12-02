import express from "express";
import { connectDB } from "./db.js";
import listingRoutes from "./routes/listingRoutes.js";
import dns from "dns";
dns.setServers(["8.8.8.8","8.8.4.4"]);
const app = express();

// ========== MIDDLEWARE ==========
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});
app.use(express.json());

// ========== ROUTES ==========
app.get("/", (req, res) => {
    res.send("Welcome to ebd bnb");
});
app.use("/api/listings", listingRoutes);

// ========== START ==========
console.log("Current directory:", process.cwd());
console.log("Mongo URI loaded:", process.env.MONGO_URI ? "YES" : "NO");

await connectDB();
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
