const express = require('express');
const AuditLog = require('../models/AuditLog');
const { authenticate, authorize } = require('../middleware/auth');
const router = express.Router();

// Get audit logs with filters
router.get('/', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const { 
      action, 
      resource, 
      actorId, 
      startDate, 
      endDate, 
      severity,
      limit = 50,
      skip = 0
    } = req.query;

    const query = {};
    if (action) query.action = action;
    if (resource) query.resource = resource;
    if (actorId) query.actor = actorId;
    if (severity) query.severity = severity;
    
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const logs = await AuditLog.find(query)
      .populate('actor', 'name email role')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await AuditLog.countDocuments(query);

    res.json({ logs, total, limit, skip });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch audit logs' });
  }
});

module.exports = router;
