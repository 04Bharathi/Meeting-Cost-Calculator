const {
  calculateCost,
  generateRecommendation,
  calculateScore
} = require("../services/meetingService");

const calculateMeetingCost = (req, res) => {
  try {
    const { duration, attendees } = req.body;

    const totalCost = calculateCost(
      duration,
      attendees
    );

    res.status(200).json({
      success: true,
      totalCost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getRecommendation = (req, res) => {
  try {
    const { agenda, totalCost } = req.body;

    const recommendation =
      generateRecommendation(
        agenda,
        totalCost
      );

      const score =
      calculateScore(
        agenda,
        totalCost
      );

    res.status(200).json({
      success: true,
      recommendation, 
      score
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  calculateMeetingCost,
  getRecommendation
};