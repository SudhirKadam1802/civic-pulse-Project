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
      const secret = process.env.JWT_SECRET || 'dev_jwt_secret';
      decoded = jwt.verify(token, secret);
    } catch (err) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    const userId = decoded.id;

    // Analyze sentiment
    const sentimentResult = sentimentAnalyzer.analyze(message);
    const sentimentScore = sentimentResult.score;
    // Treat any positive score as positive and any negative score as negative
    // (0 is neutral). This is more intuitive than the previous ±1 threshold.
    let sentimentLabel = "neutral";
    if (sentimentScore > 0) sentimentLabel = "positive";
    else if (sentimentScore < 0) sentimentLabel = "negative";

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

    // Compute an average sentiment normalized to -100..100.
    // Sentiment scores from the `sentiment` library can be outside [-1,1],
    // so we normalize by the maximum absolute score present to keep the
    // reported average in a consistent percentage range.
    let averageSentiment = 0;
    if (totalFeedback > 0) {
      const sum = feedbacks.reduce((s, item) => s + item.sentimentScore, 0);
      const maxAbs = Math.max(...feedbacks.map((f) => Math.abs(f.sentimentScore)), 1);
      averageSentiment = Math.round((sum / totalFeedback / maxAbs) * 100);
    }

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

    // Fetch feedbacks for this userId
    const feedbacks = await Feedback.find({ userId }).populate("userId", "name email");

    res.status(200).json(feedbacks);
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
    res.status(500).json({ error: "Failed to fetch user's feedbacks" });
  }
};