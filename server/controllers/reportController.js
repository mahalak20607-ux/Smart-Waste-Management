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

// Get logged-in user's reports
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

// User: Edit own report only while Reported
const updateMyReport = async (req, res) => {
    try {
        const { area, landmark, description, wasteType } = req.body;

        const report = await WasteReport.findOne({
            _id: req.params.id,
            reportedBy: req.user._id
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }

        if (report.status !== "Reported") {
            return res.status(400).json({
                success: false,
                message: "Only Reported reports can be edited"
            });
        }

        if (!area || !landmark || !description || !wasteType) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        report.area = area;
        report.landmark = landmark;
        report.description = description;
        report.wasteType = wasteType;

        await report.save();

        res.status(200).json({
            success: true,
            message: "Report updated successfully",
            data: report
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// User: Delete own report only while Reported
const deleteMyReport = async (req, res) => {
    try {
        const report = await WasteReport.findOne({
            _id: req.params.id,
            reportedBy: req.user._id
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }

        if (report.status !== "Reported") {
            return res.status(400).json({
                success: false,
                message: "Only Reported reports can be deleted"
            });
        }

        await report.deleteOne();

        res.status(200).json({
            success: true,
            message: "Report deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Get all reports with optional filters
const getAllReports = async (req, res) => {
    try {
        const filter = {};

        if (req.query.status) {
            filter.status = req.query.status;
        }

        if (req.query.wasteType) {
            filter.wasteType = req.query.wasteType;
        }

        const reports = await WasteReport.find(filter)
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

// Admin: Delete any report
const adminDeleteReport = async (req, res) => {
    try {
        const report = await WasteReport.findByIdAndDelete(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Waste report not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Report deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Collection log (all collected reports)
const getCollectionLog = async (req, res) => {
    try {
        const reports = await WasteReport.find({
            status: "Collected"
        })
            .populate("reportedBy", "name email")
            .sort({ updatedAt: -1 });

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

module.exports = {
    createReport,
    getMyReports,
    updateMyReport,
    deleteMyReport,
    getAllReports,
    updateReportStatus,
    adminDeleteReport,
    getCollectionLog
};
