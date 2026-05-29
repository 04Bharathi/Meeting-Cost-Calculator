const express = require("express");
const cors = require("cors");

const meetingRoutes = require("../routes/meetingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/meetings", meetingRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});