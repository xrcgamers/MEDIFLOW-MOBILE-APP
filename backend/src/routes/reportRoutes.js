const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const os = require("os");

const {
  createReport,
  getReportByTrackingCode,
} = require("../controllers/reportController");

const {
  trackIncident,
  addPublicFollowUpNote,
} = require("../controllers/publicTrackingController");

const router = express.Router();

// Use writable temporary storage
const uploadDir = path.join(os.tmpdir(), "uploads");

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname || "") || ".jpg";
    const fileName = `incident-${Date.now()}${extension}`;

    cb(null, fileName);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 8 * 1024 * 1024,
  },
});

router.post("/", upload.single("photo"), createReport);
router.get("/track", trackIncident);
router.post("/track", trackIncident);
router.get("/:trackingCode", getReportByTrackingCode);
router.post("/:trackingCode/follow-up", addPublicFollowUpNote);

module.exports = router;
