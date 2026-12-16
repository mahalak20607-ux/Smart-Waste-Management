const express = require("express");
const router = express.Router();

const {
    createReport,
    getMyReports,
    getAllReports,
    updateReportStatus
} = require("../controllers/reportController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// User routes
router.post("/", protect, createReport);
router.get("/my-reports", protect, getMyReports);

// Admin routes
router.get("/", protect, adminOnly, getAllReports);
router.put("/:id/status", protect, adminOnly, updateReportStatus);

module.exports = router;
