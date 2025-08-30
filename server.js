const express = require("express");
const bodyParser = require("body-parser");
const multer = require("multer");
const cors = require("cors");
const app = express();
const port = 3000;
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
const upload = multer({ dest: "uploads/" });
app.post("/submit", upload.single("profile"), (req, res) => {
  console.log("Form Data Received:");
  console.log(req.body);
  if (req.file) {
    console.log("Uploaded File:", req.file);
  }
  res.send("Form submitted successfully! Check server console for details.");
});
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
