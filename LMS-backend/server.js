const express = require("express");
const cors = require("cors");
require("dotenv").config();

const teacherRoutes = require("./routes/teacherRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Mount teacher routes
app.use("/api/teacher", teacherRoutes);

// Health check route
app.get("/", (req, res) => {
  res.send("LMS Backend Running");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
