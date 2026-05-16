const AuditLog = require('../models/AuditLog');

/**
 * Middleware to automatically log administrative and faculty actions
 * @param {string} action - The action being performed (e.g., 'exam.create')
 * @param {string} resource - The resource type (e.g., 'Exam')
 */
const auditLogMiddleware = (action, resource) => {
  return async (req, res, next) => {
    // We wrap the original res.send to log only on successful responses
    const originalSend = res.send;
    
    res.send = function (data) {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        try {
          const logData = {
            actor: req.user?._id,
            action,
            resource,
            resourceId: req.params.id || req.body.id || (JSON.parse(data)._id),
            details: {
              method: req.method,
              url: req.originalUrl,
              body: { ...req.body }, // Be careful with sensitive data in a real app
              params: req.params,
              query: req.query,
            },
            ipAddress: req.ip,
            userAgent: req.get('User-Agent'),
            status: 'success',
            severity: action.includes('delete') || action.includes('update') ? 'medium' : 'low',
          };

          // Remove sensitive fields from details.body
          if (logData.details.body.password) delete logData.details.body.password;
          if (logData.details.body.token) delete logData.details.body.token;

          // Fire and forget logging
          AuditLog.create(logData).catch(err => console.error('Audit Log Error:', err));
        } catch (e) {
          // Silent fail for logging errors to not break the main request
        }
      }
      return originalSend.apply(res, arguments);
    };
    
    next();
  };
};

module.exports = auditLogMiddleware;
