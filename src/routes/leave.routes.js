const express = require("express");
const prisma = require("../config/db");
const { authenticateToken } = require("../middleware/auth");
const { triageLeave } = require("../services/aiService");

const router = express.Router();

router.post("/apply", authenticateToken, async (req, res) => {
  try {
    const {
      type,
      startDate,
      endDate,
      reason,
    } = req.body;

    if (!type || !startDate || !endDate || !reason) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }

    if (endDate < startDate) {
      return res.status(400).json({
        error: "End date cannot be before start date",
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        id: req.user.userId,
      },
      include: {
        profile: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        error: "Employee not found",
      });
    }

    // AI ANALYSIS
    const aiDecision = await triageLeave({
      employeeId: user.employeeId,
      type,
      startDate,
      endDate,
      reason,
    });

    // HR remains final decision maker
    const leave = await prisma.leaveRequest.create({
      data: {
        userId: user.id,
        type,
        startDate,
        endDate,
        reason,
        status: "PENDING",

        aiSummary:
          aiDecision?.summary || null,

        aiCategory:
          aiDecision?.category || null,

        aiUrgency:
          aiDecision?.urgency || "Medium",

        aiRecommendation:
          aiDecision?.recommended_action ||
          "Review-Manually",

        aiConfidenceScore:
          aiDecision?.confidence_score || null,

        aiRiskFactors:
          aiDecision?.risk_factors
            ? JSON.stringify(aiDecision.risk_factors)
            : "[]",

        aiSuggestedComment:
          aiDecision?.suggested_hr_comment ||
          null,
      },
    });

    res.status(201).json({
      message: "Leave submitted for HR review",
      leave,
      aiTriage: aiDecision,
    });

  } catch (err) {
    console.error("Leave application error:", err);

    res.status(500).json({
      error: err.message,
    });
  }
});


router.get(
  "/my-leaves",
  authenticateToken,
  async (req, res) => {
    try {
      const leaves =
        await prisma.leaveRequest.findMany({
          where: {
            userId: req.user.userId,
          },
          orderBy: {
            createdAt: "desc",
          },
        });

      res.json(leaves);

    } catch (err) {
      res.status(500).json({
        error: err.message,
      });
    }
  }
);


module.exports = router;
