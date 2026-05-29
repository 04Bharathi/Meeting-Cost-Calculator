const calculateCost = (
  duration,
  attendees
) => {

  const totalHourlyCost =
    attendees.reduce(
      (sum, attendee) =>
        sum +
        Number(attendee.hourlyCost || 0),
      0
    );

  return totalHourlyCost * (duration / 60);
};

const generateRecommendation = (
  agenda,
  totalCost
) => {

  const text =
    agenda.toLowerCase().trim();

  if (agenda.trim().length < 15) {
    return "Please provide a more detailed agenda.";
  }

  if (totalCost > 5000) {
    return "Very expensive meeting. Strongly consider reducing attendees.";
  }

  if (totalCost > 2000) {
    return "High-cost meeting. Consider reducing attendees or shortening the duration.";
  }

  if (
    text.includes("status") ||
    text.includes("update")
  ) {
    return "Consider sharing updates asynchronously via email or chat.";
  }

  return "Meeting appears worthwhile.";
};

const calculateScore = (
  agenda,
  totalCost
) => {

  let score = 100;

  if (agenda.trim().length < 15) {
    score -= 30;
  }

  if (totalCost > 2000) {
    score -= 20;
  }

  if (totalCost > 5000) {
    score -= 30;
  }

  return Math.max(score, 0);
};

module.exports = {
  calculateCost,
  generateRecommendation,
  calculateScore
};