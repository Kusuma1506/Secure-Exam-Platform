import React from 'react';

const Chart = ({ title, type, data }) => {
  // Simple SVG Bar Chart for "Participation Trends"
  const renderBarChart = () => {
    const bars = data && Array.isArray(data) ? data : [];
    const maxVal = bars.length > 0 ? Math.max(...bars.map(d => d.count), 5) : 10;
    
    return (
      <svg viewBox="0 0 400 200" className="chart-svg">
        <defs>
          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {/* Grid Lines */}
        {[0, 50, 100, 150].map((y) => (
          <line key={y} x1="40" y1={y + 20} x2="380" y2={y + 20} stroke="var(--border)" strokeWidth="1" strokeDasharray="4" />
        ))}
        {/* Bars */}
        {(bars.length > 0 ? bars : [0,0,0,0,0,0,0]).map((d, i) => {
          const val = typeof d === 'object' ? d.count : 0;
          const h = (val / maxVal) * 140;
          const x = 40 + (i * 45);
          return (
            <rect 
              key={i} 
              x={x + 10} 
              y={170 - h} 
              width="25" 
              height={h} 
              rx="6" 
              fill="url(#barGradient)" 
              className="chart-bar fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <title>{typeof d === 'object' ? `${d._id}: ${d.count}` : ''}</title>
            </rect>
          );
        })}
        {/* Axis */}
        <line x1="40" y1="170" x2="380" y2="170" stroke="var(--border)" strokeWidth="2" />
        <line x1="40" y1="20" x2="40" y2="170" stroke="var(--border)" strokeWidth="2" />
      </svg>
    );
  };

  // Simple SVG Pie/Donut Chart for "Pass vs Fail"
  const renderDonutChart = () => {
    const pass = data?.pass || 0;
    const fail = data?.fail || 0;
    const total = pass + fail || 1;
    const passRate = Math.round((pass / total) * 100);
    const failRate = Math.round((fail / total) * 100);
    
    // Circumference = 2 * pi * 70 approx 440
    const dashPass = (pass / total) * 440;
    const dashFail = (fail / total) * 440;

    return (
      <svg viewBox="0 0 200 200" className="chart-svg donut">
        <circle cx="100" cy="100" r="70" fill="transparent" stroke="var(--bg-elevated)" strokeWidth="18" />
        <circle 
          cx="100" cy="100" r="70" 
          fill="transparent" 
          stroke="var(--success)" 
          strokeWidth="18" 
          strokeDasharray={`${dashPass} 440`} 
          strokeDashoffset="0"
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          className="chart-segment"
        />
        <circle 
          cx="100" cy="100" r="70" 
          fill="transparent" 
          stroke="var(--danger)" 
          strokeWidth="18" 
          strokeDasharray={`${dashFail} 440`} 
          strokeDashoffset={`${-dashPass}`}
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          className="chart-segment"
        />
        <text x="100" y="95" textAnchor="middle" fontSize="24" fontWeight="800" fill="var(--text-primary)" className="fade-in">{passRate}%</text>
        <text x="100" y="115" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-muted)" className="fade-in">Pass Rate</text>
      </svg>
    );
  };

  return (
    <div className="chart-container glass-card fade-in">
      <div className="chart-header">
        <h3 className="section-title">{title}</h3>
      </div>
      <div className="chart-body" style={{ minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {type === 'bar' ? renderBarChart() : renderDonutChart()}
      </div>
      {type === 'donut' && (
        <div className="chart-legend" style={{ marginTop: '1rem' }}>
          <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
            <span className="legend-dot" style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--success)' }}></span>
            <span style={{ color: 'var(--text-muted)' }}>Pass ({data?.pass || 0})</span>
          </div>
          <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
            <span className="legend-dot" style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--danger)' }}></span>
            <span style={{ color: 'var(--text-muted)' }}>Fail ({data?.fail || 0})</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chart;
