
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Menampilkan halaman frontend
app.use(express.static(__dirname));

// Halaman utama
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Mengecek backend
app.get("/api/status", (req, res) => {
  res.json({
    status: "success",
    message: "Backend berhasil terhubung!"
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
