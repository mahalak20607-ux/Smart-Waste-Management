const WasteReport = require("../models/WasteReport");

// Create a new waste report
const createReport = async (req, res) => {
    try {
        const { area, landmark, description, wasteType } = req.body;

        if (!area || !landmark || !description || !wasteType) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        const report = await WasteReport.create({
            area,
            landmark,
            description,
            wasteType,
            reportedBy: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Waste report submitted successfully",
            data: report
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get reports submitted by logged-in user
const getMyReports = async (req, res) => {
    try {
        const reports = await WasteReport.find({
            reportedBy: req.user._id
        }).sort({ date: -1 });

        res.status(200).json({
            success: true,
            count: reports.length,
            data: reports
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Get all waste reports
const getAllReports = async (req, res) => {
    try {
        const reports = await WasteReport.find()
            .populate("reportedBy", "name email")
            .sort({ date: -1 });

        res.status(200).json({
            success: true,
            count: reports.length,
            data: reports
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Update report status
const updateReportStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const allowedStatuses = ["Reported", "In Progress", "Collected"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid report status"
            });
        }

        const report = await WasteReport.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Waste report not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Report status updated successfully",
            data: report
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createReport,
    getMyReports,
    getAllReports,
    updateReportStatus
};
