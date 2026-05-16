import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const SummaryCard = ({ title, value, icon: Icon, trend, trendValue, color }) => {
  return (
    <div className="summary-card glass-card fade-in">
      <div className="card-top">
        <div className={`card-icon-wrapper ${color}`}>
          <Icon size={22} strokeWidth={2.5} />
        </div>
        {trend && (
          <div className={`card-trend-badge ${trend === 'up' ? 'positive' : 'negative'}`}>
            {trend === 'up' ? <TrendingUp size={12} strokeWidth={3} /> : <TrendingDown size={12} strokeWidth={3} />}
            <span>{trendValue}</span>
          </div>
        )}
      </div>
      <div className="card-middle">
        <h3 className="card-big-value">{value}</h3>
      </div>
      <div className="card-bottom">
        <p className="card-label">{title}</p>
        <div className="card-progress-mini">
          <div className={`progress-segment ${color}`} style={{ width: trend === 'up' ? '70%' : '40%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
