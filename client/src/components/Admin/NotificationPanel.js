import React, { useState, useEffect } from 'react';
import { Bell, Shield, AlertCircle, Info, X } from 'lucide-react';

const NotificationPanel = ({ isOpen, onClose, notifications, setNotifications }) => {
  if (!isOpen) return null;

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'violation:live': return <AlertCircle className="text-danger" size={18} />;
      case 'security': return <Shield className="text-warn" size={18} />;
      default: return <Info className="text-info" size={18} />;
    }
  };

  return (
    <div className="notification-panel fade-in">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <Bell size={20} />
          <h3 className="font-bold">Recent Alerts</h3>
        </div>
        <button onClick={onClose} className="btn-icon">
          <X size={20} />
        </button>
      </div>

      <div className="panel-content">
        {notifications.length === 0 ? (
          <div className="empty-notifications">
            <Shield size={48} className="text-muted mb-2" />
            <p>No new security alerts</p>
          </div>
        ) : (
          notifications.map(note => (
            <div key={note.id} className={`notification-item ${note.severity === 'high' ? 'critical' : ''}`}>
              <div className="note-icon">
                {getIcon(note.type)}
              </div>
              <div className="note-body">
                <div className="note-title">{note.title}</div>
                <div className="note-meta">{note.subtitle}</div>
                <div className="note-time">{note.time}</div>
              </div>
              <button onClick={() => removeNotification(note.id)} className="note-close">
                <X size={14} />
              </button>
            </div>
          ))
        )}
      </div>

      {notifications.length > 0 && (
        <div className="panel-footer">
          <button onClick={() => setNotifications([])} className="btn-link">
            Clear all alerts
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;
