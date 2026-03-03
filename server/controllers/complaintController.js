const Complaint = require("../models/Complaint");
const jwt = require("jsonwebtoken");


exports.getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find().populate("userId", "name email");
        res.status(200).json(complaints);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch complaints" });
    }
};

exports.getUserComplaints = async (req, res) => {
    try {
        // Get authorization header
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ error: "Authorization token missing" });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        // Verify and decode token
        let decoded;
        try {
            const secret = process.env.JWT_SECRET || 'dev_jwt_secret';
            decoded = jwt.verify(token, secret);
        } catch (err) {
            return res.status(401).json({ error: "Invalid or expired token" });
        }

        // Extract userId from token payload
        const userId = decoded.id || decoded._id;
        if (!userId) {
            return res.status(401).json({ error: "User ID not found in token" });
        }

        // Fetch complaints for this userId
        const complaints = await Complaint.find({ userId }).populate("userId", "name email");

        res.status(200).json(complaints);
    } catch (error) {
        console.error("Error fetching complaints:", error);
        res.status(500).json({ error: "Failed to fetch user's complaints" });
    }
};


exports.getComplaintById = async (req, res) => {
    const { id } = req.params;
    try {
        const complaint = await Complaint.findById(id).populate("userId", "name email");
        if (!complaint) {
            return res.status(404).json({ error: "Complaint not found" });
        }
        res.status(200).json(complaint);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch complaint" });
    }
};

exports.updateComplaintStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!["received", "processing", "completed"].includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
    }

    try {
        const complaint = await Complaint.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );
        if (!complaint) {
            return res.status(404).json({ error: "Complaint not found" });
        }
        res.status(200).json(complaint);
    } catch (error) {
        res.status(500).json({ error: "Failed to update status" });
    }
};


exports.createComplaint = async (req, res) => {
    const { department, message } = req.body;

    // Extract userId from token
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Authorization token missing" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const secret = process.env.JWT_SECRET || 'dev_jwt_secret';
        const decoded = jwt.verify(token, secret);
        const userId = decoded.id || decoded._id;

        if (!department || !message) {
            return res.status(400).json({ error: "Department and message are required" });
        }

        const newComplaint = await Complaint.create({
            userId,
            department,
            message,
        });

        res.status(201).json({ complaint: newComplaint });
    } catch (error) {
        console.error("Error creating complaint:", error);
        res.status(500).json({ error: "Failed to create complaint" });
    }
};

