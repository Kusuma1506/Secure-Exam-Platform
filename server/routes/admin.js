const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Exam = require('../models/Exam');
const ExamSession = require('../models/ExamSession');
const AuditLog = require('../models/AuditLog');
const { authenticate, authorize } = require('../middleware/auth');
// Get dashboard statistics
router.get('/stats', authenticate, authorize('admin'), async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalFaculty = await User.countDocuments({ role: 'teacher' });
    const activeExams = await Exam.countDocuments({ isPublished: true });
    const completedExams = await ExamSession.countDocuments({ status: { $in: ['submitted', 'terminated', 'expired'] } });

    // Recent activities (last 10)
    const recentLogs = await AuditLog.find()
      .populate('actor', 'name role')
      .sort('-createdAt')
      .limit(10);

    const activities = recentLogs.map(log => ({
      id: log._id,
      type: log.severity === 'critical' ? 'alert' : log.resource === 'Exam' ? 'submission' : 'registration',
      title: log.action.replace(/\./g, ' '),
      subtitle: `${log.actor?.name || 'System'} modified ${log.resource}`,
      time: log.createdAt,
      details: log.details
    }));

    // Participation Trends (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const trends = await ExamSession.aggregate([
      { $match: { startedAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$startedAt" } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Pass vs Fail Ratio
    const passFail = await ExamSession.aggregate([
      { $match: { status: 'submitted' } },
      {
        $group: {
          _id: '$passed',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      stats: {
        totalStudents,
        totalFaculty,
        activeExams,
        completedExams
      },
      activities,
      trends,
      passFail: {
        pass: passFail.find(p => p._id === true)?.count || 0,
        fail: passFail.find(p => p._id === false)?.count || 0
      }
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard statistics.' });
  }
});

module.exports = router;
