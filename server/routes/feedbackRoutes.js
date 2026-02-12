const express = require("express");
const router = express.Router();
const {
submitFeedback,getAllFeedbacks,getUserFeedbacks
} = require("../controllers/feedbackController");

router.post("/", submitFeedback);
router.get("/", getAllFeedbacks);
router.get("/user", getUserFeedbacks);

module.exports = router;
