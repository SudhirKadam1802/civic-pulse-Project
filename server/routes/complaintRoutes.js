const express = require("express");
const router = express.Router();
const complaintController = require("../controllers/complaintController");

router.get("/", complaintController.getAllComplaints);
router.get("/user", complaintController.getUserComplaints);
router.get("/:id", complaintController.getComplaintById);
router.patch("/:id", complaintController.updateComplaintStatus);
router.post("/", complaintController.createComplaint);


module.exports = router;