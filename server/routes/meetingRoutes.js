const express = require("express");

const {
  calculateMeetingCost,
  getRecommendation
} = require("../controllers/meetingController");

const router = express.Router();

router.post("/calculate", calculateMeetingCost);
router.post("/recommendation", getRecommendation);

module.exports = router;