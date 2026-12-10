
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Website Pemweb1 berhasil berjalan!");
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "success",
    message: "Backend berhasil terhubung!"
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
