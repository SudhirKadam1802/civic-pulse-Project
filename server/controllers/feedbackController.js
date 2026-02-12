const Feedback = require("../models/Feedback");
const Sentiment = require("sentiment");
const sentimentAnalyzer = new Sentiment();
const jwt = require("jsonwebtoken");

exports.submitFeedback = async (req, res) => {
  try {
    const { department, message } = req.body;

    // Validate required fields
    if (!department  || !message) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Extract user from token
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token" });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    const userId = decoded.id;

    // Analyze sentiment
    const sentimentResult = sentimentAnalyzer.analyze(message);
    const sentimentScore = sentimentResult.score;
    let sentimentLabel = "neutral";

    if (sentimentScore > 1) sentimentLabel = "positive";
    else if (sentimentScore < -1) sentimentLabel = "negative";

    // Store feedback
    const feedback = await Feedback.create({
      department,
      message,
      sentiment: sentimentLabel,
      sentimentScore,
      userId,
    });

    res.status(201).json({
      message: `Feedback submitted successfully.`,
      feedback,
    });
  } catch (error) {
    console.error("Error submitting feedback:", error);
    res.status(500).json({ message: "Server error while submitting feedback" });
  }
};


exports.getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find();

    const totalFeedback = feedbacks.length;

    const departments = new Set(feedbacks.map(item => item.department)).size;

    const averageSentiment =
      totalFeedback > 0
        ? Math.round(
          (feedbacks.reduce((sum, item) => sum + item.sentimentScore, 0) / totalFeedback) * 100
        )
        : 0;

    const activeComplaints = feedbacks.filter(item => item.sentiment === "negative").length;

    res.status(200).json({
      feedbacks,
      stats: {
        totalFeedback,
        departments,
        averageSentiment,
        activeComplaints
      }
    });
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getUserFeedbacks = async (req, res) => {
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
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ error: "Invalid or expired token" });
    }

    // Extract userId from token payload
    const userId = decoded.id || decoded._id;
    if (!userId) {
      return res.status(401).json({ error: "User ID not found in token" });
    }

    // Fetch feedbacks for this userId
    const feedbacks = await Feedback.find({ userId }).populate("userId", "name email");

    res.status(200).json(feedbacks);
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
    res.status(500).json({ error: "Failed to fetch user's feedbacks" });
  }
};