const express = require("express");
const router = express.Router();

const {
    createReport,
    getMyReports,
    updateMyReport,
    deleteMyReport,
    getAllReports,
    updateReportStatus,
    adminDeleteReport,
    getCollectionLog
} = require("../controllers/reportController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// User routes
router.post("/", protect, createReport);
router.get("/my-reports", protect, getMyReports);
router.put("/:id", protect, updateMyReport);
router.delete("/:id", protect, deleteMyReport);

// Admin routes
router.get("/", protect, adminOnly, getAllReports);
router.get("/collected", protect, adminOnly, getCollectionLog);
router.put("/:id/status", protect, adminOnly, updateReportStatus);
router.delete("/admin/:id", protect, adminOnly, adminDeleteReport);

module.exports = router;
