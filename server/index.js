const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./config/db");
const locationRouter = require("./routes/location-router");
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
db.on("error", console.error.bind(console, "MongoDB connection error:"));
app.use("/api", [locationRouter]);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
