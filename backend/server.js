
const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config({
    path: path.resolve(__dirname, ".env")
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Uploaded files
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);
// STUDENT 1 - AUTHENTICATION AND USER MANAGEMENT

app.use(
    "/api/auth",
    require("./routes/authRoutes")
);

app.use(
    "/api/users",
    require("./routes/userRoutes")
);

// STUDENT 2
app.use(
    "/api/appointments",
    require("./modules/student2/routes/appointmentRoutes")
);

app.use(
    "/api/dashboard",
    require("./modules/student2/routes/dashboardRoutes")
);

app.use(
    "/api/reports",
    require("./modules/student2/routes/reportsRoutes")
);

// STUDENT 3
app.use(
    "/api/visits",
    require("./modules/student3/routes/visitRoutes")
);

app.use(
    "/api/diagnoses",
    require("./modules/student3/routes/diagnosisRoutes")
);

app.use(
    "/api/prescriptions",
    require("./modules/student3/routes/prescriptionRoutes")
);

app.use(
    "/api/labreports",
    require("./modules/student3/routes/labReportRoutes")
);

app.use(
    "/api/medicine",
    require("./modules/student3/routes/medicineRoutes")
);

// STUDENT 4
app.use(
    "/api/patients",
    require("./modules/student4/routes/patients")
);

app.use(
    "/api/doctors",
    require("./modules/student4/routes/doctors")
);

app.use(
    "/api/appointments-v2",
    require("./modules/student4/routes/appointments")
);

app.use(
    "/api/billing",
    require("./modules/student4/routes/billing")
);

// Home
app.get("/", (req, res) => {
    res.json({
        message: "Hospital EMR Backend Running Successfully"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({ status: "OK" });
});

// Not found
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found"
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(
            `Hospital EMR Server running on port ${PORT}`
        );
    });
}

module.exports = app;
