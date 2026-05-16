import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Admin/Sidebar';
import Navbar from '../../components/Admin/Navbar';
import { 
  Search, 
  Filter, 
  Calendar, 
  User, 
  Tag, 
  AlertCircle,
  FileText,
  Download,
  ChevronLeft,
  ChevronRight,
  Info
} from 'lucide-react';

const AuditLogs = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    action: '',
    resource: '',
    severity: '',
    startDate: '',
    endDate: '',
    limit: 50,
    skip: 0
  });

  useEffect(() => {
    fetchLogs();
  }, [filters.skip, filters.action, filters.severity]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await fetch(`/api/audit?${query}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      setLogs(data.logs || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value, skip: 0 }));
  };

  const handlePageChange = (direction) => {
    const nextSkip = direction === 'next' 
      ? filters.skip + filters.limit 
      : Math.max(0, filters.skip - filters.limit);
    setFilters(prev => ({ ...prev, skip: nextSkip }));
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'danger';
      case 'high': return 'warn';
      case 'medium': return 'info';
      default: return 'success';
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      
      <main className={`admin-main ${collapsed ? 'sidebar-collapsed' : 'with-sidebar'}`}>
        <Navbar />
        
        <div className="admin-content fade-in">
          <header className="page-header">
            <div>
              <h1 className="section-title">System Audit Logs</h1>
              <p className="section-subtitle">Comprehensive history of all administrative and security events.</p>
            </div>
            <button className="btn-outline">
              <Download size={18} />
              <span>Export CSV</span>
            </button>
          </header>

          <div className="filters-bar card">
            <div className="filter-group">
              <div className="search-box">
                <Search size={18} />
                <input 
                  type="text" 
                  placeholder="Search by action..." 
                  name="action"
                  value={filters.action}
                  onChange={handleFilterChange}
                />
              </div>
              
              <div className="select-wrapper">
                <Tag size={18} className="select-icon" />
                <select name="severity" value={filters.severity} onChange={handleFilterChange}>
                  <option value="">All Severities</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>

              <div className="date-group">
                <Calendar size={18} />
                <input type="date" name="startDate" onChange={handleFilterChange} />
                <span>to</span>
                <input type="date" name="endDate" onChange={handleFilterChange} />
              </div>
            </div>
          </div>

          <div className="card no-padding overflow-hidden">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Actor</th>
                  <th>Action</th>
                  <th>Resource</th>
                  <th>Severity</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  Array(5).fill(0).map((_, i) => (
                    <tr key={i} className="skeleton-row">
                      <td colSpan="6"><div className="skeleton-line"></div></td>
                    </tr>
                  ))
                ) : logs.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5">
                      <Info size={48} className="mb-2 text-muted" />
                      <p>No audit logs found matching your criteria.</p>
                    </td>
                  </tr>
                ) : (
                  logs.map(log => (
                    <tr key={log._id}>
                      <td className="text-nowrap">{new Date(log.createdAt).toLocaleString()}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="avatar-xs">{log.actor?.name?.charAt(0)}</div>
                          <div>
                            <div className="font-medium">{log.actor?.name}</div>
                            <div className="text-xs text-muted">{log.actor?.role}</div>
                          </div>
                        </div>
                      </td>
                      <td><code className="code-badge">{log.action}</code></td>
                      <td>{log.resource}</td>
                      <td>
                        <span className={`status-badge ${getSeverityColor(log.severity)}`}>
                          {log.severity.toUpperCase()}
                        </span>
                      </td>
                      <td className="text-truncate max-w-xs" title={JSON.stringify(log.details)}>
                        {JSON.stringify(log.details)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            
            <div className="pagination">
              <span className="text-muted">
                Showing {filters.skip + 1} to {Math.min(filters.skip + filters.limit, total)} of {total} entries
              </span>
              <div className="pagination-controls">
                <button 
                  className="btn-icon" 
                  disabled={filters.skip === 0}
                  onClick={() => handlePageChange('prev')}
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  className="btn-icon"
                  disabled={filters.skip + filters.limit >= total}
                  onClick={() => handlePageChange('next')}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuditLogs;
