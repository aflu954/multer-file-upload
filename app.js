const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// uploads folder na thakle create kore nibe
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// kothay save hobe ar file er nam ki hobe
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  },
});

// shudhu image ar pdf allow korbo
const fileFilter = function (req, file, cb) {
  const allowed = /jpeg|jpg|png|gif|pdf/;
  const extOk = allowed.test(path.extname(file.originalname).toLowerCase());
  const mimeOk = allowed.test(file.mimetype);

  if (extOk && mimeOk) {
    cb(null, true);
  } else {
    cb(new Error("Only images (jpg, jpeg, png, gif) and pdf files are allowed"));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: fileFilter,
});

app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(uploadDir));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// single file upload
app.post("/upload/single", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "Please select a file" });
  }

  res.json({
    success: true,
    message: "File uploaded successfully",
    file: {
      originalName: req.file.originalname,
      savedAs: req.file.filename,
      size: req.file.size,
      url: "/uploads/" + req.file.filename,
    },
  });
});

// multiple file upload (max 5 ta)
app.post("/upload/multiple", upload.array("files", 5), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, message: "Please select at least one file" });
  }

  const files = req.files.map((f) => ({
    originalName: f.originalname,
    savedAs: f.filename,
    size: f.size,
    url: "/uploads/" + f.filename,
  }));

  res.json({
    success: true,
    message: files.length + " files uploaded successfully",
    files: files,
  });
});

// multer er error ar onno error handle
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    let message = err.message;
    if (err.code === "LIMIT_FILE_SIZE") message = "File size must be less than 5MB";
    if (err.code === "LIMIT_UNEXPECTED_FILE") message = "Too many files or wrong field name (max 5 files)";
    return res.status(400).json({ success: false, message: message });
  }

  if (err) {
    return res.status(400).json({ success: false, message: err.message });
  }

  next();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
