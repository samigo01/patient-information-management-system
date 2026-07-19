require("dotenv").config();

const express = require('express');

//Cross Origin Resource Sharing to Connect different ports in frontend and backend
const cors = require("cors");

const pool = require("./config/db");

const patientRoutes = require('./routes/patientRoutes');

const app = express();

//Enabling cors
app.use(cors());

//Middleware to read the JSON file
app.use(express.json());

//Using process.env.PORT makes your app deployment-ready while still defaulting to 3000
const PORT = process.env.PORT || 3000;

//Test Database Connection
pool.connect()
    .then(() => {
        console.log("Connected to PostgreSQL Database Successfully");
    })
    .catch((err) => {
        console.error("Database Connection Failed: " ,err.message);
    });

//Home Routing
app.get("/", (req,res) => {
    res.send("Patient Information Management System API is running....");
});

//Patient Routing
app.use("/api/patients", patientRoutes);

//Start Server
app.listen(PORT, () => {
    console.log(`Server is Running on PORT ${PORT}`);
});