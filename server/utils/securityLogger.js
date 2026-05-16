const AuditLog = require('../models/AuditLog');

/**
 * Manual security event logger
 */
const logSecurityEvent = async ({
  actor,
  action,
  resource,
  resourceId,
  details,
  status = 'success',
  severity = 'low',
  req,
}) => {
  try {
    const log = {
      actor,
      action,
      resource,
      resourceId,
      details,
      status,
      severity,
      ipAddress: req?.ip,
      userAgent: req?.get('User-Agent'),
    };

    await AuditLog.create(log);
  } catch (err) {
    console.error('Manual Security Log Error:', err);
  }
};

module.exports = { logSecurityEvent };
