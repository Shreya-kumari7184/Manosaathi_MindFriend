// const express = require('express');
// const Assessment = require('../models/Assessment');
// const { protect } = require('../middleware/auth');

// const router = express.Router();

// // PHQ-9 questions
// const PHQ9_QUESTIONS = [
//   "Little interest or pleasure in doing things",
//   "Feeling down, depressed, or hopeless",
//   "Trouble falling or staying asleep, or sleeping too much",
//   "Feeling tired or having little energy",
//   "Poor appetite or overeating",
//   "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
//   "Trouble concentrating on things, such as reading the newspaper or watching television",
//   "Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
//   "Thoughts that you would be better off dead or of hurting yourself in some way"
// ];

// // GAD-7 questions
// const GAD7_QUESTIONS = [
//   "Feeling nervous, anxious, or on edge",
//   "Not being able to stop or control worrying",
//   "Worrying too much about different things",
//   "Trouble relaxing",
//   "Being so restless that it is hard to sit still",
//   "Becoming easily annoyed or irritable",
//   "Feeling afraid, as if something awful might happen"
// ];

// // GHQ-12 questions
// const GHQ12_QUESTIONS = [
//   "Been able to concentrate on whatever you're doing?",
//   "Lost much sleep over worry?",
//   "Felt that you are playing a useful part in things?",
//   "Felt capable of making decisions about things?",
//   "Felt constantly under strain?",
//   "Felt you couldn't overcome your difficulties?",
//   "Been able to enjoy your normal day-to-day activities?",
//   "Been able to face up to your problems?",
//   "Been feeling unhappy or depressed?",
//   "Been losing confidence in yourself?",
//   "Been thinking of yourself as a worthless person?",
//   "Been feeling reasonably happy, all things considered?"
// ];

// // Get assessment questions
// router.get('/questions/:type', protect, (req, res) => {
//   const { type } = req.params;
//   let questions = [];

//   switch (type) {
//     case 'phq-9':
//       questions = PHQ9_QUESTIONS.map((text, index) => ({ 
//         id: index + 1, 
//         text 
//       }));
//       break;
//     case 'gad-7':
//       questions = GAD7_QUESTIONS.map((text, index) => ({ 
//         id: index + 1, 
//         text 
//       }));
//       break;
//     case 'ghq-12':
//       questions = GHQ12_QUESTIONS.map((text, index) => ({ 
//         id: index + 1, 
//         text 
//       }));
//       break;
//     default:
//       return res.status(400).json({ 
//         success: false, 
//         message: 'Invalid assessment type' 
//       });
//   }

//   res.json({ 
//     success: true, 
//     data: questions 
//   });
// });

// // Submit assessment results
// router.post('/submit', protect, async (req, res) => {
//   try {
//     const { type, responses } = req.body;
//     const userId = req.user._id;

//     // Calculate total score
//     const totalScore = responses.reduce((sum, response) => sum + response.value, 0);

//     // Determine severity based on assessment type and score
//     let severity;
//     switch (type) {
//       case 'phq-9':
//         if (totalScore >= 20) severity = 'severe';
//         else if (totalScore >= 15) severity = 'moderate';
//         else if (totalScore >= 10) severity = 'mild';
//         else severity = 'minimal';
//         break;
//       case 'gad-7':
//         if (totalScore >= 15) severity = 'severe';
//         else if (totalScore >= 10) severity = 'moderate';
//         else if (totalScore >= 5) severity = 'mild';
//         else severity = 'minimal';
//         break;
//       case 'ghq-12':
//         if (totalScore >= 20) severity = 'severe';
//         else if (totalScore >= 15) severity = 'moderate';
//         else if (totalScore >= 8) severity = 'mild';
//         else severity = 'minimal';
//         break;
//     }

//     // Save assessment
//     const assessment = await Assessment.create({
//       userId,
//       type,
//       scores: { total: totalScore },
//       responses,
//       severity
//     });

//     res.json({
//       success: true,
//       data: {
//         totalScore,
//         severity,
//         assessmentId: assessment._id
//       }
//     });

//   } catch (error) {
//     console.error('Assessment submission error:', error);
//     res.status(500).json({ 
//       success: false, 
//       message: 'Server error during assessment submission' 
//     });
//   }
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const Assessment = require("../models/Assessment");

// POST /api/assessments/:type → save new assessment
router.post("/:type", async (req, res) => {
  try {
    const { type } = req.params; // phq-9 | gad-7 | ghq
    const { userId, responses, score } = req.body;

    if (!userId || !Array.isArray(responses)) {
      return res.status(400).json({ message: "userId and responses are required" });
    }

    // Normalize assessmentType label
    let assessmentType = "";
    switch (type?.toLowerCase()) {
      case "phq-9":
        assessmentType = "PHQ-9";
        break;
      case "gad-7":
        assessmentType = "GAD-7";
        break;
      case "ghq":
        assessmentType = "GHQ";
        break;
      default:
        return res.status(400).json({ message: "Invalid assessment type" });
    }

    const totalScore = typeof score === "number" ? score : responses.reduce((sum, n) => sum + (Number(n) || 0), 0);

    const created = await Assessment.create({
      userId,
      assessmentType,
      responses,
      score: totalScore,
    });

    res.status(201).json(created);
  } catch (error) {
    console.error("Error saving assessment:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/assessments/user/:id → user's past assessments
router.get("/user/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const records = await Assessment.find({ userId: id }).sort({ createdAt: -1 });
    res.json(records);
  } catch (error) {
    console.error("Error fetching assessments:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
