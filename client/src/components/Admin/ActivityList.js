import React from 'react';
import { UserPlus, FileCheck, AlertCircle, Clock } from 'lucide-react';

const ActivityItem = ({ type, title, subtitle, time }) => {
  const formatTime = (date) => {
    if (!date) return '—';
    const d = new Date(date);
    const now = new Date();
    const diff = (now - d) / 1000;
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return d.toLocaleDateString();
  };

  const getIcon = () => {
    switch (type) {
      case 'registration': return <UserPlus size={18} className="text-blue" />;
      case 'submission': return <FileCheck size={18} className="text-success" />;
      case 'alert': return <AlertCircle size={18} className="text-danger" />;
      default: return <Clock size={18} className="text-muted" />;
    }
  };

  const getIconClass = () => {
    switch (type) {
      case 'registration': return 'bg-blue-light';
      case 'submission': return 'bg-success-light';
      case 'alert': return 'bg-danger-light';
      default: return 'bg-muted-light';
    }
  };

  return (
    <div className="activity-item fade-in">
      <div className={`activity-icon ${getIconClass()}`}>
        {getIcon()}
      </div>
      <div className="activity-content">
        <div className="activity-info">
          <h4 className="activity-title" style={{ textTransform: 'capitalize' }}>{title}</h4>
          <p className="activity-subtitle">{subtitle}</p>
        </div>
        <span className="activity-time">{formatTime(time)}</span>
      </div>
    </div>
  );
};

const ActivityList = ({ activities }) => {
  return (
    <div className="activity-list-container glass-card fade-in">
      <div className="activity-header">
        <h3 className="section-title">System Activity</h3>
        <button className="view-all-btn">View All</button>
      </div>
      <div className="activity-list">
        {activities.length > 0 ? activities.map((activity, index) => (
          <ActivityItem key={activity.id || index} {...activity} />
        )) : (
          <div className="text-center p-8 text-muted text-sm">No recent activity found.</div>
        )}
      </div>
    </div>
  );
};

export default ActivityList;
